"use client";

import React, { useState, useCallback } from "react";
import { RoomCategory } from "@/data/hotel";
import { Navbar } from "./Navbar";
import { HeroBookingSection } from "./HeroBookingSection";
import { RoomShowcaseSection } from "./RoomShowcaseSection";
import { DirectBenefitsAmenitiesSection } from "./DirectBenefitsAmenitiesSection";
import { LocationGuideSection } from "./LocationGuideSection";
import { GuestReviewsSection } from "./GuestReviewsSection";
import { HouseRulesFaqSection } from "./HouseRulesFaqSection";
import { FooterAndFloatingCta } from "./FooterAndFloatingCta";

export function PandyaNiwasPage() {
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory>(
    "Deluxe Double Room"
  );
  const [selectionNotice, setSelectionNotice] = useState<string | null>(null);
  const [highlightPulse, setHighlightPulse] = useState(0);

  const scrollToBookingDesk = useCallback(() => {
    const el = document.getElementById("book-direct");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setHighlightPulse((n) => n + 1);
  }, []);

  const handleReserveRoom = useCallback(
    (room: RoomCategory) => {
      setSelectedRoom(room);
      setSelectionNotice(
        `${room} selected — choose your dates below to check live availability on WhatsApp.`
      );
      scrollToBookingDesk();
    },
    [scrollToBookingDesk]
  );

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1F1A17]">
      <Navbar onBookDirectClick={scrollToBookingDesk} />
      <main>
        <HeroBookingSection
          selectedRoom={selectedRoom}
          onRoomChange={(room) => {
            setSelectedRoom(room);
            setSelectionNotice(null);
          }}
          selectionNotice={selectionNotice}
          onDismissNotice={() => setSelectionNotice(null)}
          highlightPulse={highlightPulse}
        />
        <RoomShowcaseSection
          selectedRoom={selectedRoom}
          onReserveRoom={handleReserveRoom}
        />
        <DirectBenefitsAmenitiesSection />
        <LocationGuideSection />
        <GuestReviewsSection />
        <HouseRulesFaqSection />
      </main>
      <FooterAndFloatingCta onBookDirectClick={scrollToBookingDesk} />
    </div>
  );
}
