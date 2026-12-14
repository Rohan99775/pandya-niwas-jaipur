"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Clock,
  CarFront,
  IdCard,
  Footprints,
} from "lucide-react";
import { HOTEL_INFO, HOUSE_RULES_FAQS } from "@/data/hotel";
import { HeritageDivider } from "./ArchEmblem";

const QUICK_POLICIES = [
  {
    icon: Clock,
    label: "Check-in / Check-out",
    value: `${HOTEL_INFO.checkIn} / ${HOTEL_INFO.checkOut}`,
  },
  {
    icon: CarFront,
    label: "On-Site Parking",
    value: "Free in Chandpole",
  },
  {
    icon: IdCard,
    label: "Guest Identification",
    value: "Valid Govt. Photo ID",
  },
  {
    icon: Footprints,
    label: "Heritage Access",
    value: "Traditional Stairs (No Lift)",
  },
] as const;

export function HouseRulesFaqSection() {
  const [openId, setOpenId] = useState<string | null>(HOUSE_RULES_FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="house-rules"
      className="scroll-mt-20 bg-[#FAF6F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.26em] text-[#9E3F32] uppercase">
            Good to Know Before You Arrive
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl lg:text-[44px]">
            Transparent House Rules &amp; FAQs
          </h2>
          <HeritageDivider className="my-5" />
          <p className="text-base leading-relaxed text-[#5C534A]">
            Clear, honest stay policies with zero surprises — so your Pink City
            check-in is relaxed from the moment you reach Nahargarh Road.
          </p>
        </motion.div>

        {/* Quick Policy Summary Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_POLICIES.map((policy) => {
            const Icon = policy.icon;
            return (
              <div
                key={policy.label}
                className="rounded-xl border border-[#E5D9C5] bg-white p-4 text-center shadow-[0_4px_14px_rgba(31,26,23,0.03)]"
              >
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF6F0] text-[#B85042] ring-1 ring-[#E5D9C5]">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-2.5 text-[11px] font-semibold tracking-wider text-[#5C534A] uppercase">
                  {policy.label}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#1F1A17] sm:text-[13px]">
                  {policy.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Expandable Accordion */}
        <div className="mt-8 space-y-3.5">
          {HOUSE_RULES_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen
                    ? "border-[#C59B27]/80 shadow-[0_8px_24px_rgba(31,26,23,0.06)]"
                    : "border-[#E5D9C5] hover:border-[#C59B27]/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-serif text-xl font-semibold text-[#1F1A17] sm:text-[22px]">
                      {faq.question}
                    </span>
                    <span className="rounded-full border border-[#E5D9C5] bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#9E3F32]">
                      {faq.badge}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5D9C5] bg-[#FAF6F0] text-[#5C534A] transition-transform duration-200 ${
                      isOpen ? "rotate-180 border-[#B85042] text-[#9E3F32]" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#F3ECE1] px-5 pt-4 pb-6 sm:px-6">
                        <p className="text-sm leading-relaxed text-[#1F1A17] sm:text-[15px]">
                          {faq.answer}
                        </p>
                        <ul className="mt-3.5 space-y-2">
                          {faq.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5C534A]"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59B27]"
                                aria-hidden="true"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
