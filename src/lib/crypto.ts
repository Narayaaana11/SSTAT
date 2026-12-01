/**
 * Portable Web Crypto utilities (Cloudflare Workers + Node.js 20+ + Browser).
 * Provides PBKDF2 password hashing and HMAC-SHA256 stateless session tokens.
 */

export interface SessionPayload {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: "owner" | "admin" | "driver" | "customer";
  assigned_vehicle?: string;
  exp: number;
}

const PBKDF2_ITERATIONS = 100_000;
const SALT_BYTES = 16;
const HASH_BITS = 256;

function encodeUtf8(str: string): Uint8Array {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(str);
  }
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { TextEncoder: NodeTextEncoder } = require("util");
  return new NodeTextEncoder().encode(str);
}

function decodeUtf8(bytes: Uint8Array): string {
  if (typeof TextDecoder !== "undefined") {
    return new TextDecoder().decode(bytes);
  }
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { TextDecoder: NodeTextDecoder } = require("util");
  return new NodeTextDecoder().decode(bytes);
}

function toCryptoBuffer(bytes: Uint8Array): BufferSource {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength) as unknown as BufferSource;
  }
  return bytes as unknown as BufferSource;
}

function getCrypto(): Crypto {
  if (typeof globalThis !== "undefined" && globalThis.crypto?.subtle) {
    return globalThis.crypto;
  }
  // Node.js / Jest fallback
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const nodeCrypto = require("crypto");
  return nodeCrypto.webcrypto as Crypto;
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string): Uint8Array {
  if (hex.length % 2 !== 0) {
    throw new Error("Invalid hex string");
  }
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function base64UrlEncode(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? encodeUtf8(input) : input;
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function hashPassword(password: string): Promise<string> {
  const crypto = getCrypto();
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    toCryptoBuffer(encodeUtf8(password)),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: toCryptoBuffer(salt),
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    HASH_BITS
  );
  return `pbkdf2$${PBKDF2_ITERATIONS}$${toHex(salt)}$${toHex(new Uint8Array(derived))}`;
}

export async function verifyPassword(
  password: string,
  stored: string,
  options: { allowLegacyPlaintext?: boolean } = {}
): Promise<boolean> {
  if (!password || !stored) return false;

  if (!stored.startsWith("pbkdf2$")) {
    if (!options.allowLegacyPlaintext) return false;
    return constantTimeEqual(encodeUtf8(password), encodeUtf8(stored));
  }

  const parts = stored.split("$");
  if (parts.length !== 4) return false;

  const iterations = Number(parts[1]);
  if (!Number.isFinite(iterations) || iterations < 10_000) return false;

  try {
    const salt = fromHex(parts[2]);
    const expected = fromHex(parts[3]);
    const crypto = getCrypto();
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      toCryptoBuffer(encodeUtf8(password)),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const derived = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: toCryptoBuffer(salt),
        iterations,
        hash: "SHA-256",
      },
      keyMaterial,
      expected.length * 8
    );
    return constantTimeEqual(new Uint8Array(derived), expected);
  } catch {
    return false;
  }
}

export async function signSessionToken(
  payload: Omit<SessionPayload, "exp">,
  secret: string,
  ttlSeconds = 30 * 24 * 60 * 60
): Promise<string> {
  if (!secret || secret.length < 16) {
    throw new Error("Session secret must be at least 16 characters");
  }
  const crypto = getCrypto();
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const data = base64UrlEncode(JSON.stringify(fullPayload));
  const key = await crypto.subtle.importKey(
    "raw",
    toCryptoBuffer(encodeUtf8(secret)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, toCryptoBuffer(encodeUtf8(data)));
  return `${data}.${base64UrlEncode(new Uint8Array(sig))}`;
}

export async function verifySessionToken(
  token: string,
  secret: string
): Promise<SessionPayload | null> {
  if (!token || !secret) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [data, sigStr] = parts;
  try {
    const crypto = getCrypto();
    const key = await crypto.subtle.importKey(
      "raw",
      toCryptoBuffer(encodeUtf8(secret)),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const sigBytes = base64UrlDecode(sigStr);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      toCryptoBuffer(sigBytes),
      toCryptoBuffer(encodeUtf8(data))
    );
    if (!valid) return null;

    const json = decodeUtf8(base64UrlDecode(data));
    const payload = JSON.parse(json) as SessionPayload;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
