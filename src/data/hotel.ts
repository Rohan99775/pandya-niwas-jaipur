export const HOTEL_INFO = {
  name: "Pandya Niwas",
  city: "Jaipur",
  tagline: "Pink City Heritage Boutique Stay",
  address:
    "2091, Nahargarh Road, Opposite Lal Hathi Mandir, Chandpole, Pink City, Jaipur, Rajasthan 302001",
  shortAddress: "2091, Nahargarh Rd, Opposite Lal Hathi Mandir, Chandpole, Jaipur 302001",
  phoneDisplay: "+91 99294 42022",
  phoneHref: "tel:+919929442022",
  whatsappNumber: "919929442022",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pandya+Niwas+2091+Nahargarh+Road+Opposite+Lal+Hathi+Mandir+Chandpole+Jaipur+302001",
  checkIn: "2:00 PM",
  checkOut: "10:00 AM",
  googleRating: "4.3",
  googleReviewsCount: "1,200+",
  bookingRating: "8.0",
  bookingReviewsCount: "400+",
} as const;

export const ROOM_CATEGORIES = [
  "Standard Twin Room",
  "Standard Double Room",
  "Deluxe Double Room",
  "Deluxe Heritage Suite",
] as const;

export type RoomCategory = (typeof ROOM_CATEGORIES)[number];

export const GUEST_OPTIONS = [
  "1 Adult",
  "2 Adults",
  "2 Adults + 1 Child",
  "Family / 3+ Guests",
] as const;

export type GuestOption = (typeof GUEST_OPTIONS)[number];

export interface RoomImage {
  src: string;
  alt: string;
}

export interface RoomItem {
  id: string;
  name: RoomCategory;
  subtitle: string;
  description: string;
  bedConfig: string;
  capacity: string;
  size: string;
  image: string;
  imageAlt: string;
  images: RoomImage[];
  amenities: string[];
  tag?: string;
}

export const ROOMS: RoomItem[] = [
  {
    id: "standard-twin",
    name: "Standard Twin Room",
    subtitle: "For Solo Explorers & Travel Companions",
    description:
      "Bright, airy heritage-styled sanctuary featuring crisp twin beds, cool marble flooring, and tranquil Pink City charm after a day wandering Jaipur’s historic bazaars.",
    bedConfig: "2 Twin Beds",
    capacity: "Up to 2 Guests",
    size: "210 sq ft",
    image: "/images/room-standard-twin.jpg",
    imageAlt:
      "Sunlit Standard Twin Room at Pandya Niwas Jaipur with twin beds and Rajasthani block-printed accents",
    images: [
      {
        src: "/images/room-standard-twin.jpg",
        alt: "Sunlit Standard Twin Room at Pandya Niwas Jaipur with twin beds and Rajasthani block-printed accents",
      },
      {
        src: "/images/room-standard-twin-2.jpg",
        alt: "Standard Twin Room sunlit arched window corner with teak luggage bench and tea console",
      },
      {
        src: "/images/room-standard-bath.jpg",
        alt: "Spotless hot and cold en-suite marble bathroom with brass fixtures and fresh cotton towels",
      },
    ],
    amenities: [
      "Air Conditioning",
      "High-Speed Wi-Fi",
      "Hot & Cold En-Suite Bath",
      "Fresh Cotton Linens",
    ],
  },
  {
    id: "standard-double",
    name: "Standard Double Room",
    subtitle: "Cozy Pink City Retreat",
    description:
      "Thoughtfully appointed for couples and business travelers seeking quiet interior comfort in the heart of Chandpole, complete with a carved writing desk and warm tea service.",
    bedConfig: "1 Plush Double Bed",
    capacity: "Up to 2 Guests",
    size: "230 sq ft",
    image: "/images/room-standard-double.jpg",
    imageAlt:
      "Cozy Standard Double Room at Pandya Niwas with plush double bed, work desk, and brass tea kettle",
    images: [
      {
        src: "/images/room-standard-double.jpg",
        alt: "Cozy Standard Double Room at Pandya Niwas with plush double bed, work desk, and brass tea kettle",
      },
      {
        src: "/images/room-standard-double-2.jpg",
        alt: "Standard Double Room carved rosewood writing desk with brass kettle setup beside sunlit arched window",
      },
      {
        src: "/images/room-standard-bath.jpg",
        alt: "Bright heritage en-suite bathroom with ivory stone vanity, warm brass fixtures, and rain shower",
      },
    ],
    amenities: [
      "Air Conditioning",
      "Tea & Coffee Kettle",
      "Dedicated Work Desk",
      "Quiet Interior Comfort",
    ],
  },
  {
    id: "deluxe-double",
    name: "Deluxe Double Room",
    subtitle: "Spacious Heritage-Inspired Interiors",
    description:
      "Elevated Rajasthani elegance with scalloped arch accents, generous king or queen bedding, a sunlit cane-and-wood seating nook, and curated bath amenities.",
    bedConfig: "King / Queen Bed",
    capacity: "2 Adults + 1 Child",
    size: "285 sq ft",
    image: "/images/room-deluxe-double.jpg",
    imageAlt:
      "Spacious Deluxe Double Room with scalloped Jaipur arch alcove, king bed, and sunlit seating nook",
    images: [
      {
        src: "/images/room-deluxe-double.jpg",
        alt: "Spacious Deluxe Double Room with scalloped Jaipur arch alcove, king bed, and sunlit seating nook",
      },
      {
        src: "/images/room-deluxe-double-2.jpg",
        alt: "Deluxe Double Room sunlit cane-and-teak window seating nook and carved minibar credenza",
      },
      {
        src: "/images/room-deluxe-bath.jpg",
        alt: "Deluxe Double Room honed sandstone marble en-suite bathroom with scalloped arch mirror",
      },
    ],
    amenities: [
      "Minibar",
      "Window Seating Nook",
      "Complimentary Wi-Fi",
      "Curated Toiletries",
    ],
    tag: "Guest Favorite",
  },
  {
    id: "deluxe-heritage-suite",
    name: "Deluxe Heritage Suite",
    subtitle: "Expansive Family & Couple Sanctuary",
    description:
      "Our signature haveli-inspired suite offering an adjoining private lounge, traditional Rajasthani arch craftsmanship, premium layered bedding, and unhurried space for families.",
    bedConfig: "King Bed + Lounge Seating",
    capacity: "Family / 3–4 Guests",
    size: "390 sq ft",
    image: "/images/room-heritage-suite.jpg",
    imageAlt:
      "Expansive Deluxe Heritage Suite at Pandya Niwas with carved teak bed, private lounge, and Rajasthani arches",
    images: [
      {
        src: "/images/room-heritage-suite.jpg",
        alt: "Expansive Deluxe Heritage Suite at Pandya Niwas with carved teak bed, private lounge, and Rajasthani arches",
      },
      {
        src: "/images/room-heritage-suite-2.jpg",
        alt: "Deluxe Heritage Suite private lounge with sandstone sofa, scalloped archways, and jaali light",
      },
      {
        src: "/images/room-heritage-suite-bath.jpg",
        alt: "Deluxe Heritage Suite luxury Rajasthani marble bathroom with arched brass mirror and walk-in shower",
      },
    ],
    amenities: [
      "Separate Lounge Seating",
      "Rajasthani Arch Accents",
      "Premium Bedding",
      "Full Modern Amenities",
    ],
    tag: "Signature Suite",
  },
];

export interface LandmarkItem {
  name: string;
  distance: string;
  time: string;
  mode: "walk" | "drive";
  category: "heritage" | "transit";
  note: string;
}

export const LANDMARKS: LandmarkItem[] = [
  {
    name: "Lal Hathi Mandir",
    distance: "Directly Opposite",
    time: "1 min walk",
    mode: "walk",
    category: "heritage",
    note: "Our unmistakable Chandpole landmark right across Nahargarh Road.",
  },
  {
    name: "Choti Chaupar Metro Station",
    distance: "650 m",
    time: "~8 min walk",
    mode: "walk",
    category: "transit",
    note: "Effortless Jaipur Metro connectivity across the Pink City & beyond.",
  },
  {
    name: "Jantar Mantar",
    distance: "1.1 km",
    time: "~13 min walk",
    mode: "walk",
    category: "heritage",
    note: "UNESCO World Heritage astronomical observatory in the royal enclave.",
  },
  {
    name: "City Palace Jaipur",
    distance: "1.3 km",
    time: "~16 min walk",
    mode: "walk",
    category: "heritage",
    note: "Royal courtyards, Peacock Gate, and museum galleries just a stroll away.",
  },
  {
    name: "Hawa Mahal",
    distance: "1.4 km",
    time: "~18 min walk",
    mode: "walk",
    category: "heritage",
    note: "Jaipur’s iconic Palace of Winds and vibrant Johari & Bapu Bazaar lanes.",
  },
  {
    name: "Nahargarh Fort",
    distance: "4.5 km",
    time: "~15 min drive",
    mode: "drive",
    category: "heritage",
    note: "Scenic Aravalli hilltop fort with panoramic sunset views over Jaipur.",
  },
  {
    name: "Jaipur Junction Railway Station",
    distance: "4.7 km",
    time: "~15 min drive",
    mode: "drive",
    category: "transit",
    note: "Direct, quick access for arriving rail travelers and day-trip departures.",
  },
];

export interface ReviewItem {
  id: string;
  guestName: string;
  origin: string;
  platform: "Google Reviews" | "Booking.com";
  rating: string;
  stayType: string;
  quote: string;
  highlight: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    guestName: "Ananya & Vikram Mehta",
    origin: "Mumbai, India",
    platform: "Google Reviews",
    rating: "5.0 / 5",
    stayType: "Deluxe Heritage Suite • Family Stay",
    quote:
      "Finding spotless rooms and free private parking right inside Chandpole felt like discovering a hidden gem. We walked to City Palace and Hawa Mahal every morning, and the front desk guided us to the best local kachori spots.",
    highlight: "Spotless Rooms & Rare Pink City Parking",
  },
  {
    id: "rev-2",
    guestName: "Claire Deschamps",
    origin: "Lyon, France",
    platform: "Booking.com",
    rating: "9.0 / 10",
    stayType: "Deluxe Double Room • Couple Stay",
    quote:
      "Warm, genuine Rajasthani hospitality from the moment we arrived. Our room was surprisingly spacious, quiet despite being in the vibrant heart of Old Jaipur, and impeccably clean with comfortable linens.",
    highlight: "Spacious, Quiet & Warm Hospitality",
  },
  {
    id: "rev-3",
    guestName: "Rajeshwar Kulkarni",
    origin: "Bengaluru, India",
    platform: "Google Reviews",
    rating: "5.0 / 5",
    stayType: "Standard Double Room • Heritage Weekend",
    quote:
      "Unbeatable location opposite Lal Hathi Mandir — just minutes from Choti Chaupar Metro and the bazaars. Booking directly on WhatsApp was effortless, transparent, and great value for money.",
    highlight: "Central Location & Transparent Value",
  },
  {
    id: "rev-4",
    guestName: "Hannah & Liam O’Connor",
    origin: "Dublin, Ireland",
    platform: "Booking.com",
    rating: "8.8 / 10",
    stayType: "Standard Twin Room • Friends Trip",
    quote:
      "The staff helped us arrange an early sunrise drive up to Nahargarh Fort and checked in to make sure our arrival from Jaipur Junction was smooth. Clean bathrooms, strong AC, and authentic old-city character.",
    highlight: "Helpful Staff & Effortless Sightseeing",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  badge: string;
  answer: string;
  details: string[];
}

export const HOUSE_RULES_FAQS: FaqItem[] = [
  {
    id: "timings",
    question: "Check-in & Check-out Timings",
    badge: "2:00 PM / 10:00 AM",
    answer:
      "Standard check-in begins at 2:00 PM and check-out is at 10:00 AM so our housekeeping team can prepare every room to crisp heritage standards.",
    details: [
      "Arriving early from Jaipur Junction or the airport? Message us on WhatsApp — early check-in is accommodated subject to room readiness, and complimentary luggage storage is available.",
      "Late check-out requests can be coordinated directly with our front desk a day prior.",
    ],
  },
  {
    id: "parking",
    question: "Free On-Site Parking in Chandpole (Pink City)",
    badge: "Complimentary",
    answer:
      "Unlike most properties inside Jaipur’s historic walled Pink City, Pandya Niwas provides complimentary on-site parking for guests traveling by private car or taxi.",
    details: [
      "Set your navigation to 2091, Nahargarh Road, Opposite Lal Hathi Mandir, Chandpole, Jaipur 302001.",
      "For smoother entry during busy evening bazaar hours, ping us on WhatsApp (+91 99294 42022) 15 minutes before arrival and our team will share the clearest approach route and assist with parking.",
    ],
  },
  {
    id: "id-policy",
    question: "Government Photo ID & Family-Friendly Stay Guidelines",
    badge: "Required at Check-in",
    answer:
      "Pandya Niwas is a safe, welcoming, family-friendly heritage stay. In accordance with Rajasthan hospitality regulations, all adult guests must present a valid Government-issued Photo ID upon arrival.",
    details: [
      "Accepted Indian IDs: Aadhaar Card, Passport, Driving Licence, or Voter ID (PAN cards are not accepted as address proof).",
      "International travelers: Valid Passport with Indian Visa is required at check-in.",
      "Outside visitors are welcome in the lobby area during daytime hours; registered guests only in rooms overnight.",
    ],
  },
  {
    id: "stair-access",
    question: "Heritage Architecture & Stair Access Note",
    badge: "No Elevator",
    answer:
      "In keeping with its traditional Pink City heritage structure, Pandya Niwas features classic stair access across floors and does not have an elevator.",
    details: [
      "Our courteous bell staff gladly assists with carrying all luggage to and from your room.",
      "Traveling with senior family members or prefer minimal stairs? Let us know on WhatsApp when booking and we will prioritize lower-floor room allocation subject to availability.",
    ],
  },
  {
    id: "direct-booking",
    question: "How Direct WhatsApp Booking & Best-Rate Confirmation Works",
    badge: "Zero Commission",
    answer:
      "Booking directly through WhatsApp connects you straight to the Pandya Niwas front desk — eliminating third-party OTA commissions and giving you real-time room availability.",
    details: [
      "Select your dates, room category, and guest count in our booking bar to launch a pre-filled WhatsApp message.",
      "Receive our best direct tariff, room photos if desired, parking reservation, and clear arrival guidance within minutes.",
    ],
  },
];

export function buildWhatsAppBookingUrl(params: {
  checkIn: string;
  checkOut: string;
  room: string;
  guests: string;
  nights?: number;
}): string {
  const formatReadableDate = (iso: string) => {
    if (!iso) return "Flexible";
    const [year, month, day] = iso.split("-").map(Number);
    if (!year || !month || !day) return iso;
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const nightsLabel =
    params.nights && params.nights > 0
      ? ` (${params.nights} ${params.nights === 1 ? "Night" : "Nights"})`
      : "";

  const message = [
    "Namaste Pandya Niwas Team,",
    "",
    "I would like to check room availability and request your best direct rate:",
    `• Check-in: ${formatReadableDate(params.checkIn)}`,
    `• Check-out: ${formatReadableDate(params.checkOut)}${nightsLabel}`,
    `• Room Category: ${params.room}`,
    `• Guests: ${params.guests}`,
    "",
    "Kindly share availability and direct tariff details. Thank you!",
  ].join("\n");

  return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(customNote?: string): string {
  const text =
    customNote ??
    "Namaste Pandya Niwas Team, I am visiting your official website and would like to inquire about direct room availability and tariff in Jaipur.";
  return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
