"use client";

import { useId, useMemo, useState } from "react";
import { CustomerHeader } from "@/app/components/customer-header";
import { PitchCard } from "@/app/components/pitch-card";
import { BookingModal } from "@/app/components/booking-modal";
import { PITCHES, filterPitches } from "@/app/lib/turfs";
import { usePitchBooking } from "@/app/lib/use-pitch-booking";

export function ExploreView() {
  const searchInputId = useId();
  const citySelectId = useId();
  const formatSelectId = useId();
  const surfaceSelectId = useId();
  const priceSelectId = useId();

  const [searchQuery, setSearchQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState("all");
  const [surfaceFilter, setSurfaceFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [eveningOnly, setEveningOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "rating-desc">(
    "featured",
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }

  const booking = usePitchBooking(showToast);

  const filteredPitches = useMemo(() => {
    const matched = filterPitches(PITCHES, {
      searchQuery,
      cityFilter,
      formatFilter,
      surfaceFilter,
      priceFilter,
      eveningOnly,
    });

    if (sortBy === "price-asc") {
      return [...matched].sort((a, b) => a.pricePerHour - b.pricePerHour);
    }
    if (sortBy === "rating-desc") {
      return [...matched].sort((a, b) => b.rating - a.rating);
    }
    return matched;
  }, [
    searchQuery,
    cityFilter,
    formatFilter,
    surfaceFilter,
    priceFilter,
    eveningOnly,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    cityFilter !== "all" ||
    formatFilter !== "all" ||
    surfaceFilter !== "all" ||
    priceFilter !== "all" ||
    eveningOnly;

  function resetFilters() {
    setSearchQuery("");
    setCityFilter("all");
    setFormatFilter("all");
    setSurfaceFilter("all");
    setPriceFilter("all");
    setEveningOnly(false);
    setSortBy("featured");
  }

  return (
    <>
      <a href="#explore-content" className="skip-link">
        Skip to turf search
      </a>

      <CustomerHeader />

      <main id="explore-content" className="pb-12">
        <section className="wrap flex flex-col gap-4 py-10 pb-7 max-[760px]:py-7 max-[760px]:pb-5">
          <p className="eyebrow">DISCOVER &amp; SEARCH TURFS</p>
          <h1 className="mt-1.5 font-serif text-[clamp(34px,4.4vw,56px)] leading-[1.1] tracking-[-2.2px]">
            Explore pitches near you.
          </h1>
          <p className="max-w-[520px] text-[14px] leading-[1.8] text-[var(--muted)]">
            Search verified grounds by neighbourhood, city, format, surface, or
            floodlit evening availability.
          </p>

          <div
            className="flex flex-col gap-4 rounded-lg border border-[var(--line)] bg-[#fffef7] px-[26px] py-[22px] shadow-[0_4px_20px_#18301d0a] max-[760px]:p-4"
            role="search"
            aria-label="Explore turfs"
          >
            <div className="relative flex items-center">
              <svg
                className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-[var(--muted)]"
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
                className="min-h-12 w-full rounded-[5px] border border-[#bec9b7] bg-[var(--paper)] py-3 pr-10 pl-[42px] text-[13px] text-[var(--ink)] transition-colors focus:border-[#638747] focus:bg-white focus:outline-none"
                placeholder="Search East Legon, Dzorwulu, Cantonments, Tema, Kumasi, or floodlights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search turfs"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="absolute right-3 inline-flex min-h-8 min-w-8 items-center justify-center border-0 bg-transparent text-lg text-[var(--muted)]"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 max-[760px]:flex-col max-[760px]:items-start">
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-labelledby={citySelectId}
              >
                <span
                  id={citySelectId}
                  className="mr-1 text-[11px] text-[var(--muted)]"
                >
                  City:
                </span>
                {(["all", "Accra", "Tema", "Kumasi"] as const).map((city) => (
                  <button
                    key={city}
                    type="button"
                    className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] transition-all ${
                      cityFilter === city
                        ? "border-[var(--green)] bg-[var(--green)] font-medium text-[var(--paper)]"
                        : "border-[var(--line)] bg-transparent text-[var(--muted)] hover:border-[#829772] hover:bg-[#edf2e2] hover:text-[var(--ink)]"
                    }`}
                    onClick={() => setCityFilter(city)}
                  >
                    {city === "all" ? "All Cities" : city}
                  </button>
                ))}
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-labelledby={formatSelectId}
              >
                <span
                  id={formatSelectId}
                  className="mr-1 text-[11px] text-[var(--muted)]"
                >
                  Format:
                </span>
                {(["all", "5-a-side", "7-a-side", "11-a-side"] as const).map(
                  (fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] transition-all ${
                        formatFilter === fmt
                          ? "border-[var(--green)] bg-[var(--green)] font-medium text-[var(--paper)]"
                          : "border-[var(--line)] bg-transparent text-[var(--muted)] hover:border-[#829772] hover:bg-[#edf2e2] hover:text-[var(--ink)]"
                      }`}
                      onClick={() => setFormatFilter(fmt)}
                    >
                      {fmt === "all" ? "All Formats" : fmt}
                    </button>
                  ),
                )}
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-labelledby={surfaceSelectId}
              >
                <span
                  id={surfaceSelectId}
                  className="mr-1 text-[11px] text-[var(--muted)]"
                >
                  Surface:
                </span>
                {(["all", "4G Astro", "3G Turf", "Hybrid Pro"] as const).map(
                  (surface) => (
                    <button
                      key={surface}
                      type="button"
                      className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] transition-all ${
                        surfaceFilter === surface
                          ? "border-[var(--green)] bg-[var(--green)] font-medium text-[var(--paper)]"
                          : "border-[var(--line)] bg-transparent text-[var(--muted)] hover:border-[#829772] hover:bg-[#edf2e2] hover:text-[var(--ink)]"
                      }`}
                      onClick={() => setSurfaceFilter(surface)}
                    >
                      {surface === "all" ? "All" : surface}
                    </button>
                  ),
                )}
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-labelledby={priceSelectId}
              >
                <span
                  id={priceSelectId}
                  className="mr-1 text-[11px] text-[var(--muted)]"
                >
                  Price:
                </span>
                {(
                  [
                    { key: "all", label: "Any" },
                    { key: "under-250", label: "< GH₵250" },
                    { key: "250-320", label: "GH₵250 - GH₵320" },
                    { key: "320-plus", label: "> GH₵320" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] transition-all ${
                      priceFilter === item.key
                        ? "border-[var(--green)] bg-[var(--green)] font-medium text-[var(--paper)]"
                        : "border-[var(--line)] bg-transparent text-[var(--muted)] hover:border-[#829772] hover:bg-[#edf2e2] hover:text-[var(--ink)]"
                    }`}
                    onClick={() => setPriceFilter(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] transition-all ${
                    eveningOnly
                      ? "border-[#829772] bg-[var(--lime)] font-medium text-[var(--ink)]"
                      : "border-[var(--line)] bg-transparent text-[var(--muted)] hover:border-[#829772] hover:bg-[#edf2e2] hover:text-[var(--ink)]"
                  }`}
                  onClick={() => setEveningOnly(!eveningOnly)}
                >
                  🌙 Evening (18:00+)
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          className="wrap py-10 pb-15"
          aria-labelledby="explore-results-title"
        >
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--line)] pb-5">
            <div>
              <p className="eyebrow">AVAILABLE TURFS</p>
              <h2
                id="explore-results-title"
                className="text-[clamp(26px,3vw,36px)] tracking-[-1.2px]"
              >
                {filteredPitches.length}{" "}
                {filteredPitches.length === 1 ? "Pitch" : "Pitches"} Found
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as
                        | "featured"
                        | "price-asc"
                        | "rating-desc",
                    )
                  }
                  className="min-h-[38px] rounded-full border border-[var(--line)] bg-[#fffef7] px-3 py-1.5 text-xs text-[var(--ink)]"
                  aria-label="Sort turfs"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="rating-desc">Highest Rated</option>
                </select>
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[38px] border-0 bg-transparent text-xs text-[var(--ink)] underline underline-offset-4"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {filteredPitches.length === 0 ? (
            <div className="flex flex-col items-center gap-2.5 rounded-lg border border-dashed border-[var(--line)] bg-[#fffef7] px-6 py-14 text-center">
              <p className="text-[17px] font-bold text-[var(--ink)]">
                No turfs match your current filters
              </p>
              <p className="mb-2.5 max-w-[400px] text-[13px] leading-[1.75] text-[var(--muted)]">
                Try clearing one of your filters or searching for another city
                like Accra, Tema, or Kumasi.
              </p>
              <button
                type="button"
                className="button button-green"
                onClick={resetFilters}
              >
                Show all turfs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-7 max-[1100px]:grid-cols-2 max-[760px]:grid-cols-1">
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
      />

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
