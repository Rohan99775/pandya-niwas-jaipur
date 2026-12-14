"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  BedDouble,
  Users,
  Maximize2,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ROOMS, RoomCategory, RoomItem } from "@/data/hotel";
import { HeritageDivider } from "./ArchEmblem";

interface RoomImageSliderProps {
  room: RoomItem;
  isSelected: boolean;
}

function RoomImageSlider({ room, isSelected }: RoomImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);
  const total = room.images.length;

  const goPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = (e.touches[0]?.clientX ?? 0) - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 38) {
      if (touchDeltaX.current < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE1] select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label={`${room.name} photos`}
    >
      {/* Sliding Photo Track */}
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {room.images.map((img, idx) => (
          <div key={img.src} className="h-full w-full shrink-0 overflow-hidden">
            <img
              src={img.src}
              alt={img.alt}
              loading={idx === 0 ? "lazy" : "lazy"}
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>

      {/* Subtle bottom gradient for dot & badge legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background:
            "linear-gradient(to top, rgba(31, 26, 23, 0.36) 0%, rgba(31, 26, 23, 0) 100%)",
        }}
      />

      {/* Existing top-left badges */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2">
        {room.tag ? (
          <span className="rounded-full border border-[#E5D9C5]/90 bg-[#FAF6F0]/95 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#9E3F32] shadow-sm backdrop-blur-sm">
            {room.tag}
          </span>
        ) : null}
        {isSelected ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#B85042] px-3 py-1 text-xs font-semibold text-white shadow-sm">
            <Check className="h-3 w-3" />
            Selected in Desk
          </span>
        ) : null}
      </div>

      {/* Left / Right Arrow Controls */}
      {total > 1 ? (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous photo of ${room.name}`}
            className="absolute top-1/2 left-3 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E5D9C5]/80 bg-[#FAF6F0]/90 text-[#1F1A17] shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#9E3F32] sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next photo of ${room.name}`}
            className="absolute top-1/2 right-3 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#E5D9C5]/80 bg-[#FAF6F0]/90 text-[#1F1A17] shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#9E3F32] sm:h-9 sm:w-9"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Subtle Dot Indicators */}
          <div
            className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 rounded-full bg-[#1F1A17]/45 px-2.5 py-1.5 backdrop-blur-xs"
            role="tablist"
            aria-label={`Select photo for ${room.name}`}
          >
            {room.images.map((img, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={img.src}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Photo ${idx + 1} of ${total} for ${room.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    active
                      ? "w-4 bg-[#FAF6F0]"
                      : "w-1.5 bg-[#FAF6F0]/55 hover:bg-[#FAF6F0]/85"
                  }`}
                />
              );
            })}
          </div>
        </>
      ) : null}

      {/* Existing size badge bottom-right */}
      <div className="pointer-events-none absolute right-4 bottom-4 z-10 rounded-full bg-[#1F1A17]/75 px-3 py-1 text-xs font-medium text-[#FAF6F0] backdrop-blur-sm">
        {room.size}
      </div>
    </div>
  );
}

interface RoomShowcaseSectionProps {
  selectedRoom: RoomCategory;
  onReserveRoom: (room: RoomCategory) => void;
}

export function RoomShowcaseSection({
  selectedRoom,
  onReserveRoom,
}: RoomShowcaseSectionProps) {
  return (
    <section
      id="rooms"
      className="scroll-mt-20 bg-[#FAF6F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.42 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#9E3F32] uppercase">
            Curated Accommodations
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1F1A17] sm:text-4xl lg:text-[44px]">
            Sunlit Heritage Rooms &amp; Suites
          </h2>
          <HeritageDivider className="my-5" />
          <p className="text-base leading-relaxed text-[#5C534A]">
            Four thoughtfully appointed categories blending quiet Pink City
            elegance with modern air-conditioned comfort — every stay booked
            direct enjoys our best tariff.
          </p>
        </motion.div>

        {/* Editorial 2x2 Room Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {ROOMS.map((room, index) => {
            const isSelected = selectedRoom === room.name;

            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.42,
                  delay: (index % 2) * 0.05,
                  ease: "easeOut",
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(31,26,23,0.09)] ${
                  isSelected
                    ? "border-[#B85042] shadow-[0_12px_32px_rgba(184,80,66,0.12)]"
                    : "border-[#E5D9C5] shadow-[0_6px_22px_rgba(31,26,23,0.04)]"
                }`}
              >
                {/* Interactive Multi-Image Room Photography Slider */}
                <RoomImageSlider room={room} isSelected={isSelected} />

                {/* Editorial Content Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#8A6A12] uppercase">
                      {room.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#1F1A17] sm:text-[28px]">
                      {room.name}
                    </h3>
                  </div>

                  {/* Bed & Capacity Meta Row */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#F3ECE1] py-3 text-xs font-medium text-[#5C534A] sm:text-[13px]">
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-[#B85042]" />
                      {room.bedConfig}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-[#B85042]" />
                      {room.capacity}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#C59B27]" />
                      {room.size}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-[#5C534A] sm:text-[15px]">
                    {room.description}
                  </p>

                  {/* Amenity Pills */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {room.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="rounded-full border border-[#E5D9C5] bg-[#FAF6F0] px-3 py-1 text-xs font-medium text-[#5C534A]"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>

                  {/* Reserve Action Footer */}
                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#F3ECE1] pt-5">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#5C534A] uppercase">
                        Direct Desk Tariff
                      </p>
                      <p className="text-sm font-semibold text-[#9E3F32]">
                        Best Rate on WhatsApp
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onReserveRoom(room.name)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#B85042] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(184,80,66,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9E3F32] hover:shadow-[0_6px_18px_rgba(158,63,50,0.3)]"
                    >
                      <span>Reserve This Room</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
