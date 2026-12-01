"use client";

import type { FormEvent, RefObject } from "react";
import Link from "next/link";
import type { Booking, Pitch } from "../lib/turfs";

interface BookingModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  activePitch: Pitch | null;
  bookingDate: string;
  setBookingDate: (value: string) => void;
  bookingSlot: string;
  setBookingSlot: (value: string) => void;
  captainName: string;
  setCaptainName: (value: string) => void;
  matchName: string;
  setMatchName: (value: string) => void;
  squadSize: number;
  setSquadSize: (value: number) => void;
  bookingSuccess: Booking | null;
  onSubmit: (e: FormEvent) => void;
  onCopyInvite: (booking: Booking) => void;
  onViewBookings?: () => void;
}

export function BookingModal({
  dialogRef,
  activePitch,
  bookingDate,
  setBookingDate,
  bookingSlot,
  setBookingSlot,
  captainName,
  setCaptainName,
  matchName,
  setMatchName,
  squadSize,
  setSquadSize,
  bookingSuccess,
  onSubmit,
  onCopyInvite,
  onViewBookings,
}: BookingModalProps) {
  return (
    <dialog
      ref={dialogRef}
      className="action-dialog"
      aria-labelledby="booking-dialog-title"
      onClick={(event) => {
        if (event.target !== dialogRef.current) return;
        const bounds = dialogRef.current.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        ) {
          dialogRef.current.close();
        }
      }}
    >
      <button
        type="button"
        className="dialog-close"
        onClick={() => dialogRef.current?.close()}
        aria-label="Close booking dialog"
      >
        ×
      </button>

      {bookingSuccess ? (
        <div role="status">
          <span className="eyebrow">MATCH SORTED • BOOKING CONFIRMED</span>
          <h2 id="booking-dialog-title">See you on the pitch.</h2>
          <div
            style={{
              background: "#eaf0db",
              padding: 18,
              borderRadius: 6,
              marginBlock: 16,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              Booking Reference
            </div>
            <div
              style={{
                fontFamily: "var(--font-zodiak), serif",
                fontSize: 26,
                fontWeight: 700,
                marginBlock: 4,
              }}
            >
              {bookingSuccess.id}
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.7, marginTop: 8 }}>
              <strong>{bookingSuccess.pitchName}</strong>
              <br />
              {bookingSuccess.location}
              <br />
              {bookingSuccess.date} at <strong>{bookingSuccess.slot}</strong> (
              {bookingSuccess.format})
            </div>
          </div>

          <p
            style={{
              fontSize: 12,
              color: "var(--muted)",
              lineHeight: 1.8,
              marginBottom: 16,
            }}
          >
            Your reservation has been confirmed with the ground manager. Present
            this reference code on arrival.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button
              type="button"
              className="button button-lime"
              onClick={() => onCopyInvite(bookingSuccess)}
            >
              Copy squad invite for WhatsApp <span>↗</span>
            </button>
            {onViewBookings ? (
              <button
                type="button"
                className="button button-green"
                onClick={() => {
                  dialogRef.current?.close();
                  onViewBookings();
                }}
              >
                View in My Bookings <span>↗</span>
              </button>
            ) : (
              <Link
                href="/bookings"
                className="button button-green"
                onClick={() => dialogRef.current?.close()}
              >
                View in My Bookings <span>↗</span>
              </Link>
            )}
          </div>
        </div>
      ) : (
        activePitch && (
          <div>
            <span className="eyebrow">RESERVE YOUR PITCH</span>
            <h2 id="booking-dialog-title">{activePitch.name}</h2>
            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7 }}>
              {activePitch.location} • {activePitch.surface}
            </p>

            <form onSubmit={onSubmit} style={{ marginTop: 20 }}>
              <label>
                Match Day
                <select
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  required
                >
                  <option value="Tonight">Tonight (Instant Play)</option>
                  <option value="Tomorrow">Tomorrow Evening</option>
                  <option value="This Friday">This Friday Night</option>
                  <option value="This Saturday">This Saturday</option>
                  <option value="Next Week">Next Week</option>
                </select>
              </label>

              <label>
                Kick-off Slot (60 mins)
                <select
                  value={bookingSlot}
                  onChange={(e) => setBookingSlot(e.target.value)}
                  required
                >
                  {activePitch.slots.map((s) => (
                    <option key={s} value={s}>
                      {s} — Available
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Match Organiser Name
                <input
                  type="text"
                  required
                  maxLength={80}
                  placeholder="e.g. Kwame Mensah"
                  value={captainName}
                  onChange={(e) => setCaptainName(e.target.value)}
                />
              </label>

              <label>
                Match Name / Team Note
                <input
                  type="text"
                  maxLength={100}
                  placeholder="e.g. Thursday Night 5s"
                  value={matchName}
                  onChange={(e) => setMatchName(e.target.value)}
                />
              </label>

              <label>
                Squad Size (for cost split)
                <select
                  value={squadSize}
                  onChange={(e) => setSquadSize(Number(e.target.value))}
                >
                  <option value={10}>10 players (5-a-side)</option>
                  <option value={12}>12 players (6-a-side)</option>
                  <option value={14}>14 players (7-a-side)</option>
                  <option value={16}>16 players (8-a-side)</option>
                  <option value={22}>22 players (11-a-side)</option>
                </select>
              </label>

              <div
                style={{
                  background: "#fffef7",
                  border: "1px solid var(--line)",
                  padding: 14,
                  borderRadius: 5,
                  marginBlock: 16,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  <span>Pitch Fee</span>
                  <span>GH₵{activePitch.pricePerHour}.00</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    color: "var(--muted)",
                    marginTop: 4,
                  }}
                >
                  <span>Split among {squadSize} players</span>
                  <span>
                    GH₵{(activePitch.pricePerHour / squadSize).toFixed(2)} /
                    player
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="button button-green"
                style={{ width: "100%" }}
              >
                Confirm Pitch Booking <span>↗</span>
              </button>
              <small className="form-note">
                No payment charged now. Verified grounds allow payment on match
                arrival via Mobile Money (MoMo) or cash.
              </small>
            </form>
          </div>
        )
      )}
    </dialog>
  );
}
