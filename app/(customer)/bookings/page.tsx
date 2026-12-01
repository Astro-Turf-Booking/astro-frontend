import type { Metadata } from "next";
import { BookingsView } from "./bookings-view";

export const metadata: Metadata = {
  title: "My Bookings — Turfr",
  description: "View and manage your upcoming football pitch bookings.",
};

export default function BookingsPage() {
  return <BookingsView />;
}
