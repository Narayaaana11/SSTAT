import {
  normalizeIndianPhone,
  validateBookingLead,
} from "../lib/bookingValidation";

describe("Booking lead validation", () => {
  it("normalizes valid 10-digit, +91, and 0-prefixed Indian mobile numbers", () => {
    expect(normalizeIndianPhone("9848012345")).toBe("9848012345");
    expect(normalizeIndianPhone("+91 98480-12345")).toBe("9848012345");
    expect(normalizeIndianPhone("09848012345")).toBe("9848012345");
    expect(normalizeIndianPhone("12345")).toBeNull();
    expect(normalizeIndianPhone("1234567890")).toBeNull();
  });

  it("validates and sanitizes a valid quote-request payload", () => {
    const res = validateBookingLead({
      customer_name: "  Venkat Rao  ",
      customer_phone: "+91 98480 12345",
      trip_type: "airport",
      vehicle_type: "Toyota Innova Crysta",
      pickup_address: "Kukatpally Phase 3",
      drop_address: "Shamshabad Airport (RGIA)",
      estimated_price: "2199.4",
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.customer_name).toBe("Venkat Rao");
      expect(res.data.customer_phone).toBe("9848012345");
      expect(res.data.estimated_price).toBe(2199);
      expect(res.data.trip_type).toBe("airport");
    }
  });

  it("rejects missing passenger name or invalid phone", () => {
    const badName = validateBookingLead({
      customer_name: "A",
      customer_phone: "9848012345",
      pickup_address: "Kukatpally",
      drop_address: "Airport",
    });
    expect(badName.ok).toBe(false);

    const badPhone = validateBookingLead({
      customer_name: "Venkat Rao",
      customer_phone: "123",
      pickup_address: "Kukatpally",
      drop_address: "Airport",
    });
    expect(badPhone.ok).toBe(false);
  });
});
