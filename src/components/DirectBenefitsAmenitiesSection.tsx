"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Percent,
  MessageCircle,
  Compass,
  CarFront,
  Wifi,
  Snowflake,
  Coffee,
  Clock,
  ShieldCheck,
  Sparkles,
  Luggage,
} from "lucide-react";
import { HeritageDivider } from "./ArchEmblem";

const DIRECT_BENEFITS = [
  {
    icon: Percent,
    eyebrow: "Transparent Direct Pricing",
    title: "Zero Commission & Best Direct Tariff",
    description:
      "Skip third-party OTA markups and hidden service charges. Speak directly with the Pandya Niwas front desk for our most honest seasonal room rate.",
  },
  {
    icon: MessageCircle,
    eyebrow: "Real-Time Desk Response",
    title: "Instant WhatsApp Confirmation",
    description:
      "Confirm live room availability, request early check-in, reserve lower-floor rooms, or hold your free on-site parking slot directly on WhatsApp.",
  },
  {
    icon: Compass,
    eyebrow: "Local Chandpole Expertise",
    title: "Verified Pink City Guidance",
    description:
      "Receive clear arrival directions to Nahargarh Road (Opposite Lal Hathi Mandir) so you navigate Old Jaipur smoothly without ever getting lost in narrow lanes.",
  },
] as const;

const PROPERTY_AMENITIES = [
  {
    icon: CarFront,
    title: "Free On-Site Parking",
    detail: "Rare private parking inside Chandpole & Pink City",
    featured: true,
  },
  {
    icon: Wifi,
    title: "High-Speed Wi-Fi",
    detail: "Complimentary wireless access across all rooms",
    featured: false,
  },
  {
    icon: Snowflake,
    title: "Air-Conditioned Comfort",
    detail: "Individually controlled AC & 24-hour power backup",
    featured: false,
  },
  {
    icon: Clock,
    title: "24-Hour Front Desk",
    detail: "Warm Rajasthani assistance day & night",
    featured: false,
  },
  {
    icon: Coffee,
    title: "In-Room Tea & Coffee",
    detail: "Hot & cold water 24×7 plus refreshing kettle setups",
    featured: false,
  },
  {
    icon: Luggage,
    title: "Dedicated Bell Assistance",
    detail: "Courteous luggage support across heritage stairways",
    featured: false,
  },
  {
    icon: Sparkles,
    title: "Daily Housekeeping",
    detail: "Crisp cotton linens and spotless en-suite bathrooms",
    featured: false,
  },
  {
    icon: ShieldCheck,
    title: "Family-Friendly Security",
    detail: "Safe, peaceful stay with verified guest check-in",
    featured: false,
  },
] as const;

export function DirectBenefitsAmenitiesSection() {
  const [mobileSlide, setMobileSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setMobileSlide((prev) => (prev + 1) % DIRECT_BENEFITS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = (e.touches[0]?.clientX ?? 0) - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 40) {
      if (touchDeltaX.current < 0) {
        setMobileSlide((prev) => (prev + 1) % DIRECT_BENEFITS.length);
      } else {
        setMobileSlide(
          (prev) => (prev - 1 + DIRECT_BENEFITS.length) % DIRECT_BENEFITS.length
        );
      }
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setIsPaused(false);
  };

  return (
    <section
      id="amenities"
      className="scroll-mt-20 border-y border-[#E5D9C5] bg-sandstone-pattern py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Why Book Direct Value Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#9E3F32] uppercase">
            The Official Advantage
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl lg:text-[42px]">
            Why Book Direct with Pandya Niwas
          </h2>
          <HeritageDivider className="my-5" />
          <p className="text-base leading-relaxed text-[#5C534A]">
            Enjoy personal Jaipur hospitality from your very first inquiry —
            direct, transparent, and tailored to your arrival.
          </p>
        </motion.div>

        {/* Mobile-Only Auto-Sliding Carousel (< md) */}
        <div
          className="mt-10 md:hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          aria-roledescription="carousel"
          aria-label="Why Book Direct benefits"
        >
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${mobileSlide * 100}%)` }}
            >
              {DIRECT_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="w-full shrink-0 px-0.5">
                    <div className="relative flex h-full flex-col rounded-2xl border border-[#E5D9C5] bg-white p-7 shadow-[0_8px_24px_rgba(31,26,23,0.04)]">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5D9C5] bg-[#FAF6F0] text-[#B85042]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8A6A12] uppercase">
                        {item.eyebrow}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#1F1A17]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Slide Indicators */}
          <div
            className="mt-4 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Choose benefit slide"
          >
            {DIRECT_BENEFITS.map((item, idx) => {
              const active = idx === mobileSlide;
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${idx + 1}: ${item.title}`}
                  onClick={() => setMobileSlide(idx)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    active
                      ? "w-7 bg-[#B85042]"
                      : "w-2 bg-[#C59B27]/40 hover:bg-[#C59B27]/70"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet 3-Column Grid (unchanged on md+) */}
        <div className="mt-12 hidden grid-cols-3 gap-6 md:grid">
          {DIRECT_BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col rounded-2xl border border-[#E5D9C5] bg-white p-7 shadow-[0_8px_24px_rgba(31,26,23,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C59B27]/80 hover:shadow-[0_14px_34px_rgba(31,26,23,0.08)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5D9C5] bg-[#FAF6F0] text-[#B85042]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8A6A12] uppercase">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#1F1A17]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Part 2: Curated Property Amenities Grid */}
        <div className="mt-16 rounded-2xl border border-[#E5D9C5] bg-white/95 p-6 shadow-[0_8px_28px_rgba(31,26,23,0.04)] sm:p-9">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F3ECE1] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#9E3F32] uppercase">
                Thoughtful Essentials
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1F1A17] sm:text-3xl">
                Boutique Comforts for a Restful Jaipur Stay
              </h3>
            </div>
            <p className="max-w-sm text-sm text-[#5C534A]">
              Designed for families, couples, and heritage explorers seeking
              cleanliness, convenience, and warm personal care.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROPERTY_AMENITIES.map((amenity) => {
              const Icon = amenity.icon;
              return (
                <div
                  key={amenity.title}
                  className={`flex items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                    amenity.featured
                      ? "border-[#C59B27]/60 bg-[#FAF6F0]"
                      : "border-[#F3ECE1] bg-[#FAF6F0]/55 hover:border-[#E5D9C5] hover:bg-[#FAF6F0]"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      amenity.featured
                        ? "bg-[#B85042] text-white"
                        : "border border-[#E5D9C5] bg-white text-[#9E3F32]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-semibold text-[#1F1A17]">
                      {amenity.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C534A]">
                      {amenity.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
