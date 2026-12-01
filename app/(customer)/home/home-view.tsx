"use client";

import { useState, useId, useMemo } from "react";
import Link from "next/link";
import { CustomerHeader } from "@/app/components/customer-header";
import { PitchCard } from "@/app/components/pitch-card";
import { BookingModal } from "@/app/components/booking-modal";
import {
  PITCHES,
  PICKUP_GAMES,
  filterPitches,
  formatMatchInvite,
  removeBookingById,
  useBookings,
  type PickupGame,
} from "@/app/lib/turfs";
import { usePitchBooking } from "@/app/lib/use-pitch-booking";

export function HomeView() {
  const searchInputId = useId();
  const formatSelectId = useId();
  const surfaceSelectId = useId();
  const priceSelectId = useId();

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [formatFilter, setFormatFilter] = useState<string>("all");
  const [surfaceFilter, setSurfaceFilter] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [eveningOnly, setEveningOnly] = useState<boolean>(false);

  const myBookings = useBookings();
  const [showBookingsDrawer, setShowBookingsDrawer] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }

  const booking = usePitchBooking(showToast);

  function removeBooking(id: string) {
    removeBookingById(id);
    showToast("Booking cancelled successfully.");
  }

  function handleJoinPickup(game: PickupGame) {
    showToast(`Request sent to captain ${game.captain} for "${game.title}"!`);
  }

  const filteredPitches = useMemo(
    () =>
      filterPitches(PITCHES, {
        searchQuery,
        formatFilter,
        surfaceFilter,
        priceFilter,
        eveningOnly,
      }),
    [searchQuery, formatFilter, surfaceFilter, priceFilter, eveningOnly],
  );

  function resetFilters() {
    setFormatFilter("all");
    setSurfaceFilter("all");
    setPriceFilter("all");
    setEveningOnly(false);
    setSearchQuery("");
  }

  return (
    <>
      <a href="#home-content" className="skip-link">
        Skip to pitches
      </a>

      <CustomerHeader
        onOpenBookingsDrawer={() => setShowBookingsDrawer(true)}
      />

      {/* Main Home Content */}
      <main id="home-content">
        {/* Hero Section */}
        <section className="home-hero wrap">
          <div className="home-hero-top">
            <div>
              <h1>
                Find your ground.
                <br />
                Book your slot.
                <br />
                <span className="headline-last">
                  Play tonight.
                  <svg viewBox="0 0 390 15" aria-hidden="true">
                    <path d="M3 10Q175-4 386 8" />
                  </svg>
                </span>
              </h1>
            </div>
            <p className="home-hero-subtitle">
              Explore verified all-weather football turfs across the country.
            </p>
          </div>

          {/* If user has bookings, show quick notification banner */}
          {myBookings.length > 0 && (
            <div className="my-bookings-bar">
              <span aria-hidden="true">⚽</span>
              <span>
                You have{" "}
                <strong>
                  {myBookings.length} upcoming match
                  {myBookings.length > 1 ? "es" : ""}
                </strong>{" "}
                booked! Next game: <strong>{myBookings[0].pitchName}</strong> (
                {myBookings[0].slot})
              </span>
              <button
                type="button"
                className="my-bookings-btn-link"
                onClick={() => setShowBookingsDrawer(true)}
              >
                View match details →
              </button>
            </div>
          )}

          {/* Search & Filter Console */}
          <div
            className="home-search-panel"
            role="search"
            aria-label="Pitch search and filters"
          >
            <div className="search-input-wrapper">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                id={searchInputId}
                type="text"
                className="home-search-input"
                placeholder="Search by ground name, area (e.g. East Legon, Dzorwulu, Cantonments, Tema, Kumasi), surface, or amenity..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search pitches"
              />
              {searchQuery && (
                <button
                  type="button"
                  style={{
                    position: "absolute",
                    right: 14,
                    background: "none",
                    border: "none",
                    color: "var(--muted)",
                    fontSize: 16,
                  }}
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="filter-row">
              {/* Format Filter */}
              <div
                className="filter-group"
                role="group"
                aria-labelledby={formatSelectId}
              >
                <span id={formatSelectId} className="filter-label">
                  Format:
                </span>
                {(["all", "5-a-side", "7-a-side", "11-a-side"] as const).map(
                  (fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      className={`filter-pill ${formatFilter === fmt ? "active" : ""}`}
                      onClick={() => setFormatFilter(fmt)}
                    >
                      {fmt === "all" ? "All Formats" : fmt}
                    </button>
                  ),
                )}
              </div>

              {/* Surface Filter */}
              <div
                className="filter-group"
                role="group"
                aria-labelledby={surfaceSelectId}
              >
                <span id={surfaceSelectId} className="filter-label">
                  Surface:
                </span>
                {(["all", "4G Astro", "3G Turf", "Hybrid Pro"] as const).map(
                  (surface) => (
                    <button
                      key={surface}
                      type="button"
                      className={`filter-pill ${surfaceFilter === surface ? "active" : ""}`}
                      onClick={() => setSurfaceFilter(surface)}
                    >
                      {surface === "all" ? "All" : surface}
                    </button>
                  ),
                )}
              </div>

              {/* Price & Evening toggles in Cedis */}
              <div
                className="filter-group"
                role="group"
                aria-labelledby={priceSelectId}
              >
                <span id={priceSelectId} className="filter-label">
                  Price:
                </span>
                <button
                  type="button"
                  className={`filter-pill ${priceFilter === "all" ? "active" : ""}`}
                  onClick={() => setPriceFilter("all")}
                >
                  Any
                </button>
                <button
                  type="button"
                  className={`filter-pill ${priceFilter === "under-250" ? "active" : ""}`}
                  onClick={() => setPriceFilter("under-250")}
                >
                  &lt; GH₵250
                </button>
                <button
                  type="button"
                  className={`filter-pill ${priceFilter === "250-320" ? "active" : ""}`}
                  onClick={() => setPriceFilter("250-320")}
                >
                  GH₵250 - GH₵320
                </button>
                <button
                  type="button"
                  className={`filter-pill ${priceFilter === "320-plus" ? "active" : ""}`}
                  onClick={() => setPriceFilter("320-plus")}
                >
                  &gt; GH₵320
                </button>
                <button
                  type="button"
                  className={`filter-pill filter-pill-secondary ${eveningOnly ? "active" : ""}`}
                  onClick={() => setEveningOnly(!eveningOnly)}
                >
                  🌙 Evening (18:00+)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Pitches Directory */}
        <section
          id="pitches"
          className="pitches-section wrap"
          aria-labelledby="pitches-title"
        >
          <div className="pitches-heading-bar">
            <div>
              <p className="eyebrow">VERIFIED FOOTBALL GROUNDS IN GHANA</p>
              <h2 id="pitches-title">Available Pitches Near You</h2>
            </div>
            <div className="pitches-count">
              Showing <strong>{filteredPitches.length}</strong> of{" "}
              {PITCHES.length} venues
              {(formatFilter !== "all" ||
                surfaceFilter !== "all" ||
                priceFilter !== "all" ||
                eveningOnly ||
                searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{
                    marginLeft: 12,
                    background: "none",
                    border: "none",
                    textDecoration: "underline",
                    cursor: "pointer",
                    color: "var(--ink)",
                    fontSize: 12,
                  }}
                >
                  Reset all filters
                </button>
              )}
            </div>
          </div>

          {filteredPitches.length === 0 ? (
            <div
              style={{
                padding: "60px 20px",
                textAlign: "center",
                border: "1px dashed var(--line)",
                borderRadius: 8,
              }}
            >
              <p style={{ fontSize: 16, marginBottom: 8, fontWeight: 600 }}>
                No pitches match your current criteria
              </p>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: 13,
                  marginBottom: 20,
                }}
              >
                Try loosening your filters, changing the format, or searching
                for a different area in Accra, Tema, or Kumasi.
              </p>
              <button
                type="button"
                className="button button-green"
                onClick={resetFilters}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="pitches-grid">
              {filteredPitches.map((pitch) => (
                <PitchCard
                  key={pitch.id}
                  pitch={pitch}
                  selectedSlot={
                    booking.selectedSlots[pitch.id] || pitch.slots[0]
                  }
                  onSelectSlot={booking.selectSlot}
                  onBookPitch={booking.openBookingModal}
                />
              ))}
            </div>
          )}
        </section>

        {/* Tonight's Pickup Matches & Ringers Needed */}
        <section
          id="community"
          className="community-section"
          aria-labelledby="community-heading"
        >
          <div className="wrap">
            <div className="community-header">
              <p className="eyebrow">
                <span className="status-dot" aria-hidden="true" /> SQUAD SHORT
                OF NUMBERS?
              </p>
              <h2 id="community-heading">
                Tonight&apos;s Open Games &amp; Ringers
              </h2>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: 13,
                  marginTop: 8,
                  maxWidth: 520,
                }}
              >
                Looking to play without organising the whole match? Or does your
                squad need an extra body before kick-off? Join open sessions
                hosted by verified community captains in Accra.
              </p>
            </div>

            <div className="community-grid">
              {PICKUP_GAMES.map((game) => (
                <div key={game.id} className="match-card">
                  <div>
                    <span className="match-card-badge">
                      ● {game.format} • {game.time}
                    </span>
                    <h3>{game.title}</h3>
                    <div className="match-card-info">
                      <div>📍 {game.venue}</div>
                      <div>👤 Captain: {game.captain}</div>
                      <div
                        style={{
                          color: "#234735",
                          fontWeight: 600,
                          marginTop: 6,
                        }}
                      >
                        🎯 Spot: {game.needed}
                      </div>
                    </div>
                  </div>
                  <div className="match-card-footer">
                    <span style={{ fontWeight: 600 }}>{game.cost}</span>
                    <button
                      type="button"
                      className="button button-lime"
                      style={{
                        padding: "8px 14px",
                        minHeight: 38,
                        fontSize: 11,
                      }}
                      onClick={() => handleJoinPickup(game)}
                    >
                      Request to Join <span>↗</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pitch Formats Tactical Guide */}
        <section
          id="formats"
          className="formats-section wrap"
          aria-labelledby="formats-title"
        >
          <div className="section-heading">
            <p className="eyebrow">THE GROUND RULEBOOK</p>
            <h2 id="formats-title">Choose Your Kind of Football</h2>
            <p
              style={{
                color: "var(--muted)",
                fontSize: 13,
                marginTop: 10,
                maxWidth: 520,
              }}
            >
              Whether it&apos;s high-intensity 5s under floodlights or full
              tactical 11s on the regulation turf, every ground in Ghana brings
              its own energy to match night.
            </p>
          </div>

          <div className="formats-grid">
            <div className="format-card">
              <span className="format-card-dimensions">
                30m × 20m • 5-A-SIDE
              </span>
              <h3>High Tempo. High Touches.</h3>
              <p>
                Fast-paced, relentless football. Rebound boards, short bursts of
                acceleration, and constant action on goal. Ideal for after-work
                matches with small crews in East Legon and Dzorwulu.
              </p>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setFormatFilter("5-a-side");
                  document
                    .getElementById("pitches")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse 5-a-side grounds <span>→</span>
              </button>
            </div>

            <div className="format-card">
              <span className="format-card-dimensions">
                55m × 37m • 7-A-SIDE
              </span>
              <h3>Tactical Balance &amp; Flow.</h3>
              <p>
                Ghana&apos;s favourite recreational format. Big enough for
                passing triangles and wide play, compact enough for every player
                to stay involved across 60 minutes.
              </p>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setFormatFilter("7-a-side");
                  document
                    .getElementById("pitches")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse 7-a-side grounds <span>→</span>
              </button>
            </div>

            <div className="format-card">
              <span className="format-card-dimensions">
                100m × 64m • 11-A-SIDE
              </span>
              <h3>The Pure Matchday Experience.</h3>
              <p>
                Full-size regulation pitch with standard goals, proper offsides,
                and room for complete tactical formations. Perfect for weekend
                friendlies, corporate leagues, and academy fixtures.
              </p>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setFormatFilter("11-a-side");
                  document
                    .getElementById("pitches")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse 11-a-side grounds <span>→</span>
              </button>
            </div>
          </div>
        </section>

        {/* Turf Owner CTA Banner */}
        <section className="wrap" aria-labelledby="owner-banner-title">
          <div className="owner-banner">
            <div>
              <p className="eyebrow">
                TURF MANAGERS &amp; GROUND OWNERS IN GHANA
              </p>
              <h3 id="owner-banner-title">
                Have floodlit hours waiting to be filled?
              </h3>
              <p>
                Join Ghana&apos;s leading network of verified pitches. Automate
                your evening slots, accept Mobile Money squad payments, and
                welcome local teams without picking up phone calls all day.
              </p>
            </div>
            <Link
              href="/#owners"
              className="button button-lime"
              style={{ whiteSpace: "nowrap" }}
            >
              List your turf <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <BookingModal
        dialogRef={booking.bookingDialog}
        activePitch={booking.activePitchForBooking}
        bookingDate={booking.bookingDate}
        setBookingDate={booking.setBookingDate}
        bookingSlot={booking.bookingSlot}
        setBookingSlot={booking.setBookingSlot}
        captainName={booking.captainName}
        setCaptainName={booking.setCaptainName}
        matchName={booking.matchName}
        setMatchName={booking.setMatchName}
        squadSize={booking.squadSize}
        setSquadSize={booking.setSquadSize}
        bookingSuccess={booking.bookingSuccess}
        onSubmit={booking.handleBookingSubmit}
        onCopyInvite={booking.copyMatchInvite}
        onViewBookings={() => setShowBookingsDrawer(true)}
      />

      {/* "My Bookings" Slide Drawer */}
      {showBookingsDrawer && (
        <div
          className="my-bookings-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bookings-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowBookingsDrawer(false);
          }}
        >
          <div className="my-bookings-content max-[760px]:pb-[calc(28px+env(safe-area-inset-bottom,0px))]">
            <div className="my-bookings-header">
              <div>
                <span className="eyebrow">YOUR RESERVATIONS</span>
                <h3
                  id="bookings-drawer-title"
                  style={{ fontSize: 24, marginTop: 4 }}
                >
                  My Bookings
                </h3>
              </div>
              <button
                type="button"
                className="dialog-close"
                style={{ position: "static", width: "auto", height: "auto" }}
                onClick={() => setShowBookingsDrawer(false)}
                aria-label="Close drawer"
              >
                ×
              </button>
            </div>

            {myBookings.length === 0 ? (
              <div
                style={{
                  padding: "40px 10px",
                  textAlign: "center",
                  color: "var(--muted)",
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    marginBottom: 8,
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}
                >
                  No active bookings yet
                </p>
                <p style={{ fontSize: 12, lineHeight: 1.8 }}>
                  Pick a ground from the list, select an available evening slot,
                  and reserve your pitch in seconds.
                </p>
                <button
                  type="button"
                  className="button button-green"
                  style={{ marginTop: 20 }}
                  onClick={() => setShowBookingsDrawer(false)}
                >
                  Explore pitches <span>→</span>
                </button>
              </div>
            ) : (
              <div>
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--muted)",
                    marginBottom: 16,
                  }}
                >
                  You have {myBookings.length} confirmed ground reservation
                  {myBookings.length > 1 ? "s" : ""}:
                </p>
                {myBookings.map((b) => (
                  <div key={b.id} className="booking-item-card">
                    <span className="booking-ref-badge">{b.id}</span>
                    <h4 className="booking-item-title">{b.pitchName}</h4>
                    <div className="booking-item-details">
                      <div>📍 {b.location}</div>
                      <div>
                        📅 {b.date} • <strong>{b.slot}</strong> ({b.format})
                      </div>
                      <div>👤 Organiser: {b.captain}</div>
                      <div>🏷️ Match: {b.matchName}</div>
                      <div
                        style={{
                          fontWeight: 600,
                          color: "var(--ink)",
                          marginTop: 4,
                        }}
                      >
                        Total: GH₵{b.price}.00
                      </div>
                    </div>
                    <div className="booking-item-actions">
                      <button
                        type="button"
                        className="button button-lime"
                        style={{
                          padding: "6px 12px",
                          minHeight: 34,
                          fontSize: 10,
                        }}
                        onClick={() => {
                          navigator.clipboard?.writeText(formatMatchInvite(b));
                          showToast(
                            "Match invite copied to clipboard for your WhatsApp squad!",
                          );
                        }}
                      >
                        Copy invite <span>↗</span>
                      </button>
                      <button
                        type="button"
                        className="text-link"
                        style={{
                          fontSize: 10,
                          color: "#a13232",
                          borderColor: "#a13232",
                        }}
                        onClick={() => removeBooking(b.id)}
                      >
                        Cancel match
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification */}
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
