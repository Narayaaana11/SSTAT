import {
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
} from "../lib/crypto";

describe("Web Crypto auth utilities", () => {
  const SECRET = "test-super-secret-key-at-least-16-chars";

  it("hashes and verifies a password with PBKDF2", async () => {
    const hash = await hashPassword("Sadhguru@2026");
    expect(hash.startsWith("pbkdf2$100000$")).toBe(true);
    await expect(verifyPassword("Sadhguru@2026", hash)).resolves.toBe(true);
    await expect(verifyPassword("WrongPassword", hash)).resolves.toBe(false);
  });

  it("rejects legacy plaintext passwords unless explicitly allowed", async () => {
    await expect(verifyPassword("plain123", "plain123")).resolves.toBe(false);
    await expect(
      verifyPassword("plain123", "plain123", { allowLegacyPlaintext: true })
    ).resolves.toBe(true);
  });

  it("signs and verifies a valid session token", async () => {
    const token = await signSessionToken(
      {
        id: "usr-1",
        name: "Rathan Kanna",
        phone: "8106117704",
        role: "owner",
      },
      SECRET,
      3600
    );

    const payload = await verifySessionToken(token, SECRET);
    expect(payload).not.toBeNull();
    expect(payload?.id).toBe("usr-1");
    expect(payload?.role).toBe("owner");
  });

  it("rejects tampered or expired session tokens", async () => {
    const token = await signSessionToken(
      {
        id: "usr-2",
        name: "Driver",
        phone: "9398522128",
        role: "driver",
      },
      SECRET,
      3600
    );

    const tampered = token.slice(0, -2) + "xx";
    await expect(verifySessionToken(tampered, SECRET)).resolves.toBeNull();
    await expect(verifySessionToken(token, "wrong-secret-key-1234")).resolves.toBeNull();

    const expired = await signSessionToken(
      {
        id: "usr-2",
        name: "Driver",
        phone: "9398522128",
        role: "driver",
      },
      SECRET,
      -10
    );
    await expect(verifySessionToken(expired, SECRET)).resolves.toBeNull();
  });
});
