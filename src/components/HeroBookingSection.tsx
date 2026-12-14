"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  BedDouble,
  Users,
  Star,
  CarFront,
  BadgeCheck,
  AlertCircle,
  CheckCircle2,
  Phone,
} from "lucide-react";
import {
  HOTEL_INFO,
  ROOM_CATEGORIES,
  GUEST_OPTIONS,
  RoomCategory,
  GuestOption,
  buildWhatsAppBookingUrl,
} from "@/data/hotel";
import { WhatsAppIcon } from "./ArchEmblem";

function getIsoDateOffset(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface HeroBookingSectionProps {
  selectedRoom: RoomCategory;
  onRoomChange: (room: RoomCategory) => void;
  selectionNotice: string | null;
  onDismissNotice: () => void;
  highlightPulse: number;
}

export function HeroBookingSection({
  selectedRoom,
  onRoomChange,
  selectionNotice,
  onDismissNotice,
  highlightPulse,
}: HeroBookingSectionProps) {
  const [todayIso, setTodayIso] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState<GuestOption>("2 Adults");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPulsing, setIsPulsing] = useState(false);

  // Initialize default dates client-side to avoid SSR hydration mismatch
  useEffect(() => {
    const today = getIsoDateOffset(0);
    setTodayIso(today);
    setCheckIn(getIsoDateOffset(1));
    setCheckOut(getIsoDateOffset(3));
  }, []);

  // Subtle focus ring highlight when triggered from navbar or room cards
  useEffect(() => {
    if (highlightPulse === 0) return;
    setIsPulsing(true);
    const timer = window.setTimeout(() => setIsPulsing(false), 1400);
    return () => window.clearTimeout(timer);
  }, [highlightPulse]);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    setErrorMsg(null);
    if (value && checkOut && checkOut <= value) {
      const nextDay = new Date(`${value}T00:00:00`);
      nextDay.setDate(nextDay.getDate() + 1);
      const y = nextDay.getFullYear();
      const m = String(nextDay.getMonth() + 1).padStart(2, "0");
      const d = String(nextDay.getDate()).padStart(2, "0");
      setCheckOut(`${y}-${m}-${d}`);
    }
  };

  const handleCheckOutChange = (value: string) => {
    setCheckOut(value);
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setErrorMsg("Please select both your check-in and check-out dates.");
      return;
    }
    if (checkOut <= checkIn) {
      setErrorMsg("Check-out date must be at least one day after check-in.");
      return;
    }
    setErrorMsg(null);

    const url = buildWhatsAppBookingUrl({
      checkIn,
      checkOut,
      room: selectedRoom,
      guests,
      nights,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="top" className="relative bg-[#FAF6F0]">
      {/* Sunlit Royal Hero Visual Container */}
      <div className="relative min-h-[560px] w-full overflow-hidden sm:min-h-[610px] lg:min-h-[650px]">
        <img
          src="/images/hero-courtyard.jpg"
          alt="Sunlit heritage terracotta sandstone courtyard and scalloped arches at Pandya Niwas in Jaipur's Pink City"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Balanced left-side scrim: high contrast for text while preserving luminous right-side courtyard */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(31, 26, 23, 0.84) 0%, rgba(31, 26, 23, 0.66) 38%, rgba(31, 26, 23, 0.20) 68%, rgba(31, 26, 23, 0.04) 100%)",
          }}
        />
        {/* Subtle bottom warmth gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(to top, rgba(250, 246, 240, 0.92) 0%, rgba(250, 246, 240, 0) 100%)",
          }}
        />

        {/* Hero Copy Overlay */}
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 pt-14 pb-28 sm:px-6 sm:pt-20 sm:pb-36 lg:px-8 lg:pt-24 lg:pb-40">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Trust Badge Pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-[#F0D388]/45 bg-[#1F1A17]/65 px-4 py-2 text-xs font-medium text-[#FAF6F0] shadow-sm backdrop-blur-md sm:text-[13px]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#F4D27A]">
                <Star className="h-3.5 w-3.5 fill-[#F4D27A] text-[#F4D27A]" />
                {HOTEL_INFO.googleRating}/5 ({HOTEL_INFO.googleReviewsCount} Google Reviews)
              </span>
              <span className="text-[#E5D9C5]/60" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-[#FAF6F0]">
                <CarFront className="h-3.5 w-3.5 text-[#F4D27A]" />
                Free On-Site Parking
              </span>
              <span className="hidden text-[#E5D9C5]/60 sm:inline" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-[#FAF6F0]">
                <BadgeCheck className="h-3.5 w-3.5 text-[#F4D27A]" />
                Best Direct Rate
              </span>
            </div>

            {/* Eyebrow */}
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-[#F4D27A] uppercase">
              Chandpole • Pink City, Jaipur
            </p>

            {/* Primary Display Headline */}
            <h1 className="font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-[#FAF6F0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.28)] sm:text-5xl lg:text-6xl">
              Experience the Soul of Jaipur’s Pink City
            </h1>

            {/* Subheadline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F5EFE6]/95 sm:text-lg">
              Authentic Rajasthani hospitality in the heart of Chandpole — steps
              from Hawa Mahal, City Palace, and historic bazaars.
            </p>

            {/* Secondary quick facts */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F3ECE1]/90">
              <span>2091, Nahargarh Road • Opposite Lal Hathi Mandir</span>
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#F4D27A] transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                {HOTEL_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Zero-Commission Direct WhatsApp Booking Card */}
      <div
        id="book-direct"
        className="relative z-20 mx-auto -mt-20 max-w-6xl px-4 sm:-mt-24 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className={`rounded-2xl border bg-white p-5 shadow-[0_20px_50px_rgba(31,26,23,0.10)] transition-all duration-300 sm:p-7 ${
            isPulsing
              ? "border-[#B85042] ring-4 ring-[#B85042]/18"
              : "border-[#E5D9C5]"
          }`}
        >
          {/* Widget Header */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#F3ECE1] pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9E3F32] uppercase">
                Official Direct Reservation Desk
              </p>
              <h2 className="mt-0.5 font-serif text-2xl font-semibold text-[#1F1A17] sm:text-[26px]">
                Check Direct Availability &amp; Best Tariff
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {nights > 0 ? (
                <span className="inline-flex items-center rounded-full border border-[#E5D9C5] bg-[#FAF6F0] px-3 py-1 text-xs font-semibold text-[#1F1A17]">
                  {nights} {nights === 1 ? "Night" : "Nights"} Stay
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECE1] px-3 py-1 text-xs font-semibold text-[#8A6A12]">
                Zero OTA Commission
              </span>
            </div>
          </div>

          {/* Room pre-selection confirmation toast */}
          {selectionNotice ? (
            <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-[#C59B27]/40 bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#1F1A17]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9E3F32]" />
                <span>{selectionNotice}</span>
              </div>
              <button
                type="button"
                onClick={onDismissNotice}
                className="cursor-pointer text-xs font-semibold text-[#5C534A] hover:text-[#1F1A17]"
              >
                Dismiss
              </button>
            </div>
          ) : null}

          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
            noValidate
          >
            {/* 1. Check-in Date */}
            <div className="lg:col-span-2">
              <label
                htmlFor="booking-checkin"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#5C534A] uppercase"
              >
                <Calendar className="h-3.5 w-3.5 text-[#B85042]" />
                Check-in
              </label>
              <input
                id="booking-checkin"
                type="date"
                min={todayIso || undefined}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-[#E5D9C5] bg-[#FAF6F0]/60 px-3.5 text-sm font-medium text-[#1F1A17] transition-colors hover:border-[#C59B27] focus:border-[#B85042] focus:bg-white focus:outline-none"
              />
            </div>

            {/* 2. Check-out Date */}
            <div className="lg:col-span-2">
              <label
                htmlFor="booking-checkout"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#5C534A] uppercase"
              >
                <Calendar className="h-3.5 w-3.5 text-[#B85042]" />
                Check-out
              </label>
              <input
                id="booking-checkout"
                type="date"
                min={checkIn || todayIso || undefined}
                value={checkOut}
                onChange={(e) => handleCheckOutChange(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-[#E5D9C5] bg-[#FAF6F0]/60 px-3.5 text-sm font-medium text-[#1F1A17] transition-colors hover:border-[#C59B27] focus:border-[#B85042] focus:bg-white focus:outline-none"
              />
            </div>

            {/* 3. Room Category */}
            <div className="lg:col-span-3">
              <label
                htmlFor="booking-room"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#5C534A] uppercase"
              >
                <BedDouble className="h-3.5 w-3.5 text-[#B85042]" />
                Room Category
              </label>
              <select
                id="booking-room"
                value={selectedRoom}
                onChange={(e) => onRoomChange(e.target.value as RoomCategory)}
                className="h-12 w-full cursor-pointer rounded-xl border border-[#E5D9C5] bg-[#FAF6F0]/60 px-3.5 text-sm font-medium text-[#1F1A17] transition-colors hover:border-[#C59B27] focus:border-[#B85042] focus:bg-white focus:outline-none"
              >
                {ROOM_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Guests */}
            <div className="lg:col-span-2">
              <label
                htmlFor="booking-guests"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#5C534A] uppercase"
              >
                <Users className="h-3.5 w-3.5 text-[#B85042]" />
                Guests
              </label>
              <select
                id="booking-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value as GuestOption)}
                className="h-12 w-full cursor-pointer rounded-xl border border-[#E5D9C5] bg-[#FAF6F0]/60 px-3.5 text-sm font-medium text-[#1F1A17] transition-colors hover:border-[#C59B27] focus:border-[#B85042] focus:bg-white focus:outline-none"
              >
                {GUEST_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Action Button */}
            <div className="sm:col-span-2 lg:col-span-3">
              <button
                type="submit"
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B85042] px-5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(184,80,66,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9E3F32] hover:shadow-[0_8px_24px_rgba(158,63,50,0.36)] active:translate-y-0"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Check Availability on WhatsApp</span>
              </button>
            </div>
          </form>

          {/* Inline Validation Message */}
          {errorMsg ? (
            <div
              role="alert"
              className="mt-3.5 flex items-center gap-2 rounded-xl border border-[#B85042]/30 bg-[#B85042]/8 px-4 py-2.5 text-sm font-medium text-[#9E3F32]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          ) : null}

          {/* Reassurance Footer Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#5C534A]">
            <p>
              Opens WhatsApp directly with our Jaipur front desk (
              <span className="font-semibold text-[#1F1A17]">
                {HOTEL_INFO.phoneDisplay}
              </span>
              ) — no booking portal fees.
            </p>
            <p className="font-medium text-[#5C534A]">
              Check-in {HOTEL_INFO.checkIn} • Check-out {HOTEL_INFO.checkOut}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
