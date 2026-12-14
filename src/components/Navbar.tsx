"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ArchEmblem, WhatsAppIcon } from "./ArchEmblem";

const NAV_LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "Pink City Location", href: "#location" },
  { label: "Amenities", href: "#amenities" },
  { label: "Guest Reviews", href: "#reviews" },
  { label: "House Rules", href: "#house-rules" },
] as const;

interface NavbarProps {
  onBookDirectClick: () => void;
}

export function Navbar({ onBookDirectClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMobileNav = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5D9C5] bg-[#FAF6F0]/95 shadow-[0_6px_24px_rgba(31,26,23,0.06)] backdrop-blur-md"
          : "border-b border-[#E5D9C5]/70 bg-[#FAF6F0]/92 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Custom Arch Emblem + Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:rounded-md"
          aria-label="Pandya Niwas Jaipur Home"
        >
          <ArchEmblem className="h-9 w-8 text-[#9E3F32] transition-transform duration-300 group-hover:scale-[1.03]" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-[0.14em] text-[#1F1A17] sm:text-xl">
              PANDYA NIWAS
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.26em] text-[#9E3F32] uppercase">
              <span className="inline-block h-px w-3 bg-[#C59B27]" />
              JAIPUR
            </span>
          </div>
        </a>

        {/* Center: Clean Editorial Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#5C534A] transition-colors hover:text-[#9E3F32] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#B85042] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Single High-Impact Direct WhatsApp CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBookDirectClick}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-[#B85042] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(184,80,66,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9E3F32] hover:shadow-[0_6px_18px_rgba(158,63,50,0.34)] sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Book Direct on WhatsApp</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5D9C5] bg-white text-[#1F1A17] transition-colors hover:border-[#B85042] hover:text-[#9E3F32] lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#E5D9C5] bg-[#FAF6F0] lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleMobileNav}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-[#1F1A17] transition-colors hover:bg-[#F3ECE1] hover:text-[#9E3F32]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookDirectClick();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B85042] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9E3F32]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Book Direct on WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
