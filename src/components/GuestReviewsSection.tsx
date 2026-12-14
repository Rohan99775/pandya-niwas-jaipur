"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  Quote,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { HOTEL_INFO, REVIEWS } from "@/data/hotel";
import { HeritageDivider } from "./ArchEmblem";

export function GuestReviewsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const scrollStartLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(480, el.clientWidth * 0.8);
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.pageX - el.offsetLeft;
    scrollStartLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.15;
    trackRef.current.scrollLeft = scrollStartLeftRef.current - walk;
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-y border-[#E5D9C5] bg-[#F3ECE1] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.42 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#9E3F32] uppercase">
            Trusted by Travelers Worldwide
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl lg:text-[44px]">
            Words from Our Guests
          </h2>
          <HeritageDivider className="my-5" />
          <p className="text-base leading-relaxed text-[#5C534A]">
            Over 1,600 verified ratings across Google and Booking.com praising
            our spotless rooms, warm Rajasthani hospitality, central Chandpole
            location, and honest value.
          </p>
        </motion.div>

        {/* Dual Verified Platform Rating Cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.42, delay: 0.04 }}
          className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {/* Google Reviews Badge Card */}
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5D9C5] bg-white p-6 shadow-[0_6px_22px_rgba(31,26,23,0.04)]">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#5C534A] uppercase">
                Google Reviews
              </p>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-semibold text-[#1F1A17]">
                  {HOTEL_INFO.googleRating}
                </span>
                <span className="text-sm font-medium text-[#5C534A]">
                  / 5 Stars
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#9E3F32]">
                Across {HOTEL_INFO.googleReviewsCount} Verified Reviews
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <div
                className="flex items-center gap-0.5 text-[#C59B27]"
                aria-label="4.3 out of 5 stars"
              >
                <Star className="h-4 w-4 fill-[#C59B27]" />
                <Star className="h-4 w-4 fill-[#C59B27]" />
                <Star className="h-4 w-4 fill-[#C59B27]" />
                <Star className="h-4 w-4 fill-[#C59B27]" />
                <Star className="h-4 w-4 fill-[#C59B27]/45" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#5C534A] ring-1 ring-[#E5D9C5]">
                <CheckCircle2 className="h-3 w-3 text-[#9E3F32]" />
                Highly Rated
              </span>
            </div>
          </div>

          {/* Booking.com Badge Card */}
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5D9C5] bg-white p-6 shadow-[0_6px_22px_rgba(31,26,23,0.04)]">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#5C534A] uppercase">
                Booking.com
              </p>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-semibold text-[#1F1A17]">
                  {HOTEL_INFO.bookingRating}
                </span>
                <span className="text-sm font-medium text-[#5C534A]">
                  / 10 Rating
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#9E3F32]">
                Across {HOTEL_INFO.bookingReviewsCount} Verified Stays
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF6F0] text-[#9E3F32] ring-1 ring-[#E5D9C5]">
                <Award className="h-5 w-5 text-[#C59B27]" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A6A12] ring-1 ring-[#E5D9C5]">
                Very Good
              </span>
            </div>
          </div>
        </motion.div>

        {/* Subtle Carousel Controls */}
        <div className="mt-9 flex items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-wide text-[#5C534A]">
            Swipe or drag to explore verified guest stories
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous guest reviews"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E5D9C5] bg-white text-[#1F1A17] shadow-xs transition-colors hover:border-[#B85042] hover:text-[#9E3F32]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next guest reviews"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E5D9C5] bg-white text-[#1F1A17] shadow-xs transition-colors hover:border-[#B85042] hover:text-[#9E3F32]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Horizontal Scrollable/Slideable Reviews Track */}
      <div className="mt-5 w-full">
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          role="region"
          aria-label="Verified guest reviews carousel"
          className={`no-scrollbar flex w-full gap-5 overflow-x-auto px-0 pb-2 select-none ${
            isDragging
              ? "cursor-grabbing scroll-auto"
              : "cursor-grab snap-x snap-mandatory scroll-smooth"
          }`}
        >
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#E5D9C5] bg-white p-7 shadow-[0_6px_22px_rgba(31,26,23,0.04)] transition-all duration-300 hover:border-[#C59B27]/80 hover:shadow-[0_12px_30px_rgba(31,26,23,0.07)] sm:w-[440px] lg:w-[480px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-[#FAF6F0] px-3 py-1 text-xs font-semibold text-[#9E3F32] ring-1 ring-[#E5D9C5]">
                    {review.highlight}
                  </span>
                  <Quote className="h-5 w-5 shrink-0 text-[#C59B27]/65" />
                </div>

                <p className="mt-5 font-serif text-xl leading-relaxed text-[#1F1A17] italic">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F3ECE1] pt-4">
                <div>
                  <p className="text-sm font-semibold text-[#1F1A17]">
                    {review.guestName}
                  </p>
                  <p className="text-xs text-[#5C534A]">
                    {review.origin} • {review.stayType}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-[#8A6A12]">
                    {review.rating}
                  </p>
                  <p className="text-[11px] text-[#5C534A]">{review.platform}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
