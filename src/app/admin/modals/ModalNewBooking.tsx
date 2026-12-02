"use client";

import React, { useState, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { SADHGURU_FLEET } from "@/data/sadhguruFleet";
import { RateCardItem } from "../types";
import SelectDropdown from "@/shared/SelectDropdown";
import DateTimePicker from "@/shared/DateTimePicker";

function getDefaultLocalDateTime(offsetHours = 2): string {
  const d = new Date(Date.now() + offsetHours * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  const roundedMin = Math.floor(d.getMinutes() / 5) * 5;
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(roundedMin)}`;
}

export interface BookingPreset {
  tripType?: string;
  vehicleId?: string;
  pickupLocation?: string;
  dropLocation?: string;
}

interface ModalNewBookingProps {
  isOpen: boolean;
  onClose: () => void;
  onBookingCreated: () => void;
  rateCards: RateCardItem[];
  preset?: BookingPreset | null;
}

export default function ModalNewBooking({
  isOpen,
  onClose,
  onBookingCreated,
  rateCards,
  preset,
}: ModalNewBookingProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [tripType, setTripType] = useState<string>("airport");
  const [vehicleId, setVehicleId] = useState<string>("innova-crysta");
  const [pickupLocation, setPickupLocation] = useState("Kukatpally, Hyderabad");
  const [dropLocation, setDropLocation] = useState("Shamshabad RGI Airport");
  const [pickupDateTime, setPickupDateTime] = useState(() => getDefaultLocalDateTime(2));
  const [priceOverride, setPriceOverride] = useState<number | "">("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resetForm = () => {
    setCustomerName("");
    setCustomerPhone("");
    setTripType("airport");
    setVehicleId("innova-crysta");
    setPickupLocation("Kukatpally, Hyderabad");
    setDropLocation("Shamshabad RGI Airport");
    setPickupDateTime(getDefaultLocalDateTime(2));
    setPriceOverride("");
    setNotes("");
    setErrorMsg(null);
  };

  useEffect(() => {
    if (isOpen) {
      setTripType(preset?.tripType ?? "airport");
      setVehicleId(preset?.vehicleId ?? "innova-crysta");
      setPickupLocation(preset?.pickupLocation ?? "Kukatpally, Hyderabad");
      setDropLocation(preset?.dropLocation ?? "Shamshabad RGI Airport");
      setPickupDateTime(getDefaultLocalDateTime(2));
      setErrorMsg(null);
    }
  }, [isOpen, preset]);

  if (!isOpen) return null;

  const selectedVehicle = SADHGURU_FLEET.find((f) => f.id === vehicleId) || SADHGURU_FLEET[2];
  const matchedRateCard = rateCards.find((r) => r.vehicle_id === selectedVehicle.id);

  const airportRate = matchedRateCard?.airport_flat_rate ?? selectedVehicle.airportFlatRate;
  const localRate = matchedRateCard?.local_8hr_80km ?? selectedVehicle.local8hr80km;
  const perKmRate = matchedRateCard?.per_km_rate ?? selectedVehicle.perKmRate;
  const minKmPerDay = matchedRateCard?.min_km_per_day || 300;

  const computedPrice =
    tripType === "airport"
      ? airportRate
      : tripType === "local"
      ? localRate
      : perKmRate * minKmPerDay;

  const finalPrice = priceOverride !== "" ? Number(priceOverride) : computedPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = customerName.trim();
    const phoneDigits = customerPhone.replace(/\D/g, "");
    if (!trimmedName || !customerPhone.trim()) {
      setErrorMsg("Please provide passenger name and phone number.");
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setErrorMsg("Please enter a valid 10-digit WhatsApp/phone number.");
      return;
    }

    const parsedDate = new Date(pickupDateTime);
    if (Number.isNaN(parsedDate.getTime())) {
      setErrorMsg("Please select a valid pickup date and time.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: trimmedName,
          customerPhone: customerPhone.trim(),
          tripType,
          vehicleId: selectedVehicle.id,
          vehicleName: selectedVehicle.name,
          pickupLocation: pickupLocation.trim(),
          dropLocation: dropLocation.trim(),
          pickupDateTime: parsedDate.toISOString(),
          estimatedPrice: finalPrice,
          notes: notes.trim(),
        }),
      });

      const data = await res.json().catch(() => null);
      if (res.ok) {
        resetForm();
        onBookingCreated();
        onClose();
      } else {
        setErrorMsg(data?.error || "Failed to create booking. Please try again.");
      }
    } catch (err) {
      console.error("Booking creation error:", err);
      setErrorMsg("Network error while creating booking. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/75 backdrop-blur-md animate-fade-in font-sans">
      <div className="bg-white/95 dark:bg-neutral-900/95 backdrop-blur-2xl border border-neutral-200/80 dark:border-neutral-800/80 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
          <div>
            <h3 className="text-base font-extrabold text-neutral-900 dark:text-white tracking-tight">
              Create New Dispatch Lead
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Manual booking intake for phone or walk-in inquiries</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-xs">
          {errorMsg && (
            <div className="px-3.5 py-2.5 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/80 text-red-700 dark:text-red-300 font-semibold">
              {errorMsg}
            </div>
          )}
          {/* Passenger details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                Passenger Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Ramesh Reddy"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                Phone Number (WhatsApp) *
              </label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="e.g. 9848012345"
                className="w-full px-3.5 py-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white outline-none focus:border-primary-500"
              />
            </div>
          </div>

          {/* Trip Type & Vehicle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                Trip Classification
              </label>
              <SelectDropdown
                value={tripType}
                onChange={setTripType}
                options={[
                  { value: "airport", label: "Airport Transfer (Shamshabad)" },
                  { value: "outstation", label: "Outstation Round-Trip" },
                  { value: "local", label: "Local City (8hr / 80km)" },
                  { value: "pilgrimage", label: "Temple Pilgrimage" },
                ]}
              />
            </div>
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                Vehicle Model
              </label>
              <SelectDropdown
                value={vehicleId}
                onChange={setVehicleId}
                options={SADHGURU_FLEET.map((f) => ({
                  value: f.id,
                  label: `${f.name} (${f.capacity})`,
                }))}
              />
            </div>
          </div>

          {/* Pickup & Drop */}
          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              Pickup Address
            </label>
            <input
              type="text"
              required
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              Destination / Drop Address
            </label>
            <input
              type="text"
              required
              value={dropLocation}
              onChange={(e) => setDropLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          {/* Date & Time and Fare */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                Pickup Date & Time
              </label>
              <DateTimePicker
                mode="datetime"
                value={pickupDateTime}
                onChange={setPickupDateTime}
              />
            </div>
            <div>
              <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
                Estimated Price (₹)
              </label>
              <input
                type="number"
                min={0}
                placeholder={`Auto: ₹${computedPrice}`}
                value={priceOverride}
                onChange={(e) =>
                  setPriceOverride(
                    e.target.value === "" ? "" : Math.max(0, Number(e.target.value))
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white outline-none font-bold text-emerald-600 dark:text-emerald-400"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-neutral-700 dark:text-neutral-300 mb-1">
              Special Instructions / Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Flight 6E-512, need neat cab, senior citizens onboard"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-white outline-none focus:border-primary-500"
            />
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold text-xs hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-full bg-primary-6000 hover:bg-primary-700 text-white font-bold text-xs shadow-md shadow-primary-6000/25 active:scale-95 transition-all"
            >
              {loading ? "Creating..." : `Confirm Booking (₹${finalPrice})`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
