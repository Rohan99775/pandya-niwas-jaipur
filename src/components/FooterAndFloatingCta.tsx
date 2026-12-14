"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, Navigation, Clock, ExternalLink } from "lucide-react";
import { HOTEL_INFO, buildQuickWhatsAppUrl } from "@/data/hotel";
import { ArchEmblem, WhatsAppIcon } from "./ArchEmblem";

interface FooterAndFloatingCtaProps {
  onBookDirectClick: () => void;
}

export function FooterAndFloatingCta({
  onBookDirectClick,
}: FooterAndFloatingCtaProps) {
  const quickWhatsAppHref = buildQuickWhatsAppUrl();
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t-2 border-[#B85042] bg-[#F3ECE1] text-[#1F1A17]">
        {/* Direct Concierge Strip */}
        <div className="border-b border-[#E5D9C5] bg-[#FAF6F0]/75">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#9E3F32] uppercase">
                Ready for Your Jaipur Journey?
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1F1A17]">
                Speak Directly with Pandya Niwas Front Desk
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBookDirectClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#B85042] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(184,80,66,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#9E3F32]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Check Direct Availability</span>
              </button>
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5D9C5] bg-white px-5 py-3 text-sm font-semibold text-[#1F1A17] transition-colors hover:border-[#B85042] hover:text-[#9E3F32]"
              >
                <Phone className="h-4 w-4 text-[#B85042]" />
                <span>{HOTEL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <ArchEmblem className="h-10 w-9 text-[#9E3F32]" />
              <div>
                <p className="font-serif text-2xl font-semibold tracking-[0.12em] text-[#1F1A17]">
                  PANDYA NIWAS
                </p>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-[#9E3F32] uppercase">
                  Pink City • Jaipur, Rajasthan
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C534A]">
              Warm, family-friendly Rajasthani boutique hospitality in historic
              Chandpole — offering sunlit air-conditioned rooms, free on-site
              parking, and walking access to Jaipur’s royal heritage landmarks.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full border border-[#E5D9C5] bg-white px-3 py-1 text-[#1F1A17]">
                ★ {HOTEL_INFO.googleRating}/5 Google ({HOTEL_INFO.googleReviewsCount})
              </span>
              <span className="rounded-full border border-[#E5D9C5] bg-white px-3 py-1 text-[#1F1A17]">
                {HOTEL_INFO.bookingRating}/10 Booking.com ({HOTEL_INFO.bookingReviewsCount})
              </span>
            </div>
          </div>

          {/* Address & Directions Column */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-xl font-semibold text-[#1F1A17]">
              Address &amp; Arrival
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5C534A]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B85042]" />
                <span>{HOTEL_INFO.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B85042]" />
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="font-semibold text-[#1F1A17] transition-colors hover:text-[#9E3F32]"
                >
                  {HOTEL_INFO.phoneDisplay} (Phone &amp; WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C59B27]" />
                <span>
                  Check-in: {HOTEL_INFO.checkIn} • Check-out:{" "}
                  {HOTEL_INFO.checkOut}
                </span>
              </li>
            </ul>

            <a
              href={HOTEL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#B85042]/40 bg-white px-4 py-2 text-xs font-semibold text-[#9E3F32] transition-colors hover:border-[#B85042] hover:bg-[#FAF6F0]"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Get Google Maps Directions</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-xl font-semibold text-[#1F1A17]">
              Explore Property
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5C534A]">
              <li>
                <a
                  href="#rooms"
                  className="transition-colors hover:text-[#9E3F32]"
                >
                  Rooms &amp; Heritage Suite
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="transition-colors hover:text-[#9E3F32]"
                >
                  Why Book Direct &amp; Amenities
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="transition-colors hover:text-[#9E3F32]"
                >
                  Pink City Distance Guide
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="transition-colors hover:text-[#9E3F32]"
                >
                  Guest Reviews
                </a>
              </li>
              <li>
                <a
                  href="#house-rules"
                  className="transition-colors hover:text-[#9E3F32]"
                >
                  House Rules &amp; FAQs
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="border-t border-[#E5D9C5] bg-[#EDE3D4]/75">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 pt-4 pb-20 text-xs text-[#5C534A] sm:flex-row sm:px-6 sm:pb-5 lg:px-8 lg:pr-56">
            <p>
              © {new Date().getFullYear()} Pandya Niwas, Jaipur. All rights
              reserved.
            </p>
            <p>
              Official Direct Website • 2091, Nahargarh Road, Chandpole, Pink
              City
            </p>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Quick-Chat Button (appears after scrolling past hero desk) */}
      <AnimatePresence>
        {showFloating ? (
          <motion.a
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            href={quickWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat directly with Pandya Niwas Jaipur on WhatsApp"
            className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#FAF6F0]/35 bg-[#B85042] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(158,63,50,0.38)] transition-colors duration-200 hover:bg-[#9E3F32] hover:shadow-[0_14px_34px_rgba(158,63,50,0.45)] sm:px-5"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp Concierge</span>
          </motion.a>
        ) : null}
      </AnimatePresence>
    </>
  );
}
