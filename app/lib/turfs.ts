"use client";

import { useSyncExternalStore } from "react";

export interface Pitch {
  id: string;
  name: string;
  location: string;
  city: string;
  distance: string;
  format: ("5-a-side" | "7-a-side" | "11-a-side")[];
  surface: "4G Astro" | "3G Turf" | "Indoor Arena" | "Hybrid Pro";
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  description: string;
  amenities: string[];
  slots: string[];
}

export interface Booking {
  id: string;
  pitchId: string;
  pitchName: string;
  location: string;
  date: string;
  slot: string;
  matchName: string;
  captain: string;
  price: number;
  format: string;
  createdAt: string;
}

export interface PickupGame {
  id: string;
  title: string;
  venue: string;
  format: string;
  time: string;
  needed: string;
  cost: string;
  captain: string;
}

export const PITCHES: Pitch[] = [
  {
    id: "astros-dzorwulu",
    name: "Astros Football Arena",
    location: "Dzorwulu, Accra",
    city: "Accra",
    distance: "1.2 km away",
    format: ["5-a-side", "7-a-side"],
    surface: "4G Astro",
    pricePerHour: 280,
    rating: 4.9,
    reviewCount: 164,
    description:
      "Accra's premier floodlit 4G community turf. High-grade shock-absorption infill, clean changing facilities, chilled drinks lounge, and pro match balls.",
    amenities: [
      "LED Floodlights",
      "Chilled Lounge",
      "Free Bibs & Balls",
      "Secure Parking",
      "Changing Rooms",
    ],
    slots: ["18:00", "19:30", "21:00"],
  },
  {
    id: "underbridge-legon",
    name: "Underbridge Turf Arena",
    location: "East Legon, Accra",
    city: "Accra",
    distance: "2.4 km away",
    format: ["5-a-side", "7-a-side"],
    surface: "4G Astro",
    pricePerHour: 320,
    rating: 4.9,
    reviewCount: 240,
    description:
      "Vibrant East Legon evening hotspot. FIFA-standard turf, rooftop spectator viewing terrace, smoothie & grill bar, and automated match highlight cams.",
    amenities: [
      "Spectator Terrace",
      "Match Cameras",
      "Grill & Drinks Bar",
      "Floodlights",
      "Sound System",
    ],
    slots: ["18:30", "20:00", "21:30"],
  },
  {
    id: "kotobabi-wembley",
    name: "Kotobabi Wembley Arena",
    location: "Kotobabi, New Town, Accra",
    city: "Accra",
    distance: "3.1 km away",
    format: ["7-a-side", "11-a-side"],
    surface: "Hybrid Pro",
    pricePerHour: 350,
    rating: 4.8,
    reviewCount: 310,
    description:
      "Historic football hub in Accra with covered spectator stands, stadium lighting, digital scoreboard, and lively community atmosphere.",
    amenities: [
      "Stadium Stands",
      "Digital Scoreboard",
      "Night Floodlights",
      "Team Benches",
      "Secure Parking",
    ],
    slots: ["17:30", "19:00", "20:30"],
  },
  {
    id: "pitch-cantonments",
    name: "The Cantonments Pitch Club",
    location: "Cantonments / Osu, Accra",
    city: "Accra",
    distance: "2.8 km away",
    format: ["5-a-side", "7-a-side"],
    surface: "4G Astro",
    pricePerHour: 300,
    rating: 4.9,
    reviewCount: 118,
    description:
      "Well-maintained boutique turf nestled in quiet Cantonments. High-grade synthetic grass, private lockers, and referee booking services.",
    amenities: [
      "Private Lockers",
      "Floodlights",
      "Water Station",
      "Referee On Call",
      "Showers",
    ],
    slots: ["18:00", "19:30", "21:00"],
  },
  {
    id: "tema-harbour-turf",
    name: "Tema Harbour Astro Arena",
    location: "Community 1, Tema",
    city: "Tema",
    distance: "5.5 km away",
    format: ["7-a-side", "11-a-side"],
    surface: "3G Turf",
    pricePerHour: 250,
    rating: 4.7,
    reviewCount: 185,
    description:
      "Spacious all-weather community turf in Tema with sea-breeze evening matches, match officials, and excellent perimeter lighting.",
    amenities: [
      "Floodlights",
      "Perimeter Fencing",
      "Free Bibs",
      "Changing Facilities",
      "Parking",
    ],
    slots: ["18:00", "19:30", "21:00"],
  },
  {
    id: "asokwa-kumasi",
    name: "Asokwa Sports Ground Astro",
    location: "Asokwa, Kumasi",
    city: "Kumasi",
    distance: "4.8 km away",
    format: ["7-a-side", "11-a-side"],
    surface: "Hybrid Pro",
    pricePerHour: 220,
    rating: 4.8,
    reviewCount: 142,
    description:
      "Kumasi's top recreational football destination. Regulation 7s and full 11s configuration with bright floodlights and lively local atmosphere.",
    amenities: [
      "Floodlights",
      "Team Dugouts",
      "Spectator Stand",
      "Free Parking",
      "Ball Boys",
    ],
    slots: ["19:00", "20:30"],
  },
];

export const PICKUP_GAMES: PickupGame[] = [
  {
    id: "pickup-1",
    title: "East Legon Midweek 5s",
    venue: "Underbridge Turf Arena",
    format: "5-a-side",
    time: "Tonight • 20:00",
    needed: "Need 1 Goalkeeper",
    cost: "Free for GK",
    captain: "Kwame A.",
  },
  {
    id: "pickup-2",
    title: "Dzorwulu Casuals 7v7",
    venue: "Astros Football Arena",
    format: "7-a-side",
    time: "Tonight • 19:30",
    needed: "Need 2 Midfielders",
    cost: "GH₵30 / player",
    captain: "Kofi Mensah",
  },
  {
    id: "pickup-3",
    title: "Kotobabi Friday Night Scrimmage",
    venue: "Kotobabi Wembley Arena",
    format: "7-a-side",
    time: "Tomorrow • 20:00",
    needed: "Need 1 Striker",
    cost: "GH₵35 / player",
    captain: "Yaw Boateng",
  },
];

export const DEFAULT_SELECTED_SLOTS: Record<string, string> = {
  "astros-dzorwulu": "19:30",
  "underbridge-legon": "20:00",
  "kotobabi-wembley": "19:00",
  "pitch-cantonments": "19:30",
  "tema-harbour-turf": "19:30",
  "asokwa-kumasi": "19:00",
};

const BOOKINGS_STORAGE_KEY = "turfr_bookings";
const BOOKINGS_EVENT = "turfr:bookings-update";
const emptyBookings: Booking[] = [];

let cachedRaw: string | null = null;
let cachedParsed: Booking[] = emptyBookings;

export function generateBookingId(): string {
  const code = Date.now().toString().slice(-4);
  return `TZ-${code}`;
}

export function subscribeBookings(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(BOOKINGS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BOOKINGS_EVENT, callback);
  };
}

export function getBookingsSnapshot(): Booking[] {
  if (typeof window === "undefined") return emptyBookings;
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as Booking[]) : emptyBookings;
    return cachedParsed;
  } catch {
    return emptyBookings;
  }
}

export function getBookingsServerSnapshot(): Booking[] {
  return emptyBookings;
}

export function useBookings(): Booking[] {
  return useSyncExternalStore(
    subscribeBookings,
    getBookingsSnapshot,
    getBookingsServerSnapshot,
  );
}

export function saveBooking(newBooking: Booking): void {
  try {
    const current = getBookingsSnapshot();
    const updated = [newBooking, ...current];
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(BOOKINGS_EVENT));
  } catch {
    // ignore storage errors
  }
}

export function removeBookingById(id: string): void {
  try {
    const current = getBookingsSnapshot();
    const updated = current.filter((b) => b.id !== id);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(BOOKINGS_EVENT));
  } catch {
    // ignore storage errors
  }
}

export function formatMatchInvite(booking: Booking, squadSize = 10): string {
  return `⚽ TURFR MATCH INVITATION\n\nGame: ${booking.matchName}\nGround: ${booking.pitchName} (${booking.location})\nWhen: ${booking.date} at ${booking.slot}\nRef: ${booking.id}\nCost: GH₵${booking.price} total (~GH₵${(booking.price / squadSize).toFixed(2)}/player)\n\nOrganised via Turfr Ghana. See you on the pitch!`;
}

export function filterPitches(
  pitches: Pitch[],
  options: {
    searchQuery: string;
    formatFilter: string;
    surfaceFilter: string;
    priceFilter: string;
    eveningOnly: boolean;
    cityFilter?: string;
  },
): Pitch[] {
  const {
    searchQuery,
    formatFilter,
    surfaceFilter,
    priceFilter,
    eveningOnly,
    cityFilter = "all",
  } = options;

  return pitches.filter((pitch) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesName = pitch.name.toLowerCase().includes(q);
      const matchesLoc = pitch.location.toLowerCase().includes(q);
      const matchesCity = pitch.city.toLowerCase().includes(q);
      const matchesSurface = pitch.surface.toLowerCase().includes(q);
      const matchesAmenities = pitch.amenities.some((a) =>
        a.toLowerCase().includes(q),
      );
      if (
        !matchesName &&
        !matchesLoc &&
        !matchesCity &&
        !matchesSurface &&
        !matchesAmenities
      ) {
        return false;
      }
    }

    if (cityFilter !== "all" && pitch.city !== cityFilter) {
      return false;
    }

    if (formatFilter !== "all") {
      if (
        !pitch.format.includes(
          formatFilter as "5-a-side" | "7-a-side" | "11-a-side",
        )
      ) {
        return false;
      }
    }

    if (surfaceFilter !== "all" && pitch.surface !== surfaceFilter) {
      return false;
    }

    if (priceFilter === "under-250" && pitch.pricePerHour >= 250) return false;
    if (
      priceFilter === "250-320" &&
      (pitch.pricePerHour < 250 || pitch.pricePerHour > 320)
    ) {
      return false;
    }
    if (priceFilter === "320-plus" && pitch.pricePerHour <= 320) return false;

    if (eveningOnly) {
      const hasEveningSlot = pitch.slots.some((s) => {
        const hour = parseInt(s.split(":")[0], 10);
        return hour >= 18;
      });
      if (!hasEveningSlot) return false;
    }

    return true;
  });
}
