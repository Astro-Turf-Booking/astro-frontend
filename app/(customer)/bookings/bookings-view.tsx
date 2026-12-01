"use client";

import { useState } from "react";
import Link from "next/link";
import { CustomerHeader } from "@/app/components/customer-header";
import {
  formatMatchInvite,
  removeBookingById,
  useBookings,
  type Booking,
} from "@/app/lib/turfs";

export function BookingsView() {
  const myBookings = useBookings();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }

  function handleCopyInvite(booking: Booking) {
    navigator.clipboard?.writeText(formatMatchInvite(booking));
    showToast("Match invite copied to clipboard for your WhatsApp squad!");
  }

  function handleCancelBooking(id: string) {
    removeBookingById(id);
    showToast("Booking cancelled successfully.");
  }

  const totalSpend = myBookings.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <a href="#bookings-content" className="skip-link">
        Skip to bookings
      </a>

      <CustomerHeader />

      <main id="bookings-content" className="pb-12">
        <section className="wrap flex flex-col gap-4 py-10 pb-7 max-[760px]:py-7 max-[760px]:pb-5">
          <p className="eyebrow">YOUR MATCH SCHEDULE</p>
          <h1 className="mt-1.5 font-serif text-[clamp(34px,4.4vw,56px)] leading-[1.1] tracking-[-2.2px]">
            My Bookings
          </h1>
          <p className="max-w-[520px] text-[14px] leading-[1.8] text-[var(--muted)]">
            Keep track of your upcoming pitch reservations, share squad invites,
            or manage match details.
          </p>

          <div className="mt-2 grid grid-cols-3 gap-4 max-[760px]:grid-cols-1">
            <div className="flex flex-col gap-1.5 rounded-lg border border-[var(--line)] bg-[#fffef7] px-5 py-[18px]">
              <span className="text-[11px] tracking-[0.4px] text-[var(--muted)]">
                Upcoming matches
              </span>
              <strong className="font-serif text-xl text-[var(--ink)]">
                {myBookings.length}
              </strong>
            </div>
            <div className="flex flex-col gap-1.5 rounded-lg border border-[var(--line)] bg-[#fffef7] px-5 py-[18px]">
              <span className="text-[11px] tracking-[0.4px] text-[var(--muted)]">
                Next kick-off
              </span>
              <strong className="font-serif text-xl text-[var(--ink)]">
                {myBookings.length > 0
                  ? `${myBookings[0].date} • ${myBookings[0].slot}`
                  : "No match scheduled"}
              </strong>
            </div>
            <div className="flex flex-col gap-1.5 rounded-lg border border-[var(--line)] bg-[#fffef7] px-5 py-[18px]">
              <span className="text-[11px] tracking-[0.4px] text-[var(--muted)]">
                Total pitch fees
              </span>
              <strong className="font-serif text-xl text-[var(--ink)]">
                GH₵{totalSpend}.00
              </strong>
            </div>
          </div>
        </section>

        <section
          className="wrap py-4 pb-12"
          aria-labelledby="bookings-list-heading"
        >
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--line)] pb-5">
            <div>
              <p className="eyebrow">RESERVATIONS</p>
              <h2
                id="bookings-list-heading"
                className="text-[clamp(26px,3vw,36px)] tracking-[-1.2px]"
              >
                {myBookings.length > 0
                  ? `${myBookings.length} Active Reservation${myBookings.length > 1 ? "s" : ""}`
                  : "No Active Reservations"}
              </h2>
            </div>
            <Link href="/explore" className="text-link">
              Book another pitch <span aria-hidden="true">→</span>
            </Link>
          </div>

          {myBookings.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 rounded-lg border border-dashed border-[var(--line)] bg-[#fffef7] px-6 py-14 text-center">
              <p className="text-[17px] font-bold text-[var(--ink)]">
                No active bookings yet
              </p>
              <p className="mb-2.5 max-w-[400px] text-[13px] leading-[1.75] text-[var(--muted)]">
                Find a verified turf near you, pick an evening slot, and reserve
                your match in seconds.
              </p>
              <Link href="/explore" className="button button-green">
                Explore pitches <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
              {myBookings.map((booking) => (
                <article
                  key={booking.id}
                  className="flex flex-col justify-between rounded-md border border-[var(--line)] bg-[#fffef7] p-[18px]"
                >
                  <div>
                    <span className="mb-2 inline-block rounded bg-[var(--lime)] px-2 py-[3px] text-[9px] font-bold tracking-[0.8px] text-[var(--ink)]">
                      {booking.id}
                    </span>
                    <h3 className="mb-1.5 font-serif text-lg">
                      {booking.pitchName}
                    </h3>
                    <div className="mb-3.5 text-[11px] leading-[1.7] text-[var(--muted)]">
                      <div>📍 {booking.location}</div>
                      <div>
                        📅 {booking.date} • <strong>{booking.slot}</strong> (
                        {booking.format})
                      </div>
                      <div>👤 Organiser: {booking.captain}</div>
                      <div>🏷️ Match: {booking.matchName}</div>
                      <div className="mt-1 font-semibold text-[var(--ink)]">
                        Total: GH₵{booking.price}.00
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      className="button button-lime !min-h-10 !px-3.5 !py-2 !text-[11px]"
                      onClick={() => handleCopyInvite(booking)}
                    >
                      Copy invite <span>↗</span>
                    </button>
                    <button
                      type="button"
                      className="text-link min-h-10 !border-[#a13232] !text-[11px] !text-[#a13232]"
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      Cancel match
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {toastMessage && (
        <div
          className="fixed right-6 bottom-6 z-[60] flex items-center gap-3 rounded-md bg-[var(--green)] px-[22px] py-3.5 text-xs text-[var(--paper)] shadow-[0_10px_30px_#142b2140] max-[760px]:right-4 max-[760px]:left-4 max-[760px]:bottom-[calc(64px+env(safe-area-inset-bottom,0px)+16px)] [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:bottom-[calc(52px+env(safe-area-inset-bottom,0px)+12px)]"
          role="status"
          aria-live="polite"
        >
          <span aria-hidden="true">✳</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
