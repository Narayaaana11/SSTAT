"use client";

import React, { FC, useState, useEffect } from "react";
import Image from "next/image";
import Heading from "@/shared/Heading";
import Badge from "@/shared/Badge";
import { SADHGURU_CONTACT, FleetVehicle } from "@/data/sadhguruFleet";
import { CheckCircleIcon, WhatsAppIcon } from "@/components/icons";
import { SpotlightCard, ShinyText, MagneticButton, Float, BorderBeam } from "@/components/reactbits";

export interface SectionFleetOverviewProps {
  className?: string;
}

const SectionFleetOverview: FC<SectionFleetOverviewProps> = ({ className = "" }) => {
  const [liveFleet, setLiveFleet] = useState<FleetVehicle[]>([]);

  useEffect(() => {
    fetch("/api/fleet?published=true")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.vehicles)) {
          setLiveFleet(data.vehicles);
        }
      })
      .catch((err) => {
        console.warn("Failed to load fleet overview:", err);
      });
  }, []);

  if (liveFleet.length === 0) return null;

  return (
    <div className={`nc-SectionFleetOverview relative ${className}`}>
      <Heading
        desc="5-Seater to 50-Seater AC and Non-AC passenger vehicles maintained to pristine condition for solo, family, and group travel."
        isCenter
      >
        Sri Sadhguru Fleet & Capacity
      </Heading>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8 mt-8 sm:mt-12">
        {liveFleet.map((vehicle) => {
          const isFeatured = vehicle.id === "innova-crysta" || vehicle.id === "urbania-17";
          return (
            <SpotlightCard
              key={vehicle.id}
              className="group flex flex-col !rounded-2xl sm:!rounded-3xl overflow-hidden hover:border-amber-400/40 transition-all duration-300 relative"
              spotlightColor="rgba(245, 158, 11, 0.2)"
            >
              {isFeatured && (
                <BorderBeam size={220} duration={8} colorFrom="#f59e0b" colorTo="#38bdf8" borderWidth={1.5} />
              )}
              {/* Image */}
              <div className="relative w-full h-32 sm:h-52 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className={`${
                    vehicle.image.endsWith(".png")
                      ? "object-contain p-2 sm:p-3"
                      : "object-cover"
                  } group-hover:scale-108 transition-transform duration-500`}
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 scale-90 sm:scale-100 origin-top-left">
                  <Float duration={4} offset={3}>
                    <Badge name={vehicle.capacity} color="blue" />
                  </Float>
                </div>
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10">
                <span className="bg-primary-6000 text-white font-bold text-[9px] sm:text-[10px] uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow">
                  {vehicle.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-3 sm:p-6 flex flex-col flex-1 justify-between space-y-2 sm:space-y-4">
              <div>
                <h3 className="text-xs sm:text-xl font-bold text-neutral-900 dark:text-neutral-100 truncate">
                  {vehicle.name}
                </h3>
                <p className="text-[10px] sm:text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 sm:mt-1 font-medium line-clamp-1 sm:line-clamp-2">
                  {vehicle.description}
                </p>

                {/* Features checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2 mt-2 sm:mt-4 text-[10px] sm:text-xs text-neutral-700 dark:text-neutral-300 font-medium">
                  {vehicle.features.slice(0, 4).map((feat, i) => (
                    <div key={i} className={`items-center gap-1 sm:gap-1.5 ${i >= 2 ? "hidden sm:flex" : "flex"}`}>
                      <CheckCircleIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500 flex-shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing & CTA */}
              <div className="pt-2 sm:pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                <div>
                  <span className="text-[9px] sm:text-xs text-neutral-500 dark:text-neutral-400 block font-medium">
                    Rate starts at
                  </span>
                  <span className="text-sm sm:text-xl font-bold text-neutral-900 dark:text-neutral-100">
                    <ShinyText text={`₹${vehicle.perKmRate}/km`} speed={3} />
                  </span>
                </div>

                <MagneticButton pullFactor={0.25} className="w-full sm:w-auto">
                  <a
                    href={`https://wa.me/${SADHGURU_CONTACT.whatsappNumber}?text=Hi%20Sri%20Sadhguru%20Travels,%20I%20would%20like%20to%20inquire%20about%20the%20${encodeURIComponent(vehicle.name)}%20(${vehicle.capacity}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full justify-center inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1 sm:py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] sm:text-xs font-bold transition shadow-sm touch-manipulation active:scale-95"
                  >
                    <WhatsAppIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" />
                    <span>Get Quote</span>
                  </a>
                </MagneticButton>
              </div>
            </div>
          </SpotlightCard>
        );
      })}
      </div>

      {/* AEO / GEO Semantic Tariff Comparison Table */}
      <div className="mt-12 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/90 p-5 sm:p-8 shadow-sm">
        <div className="mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-100">
            What are the commercial cab and bus tariff rates in Hyderabad?
          </h3>
          <p className="aeo-direct-answer aeo-speakable text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            Sri Sadhguru Tours &amp; Travels offers fixed, non-surge commercial tariffs starting at ₹12/km for 5-seater sedans, ₹1,299 flat Shamshabad RGIA airport transfers, and ₹2,199 for 8-hour/80-km local packages.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 uppercase text-[11px] tracking-wider">
                <th className="py-3 pr-4 font-bold">Vehicle Model</th>
                <th className="py-3 px-4 font-bold">Capacity</th>
                <th className="py-3 px-4 font-bold">Outstation / KM</th>
                <th className="py-3 px-4 font-bold">RGIA Airport Flat</th>
                <th className="py-3 pl-4 font-bold">Local 8Hr / 80KM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80 text-neutral-800 dark:text-neutral-200">
              {liveFleet.map((v) => (
                <tr key={`row-${v.id}`} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40">
                  <td className="py-3 pr-4 font-semibold">{v.name}</td>
                  <td className="py-3 px-4">{v.capacity}</td>
                  <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">₹{v.perKmRate}/km</td>
                  <td className="py-3 px-4">₹{v.airportFlatRate.toLocaleString("en-IN")}</td>
                  <td className="py-3 pl-4">₹{v.local8hr80km.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SectionFleetOverview;
