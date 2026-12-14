import React from "react";

export function ArchEmblem({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer scalloped Jaipur cusped arch */}
      <path
        d="M5 41V20.5C5 15.2 8.2 12.6 10.6 11.2C12.2 8.1 15.5 5.4 20 3C24.5 5.4 27.8 8.1 29.4 11.2C31.8 12.6 35 15.2 35 20.5V41"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner delicate arch */}
      <path
        d="M10.5 41V22.5C10.5 18.6 12.8 16.5 14.5 15.5C15.8 13.2 17.6 11.4 20 9.8C22.4 11.4 24.2 13.2 25.5 15.5C27.2 16.5 29.5 18.6 29.5 22.5V41"
        stroke="#C59B27"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crown lotus dot */}
      <circle cx="20" cy="18.5" r="2" fill="#C59B27" />
      {/* Base sandstone plinth */}
      <path
        d="M3 41H37"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeritageDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-10 bg-[#E5D9C5]" />
      <svg
        viewBox="0 0 16 16"
        className="h-3 w-3 text-[#C59B27]"
        fill="currentColor"
      >
        <path d="M8 1L10.2 5.8L15 8L10.2 10.2L8 15L5.8 10.2L1 8L5.8 5.8L8 1Z" />
      </svg>
      <span className="h-px w-10 bg-[#E5D9C5]" />
    </div>
  );
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}
