"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Footprints,
  Car,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { HOTEL_INFO, LANDMARKS } from "@/data/hotel";
import { HeritageDivider } from "./ArchEmblem";

type FilterTab = "all" | "walk" | "drive";

export function LocationGuideSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filteredLandmarks = LANDMARKS.filter((item) => {
    if (activeTab === "all") return true;
    return item.mode === activeTab;
  });

  return (
    <section
      id="location"
      className="scroll-mt-20 bg-[#FAF6F0] py-20 sm:py-24 lg:py-28"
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
            Unbeatable Chandpole Address
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl lg:text-[44px]">
            Pink City Landmarks &amp; Transit Guide
          </h2>
          <HeritageDivider className="my-5" />
          <p className="text-base leading-relaxed text-[#5C534A]">
            Step outside Pandya Niwas onto historic Nahargarh Road and reach
            Jaipur’s royal palaces, UNESCO monuments, metro station, and
            heritage bazaars in minutes.
          </p>
        </motion.div>

        {/* 2-Column Editorial Split */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Pink City Photography + Verified Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.42 }}
            className="overflow-hidden rounded-2xl border border-[#E5D9C5] bg-white shadow-[0_10px_30px_rgba(31,26,23,0.06)] lg:col-span-5"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3ECE1]">
              <img
                src="/images/jaipur-pink-city.jpg"
                alt="Golden-hour sunlit terracotta sandstone architecture and jharokha arches in Jaipur's Pink City"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0]/95 px-3.5 py-1.5 text-xs font-semibold text-[#9E3F32] shadow-sm backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" />
                Heart of Old Jaipur • Pink City
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8A6A12] uppercase">
                Exact Property Location
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#1F1A17]">
                Pandya Niwas, Chandpole
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">
                {HOTEL_INFO.address}
              </p>

              {/* Landmark Callout */}
              <div className="mt-5 rounded-xl border border-[#E5D9C5] bg-[#FAF6F0] p-4">
                <p className="text-xs font-semibold text-[#1F1A17]">
                  Easy Old-City Arrival Tip
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C534A]">
                  Look directly opposite{" "}
                  <span className="font-semibold text-[#9E3F32]">
                    Lal Hathi Mandir
                  </span>{" "}
                  on Nahargarh Road. Free on-site parking is available right at
                  the property for private cars and cabs.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={HOTEL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B85042] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3F32]"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Open Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Filter Tabs + Proximity Cards */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.42, delay: 0.05 }}
            className="lg:col-span-7"
          >
            {/* Filter Tabs */}
            <div
              className="mb-6 inline-flex flex-wrap gap-2 rounded-full border border-[#E5D9C5] bg-white p-1.5 shadow-sm"
              role="tablist"
              aria-label="Filter landmarks by travel mode"
            >
              {(
                [
                  { id: "all", label: "All Nearby (7)" },
                  { id: "walk", label: "Walking Distance (5)" },
                  { id: "drive", label: "Short Drive (2)" },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? "bg-[#B85042] text-white shadow-sm"
                        : "text-[#5C534A] hover:bg-[#FAF6F0] hover:text-[#1F1A17]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Landmarks List */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {filteredLandmarks.map((landmark) => {
                const isWalk = landmark.mode === "walk";
                return (
                  <div
                    key={landmark.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#E5D9C5] bg-white p-5 shadow-[0_4px_16px_rgba(31,26,23,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C59B27] hover:shadow-[0_10px_24px_rgba(31,26,23,0.06)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-xl font-semibold text-[#1F1A17]">
                        {landmark.name}
                      </h3>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          isWalk
                            ? "bg-[#FAF6F0] text-[#9E3F32] ring-1 ring-[#E5D9C5]"
                            : "bg-[#F3ECE1] text-[#8A6A12] ring-1 ring-[#C59B27]/40"
                        }`}
                      >
                        {isWalk ? (
                          <Footprints className="h-3.5 w-3.5" />
                        ) : (
                          <Car className="h-3.5 w-3.5" />
                        )}
                        {landmark.time}
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#5C534A]">
                      {landmark.note}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F3ECE1] pt-3 text-xs">
                      <span className="font-medium text-[#5C534A]">
                        Distance from Hotel
                      </span>
                      <span className="font-semibold text-[#1F1A17]">
                        {landmark.distance}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
