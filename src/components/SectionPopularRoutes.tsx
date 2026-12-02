"use client";

import React, { FC, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Badge from "@/shared/Badge";
import Heading from "@/shared/Heading";
import { SADHGURU_CONTACT } from "@/data/sadhguruFleet";
import { ClockIcon, ArrowRightIcon } from "@/components/icons";
import { SpotlightCard, ShinyText, MagneticButton, StarBorder, Float } from "@/components/reactbits";

export interface SectionPopularRoutesProps {
  className?: string;
}

interface LiveRouteCard {
  route: string;
  href: string;
  dist: string;
  duration: string;
  price: string;
  image: string;
  highlight: string;
}

const ROUTE_IMAGE_MAP: Record<string, { image: string; href: string }> = {
  srisailam: { image: "/images/srisailam-dam.jpg", href: "/hyderabad-to-srisailam-cabs" },
  tirupati: { image: "/images/Tirupati.jpg", href: "/hyderabad-to-tirupati-cabs" },
  vijayawada: { image: "/images/Vijayawada.avif", href: "/blog/vijayawada-trip" },
  yadagirigutta: { image: "/images/warangal.jpg", href: "/hyderabad-to-yadagirigutta-cabs" },
  shirdi: { image: "/images/shirdi.jpeg", href: "/hyderabad-to-shirdi-cabs" },
  vizag: { image: "/images/vizag.jpg", href: "/blog/south-india-circuits" },
};

function resolveRouteAssets(title: string, toLocation?: string) {
  const haystack = `${title} ${toLocation || ""}`.toLowerCase();
  for (const [key, val] of Object.entries(ROUTE_IMAGE_MAP)) {
    if (haystack.includes(key)) return val;
  }
  return {
    image: "/images/srisailam-dam.jpg",
    href: `/checkout?trip=outstation&drop=${encodeURIComponent(toLocation || title)}`,
  };
}

const SectionPopularRoutes: FC<SectionPopularRoutesProps> = ({ className = "" }) => {
  const [liveRoutes, setLiveRoutes] = useState<LiveRouteCard[]>([]);

  useEffect(() => {
    fetch("/api/routes-cms?category=outstation_route")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.routes)) {
          const published = data.routes.filter((r: any) => r.is_published !== false);
          const mapped: LiveRouteCard[] = published.map((r: any) => {
            const assets = resolveRouteAssets(r.title || "", r.to_location);
            return {
              route: r.title,
              href: r.href || assets.href,
              dist: `${r.distance_km} km`,
              duration: `${Math.round((r.distance_km / 50) * 10) / 10} Hrs`,
              price: `₹${Number(r.sedan_price || 0).toLocaleString("en-IN")}`,
              image: r.image || assets.image,
              highlight: r.description || `${r.from_location} to ${r.to_location}`,
            };
          });
          setLiveRoutes(mapped);
        }
      })
      .catch((err) => {
        console.warn("Failed to load outstation routes:", err);
      });
  }, []);

  if (liveRoutes.length === 0) return null;

  return (
    <div className={`nc-SectionPopularRoutes relative ${className}`}>
      <Heading
        desc="Safe, comfortable travel with transparent per-km and fixed package rates across South India."
        isCenter
      >
        Popular Outstation Routes
      </Heading>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8 mt-8 sm:mt-12">
        {liveRoutes.map((item, idx) => (
          <SpotlightCard
            key={idx}
            className="group flex flex-col !rounded-2xl sm:!rounded-3xl overflow-hidden hover:border-amber-400/40 transition-all duration-300"
            spotlightColor="rgba(245, 158, 11, 0.2)"
          >
            {/* Image banner */}
            <div className="relative w-full h-32 sm:h-52 overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <Image
                src={item.image}
                alt={item.route}
                fill
                className="object-cover group-hover:scale-108 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 scale-90 sm:scale-100 origin-top-left">
                <Badge name={item.dist} color="blue" />
              </div>
              <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10">
                <Float duration={3.5} offset={4}>
                  <StarBorder as="div" color="#f59e0b" speed="3.5s">
                    <span className="bg-amber-500/90 text-neutral-950 font-black text-[9px] sm:text-[10px] uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 rounded-full shadow">
                      <ShinyText text="Best Rate" speed={2.5} />
                    </span>
                  </StarBorder>
                </Float>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-3 sm:p-6 flex flex-col flex-1 justify-between space-y-2 sm:space-y-4">
              <div>
                <span className="text-[10px] sm:text-xs font-semibold text-primary-6000 dark:text-primary-400 uppercase tracking-wider truncate block">
                  {item.highlight}
                </span>
                <h3 className="text-xs sm:text-lg font-bold text-neutral-900 dark:text-neutral-100 mt-0.5 sm:mt-1 line-clamp-2 leading-tight sm:leading-normal">
                  <Link href={item.href} className="hover:text-primary-6000 transition">
                    {item.route}
                  </Link>
                </h3>
                <div className="flex items-center gap-2 text-[10px] sm:text-xs text-neutral-500 dark:text-neutral-400 mt-1 sm:mt-2 font-medium">
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-neutral-400" />
                    <span>~{item.duration}</span>
                  </span>
                </div>
              </div>

              <div className="pt-2 sm:pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                <div>
                  <span className="text-[9px] sm:text-xs text-neutral-500 dark:text-neutral-400 block font-medium">
                    Starting from
                  </span>
                  <span className="text-sm sm:text-xl font-bold text-neutral-900 dark:text-neutral-100">
                    {item.price}
                  </span>
                </div>

                <div className="flex items-center gap-1 sm:gap-2">
                  <Link
                    href={item.href}
                    className="text-xs font-bold text-primary-6000 hover:underline hidden sm:inline-flex items-center gap-1"
                  >
                    <span>View Fares</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </Link>

                  <MagneticButton pullFactor={0.25} className="w-full sm:w-auto">
                    <a
                      href={`https://wa.me/${SADHGURU_CONTACT.whatsappNumber}?text=Hi%20Sri%20Sadhguru%20Travels,%20I%20would%20like%20to%20book%20a%20cab%20for%20${encodeURIComponent(item.route)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full justify-center inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-primary-6000 hover:bg-primary-700 text-white text-[11px] sm:text-xs font-bold transition shadow-sm touch-manipulation active:scale-95"
                    >
                      <span>Book</span>
                      <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};

export default SectionPopularRoutes;
