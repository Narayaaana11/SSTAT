/**
 * Shared validation & sanitization helpers for quote-request / booking leads.
 */

export interface BookingLeadInput {
  customer_name?: string;
  customer_phone?: string;
  trip_type?: string;
  vehicle_type?: string;
  pickup_address?: string;
  drop_address?: string;
  pickup_datetime?: string;
  estimated_price?: number | string;
  notes?: string;
}

export interface ValidatedBookingLead {
  customer_name: string;
  customer_phone: string;
  trip_type: "airport" | "outstation" | "local" | "pilgrimage" | "wedding";
  vehicle_type: string;
  pickup_address: string;
  drop_address: string;
  pickup_datetime: string;
  estimated_price: number;
  notes: string;
}

const VALID_TRIP_TYPES = new Set([
  "airport",
  "outstation",
  "local",
  "pilgrimage",
  "wedding",
]);

/**
 * Normalizes an Indian mobile number to 10 digits if valid, or returns null.
 */
export function normalizeIndianPhone(raw: string): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[^0-9]/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0") && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  return null;
}

export function validateBookingLead(
  input: BookingLeadInput
): { ok: true; data: ValidatedBookingLead } | { ok: false; error: string } {
  const name = (input.customer_name || "").trim();
  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: "Please enter a valid passenger name (2–100 characters)." };
  }

  const phone = normalizeIndianPhone(input.customer_phone || "");
  if (!phone) {
    return {
      ok: false,
      error: "Please enter a valid 10-digit Indian mobile number.",
    };
  }

  const pickup = (input.pickup_address || "").trim();
  if (pickup.length < 3) {
    return { ok: false, error: "Please enter a valid pickup location." };
  }

  const drop = (input.drop_address || "").trim();
  if (drop.length < 3) {
    return { ok: false, error: "Please enter a valid drop destination." };
  }

  const rawTrip = (input.trip_type || "airport").toLowerCase().trim();
  const trip_type = (VALID_TRIP_TYPES.has(rawTrip)
    ? rawTrip
    : "outstation") as ValidatedBookingLead["trip_type"];

  const vehicle_type = (input.vehicle_type || "Toyota Innova Crysta").trim().slice(0, 120);
  const pickup_datetime = (input.pickup_datetime || new Date().toISOString()).trim();
  const parsedPrice = Number(input.estimated_price);
  const estimated_price =
    Number.isFinite(parsedPrice) && parsedPrice >= 0 ? Math.round(parsedPrice) : 0;
  const notes = (input.notes || "").trim().slice(0, 500);

  return {
    ok: true,
    data: {
      customer_name: name,
      customer_phone: phone,
      trip_type,
      vehicle_type,
      pickup_address: pickup.slice(0, 250),
      drop_address: drop.slice(0, 250),
      pickup_datetime,
      estimated_price,
      notes,
    },
  };
}
