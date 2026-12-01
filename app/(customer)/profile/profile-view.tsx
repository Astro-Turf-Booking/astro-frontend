"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CustomerHeader } from "@/app/components/customer-header";
import { logout } from "@/app/lib/auth";
import { toast } from "@/app/lib/toast";
import { useBookings } from "@/app/lib/turfs";

interface ProfilePrefs {
  displayName: string;
  city: string;
  preferredFormat: string;
}

const PREFS_KEY = "turfr_profile_prefs";
const PREFS_EVENT = "turfr:profile-prefs-update";
const DEFAULT_PREFS: ProfilePrefs = {
  displayName: "Turfr Player",
  city: "Accra",
  preferredFormat: "5-a-side",
};

let cachedPrefsRaw: string | null = null;
let cachedPrefsParsed: ProfilePrefs = DEFAULT_PREFS;

function subscribePrefs(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

function getPrefsSnapshot(): ProfilePrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw === cachedPrefsRaw) return cachedPrefsParsed;
    cachedPrefsRaw = raw;
    cachedPrefsParsed = raw
      ? { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<ProfilePrefs>) }
      : DEFAULT_PREFS;
    return cachedPrefsParsed;
  } catch {
    return DEFAULT_PREFS;
  }
}

function getPrefsServerSnapshot(): ProfilePrefs {
  return DEFAULT_PREFS;
}

export function ProfileView() {
  const router = useRouter();
  const myBookings = useBookings();
  const savedPrefs = useSyncExternalStore(
    subscribePrefs,
    getPrefsSnapshot,
    getPrefsServerSnapshot,
  );

  const [displayName, setDisplayName] = useState(savedPrefs.displayName);
  const [city, setCity] = useState(savedPrefs.city);
  const [preferredFormat, setPreferredFormat] = useState(
    savedPrefs.preferredFormat,
  );
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  function handleSavePrefs(e: FormEvent) {
    e.preventDefault();
    const nextPrefs: ProfilePrefs = {
      displayName: displayName.trim() || "Turfr Player",
      city,
      preferredFormat,
    };
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(nextPrefs));
      window.dispatchEvent(new Event(PREFS_EVENT));
      toast.success("Match preferences saved.");
    } catch {
      toast.error("Could not save preferences locally.");
    }
  }

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.info("Logged out successfully");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Failed to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  const initials = (savedPrefs.displayName || "TP")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <>
      <a href="#profile-content" className="skip-link">
        Skip to profile
      </a>

      <CustomerHeader />

      <main id="profile-content" className="pb-12">
        <section className="wrap flex flex-col gap-4 py-10 pb-7 max-[760px]:py-7 max-[760px]:pb-5">
          <p className="eyebrow">PLAYER ACCOUNT &amp; SETTINGS</p>
          <h1 className="mt-1.5 font-serif text-[clamp(34px,4.4vw,56px)] leading-[1.1] tracking-[-2.2px]">
            Your Profile
          </h1>
          <p className="max-w-[520px] text-[14px] leading-[1.8] text-[var(--muted)]">
            Manage your match preferences, quick links, and session settings.
          </p>
        </section>

        <section className="wrap pb-12">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] items-start gap-6 max-[900px]:grid-cols-1">
            <div className="rounded-lg border border-[var(--line)] bg-[#fffef7] p-[26px]">
              <div className="flex items-center gap-4 border-b border-[var(--line)] pb-5">
                <div
                  className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[var(--green)] font-serif text-lg font-bold text-[var(--lime)]"
                  aria-hidden="true"
                >
                  {initials || "TP"}
                </div>
                <div>
                  <h2 className="font-serif text-[22px] tracking-[-0.5px]">
                    {savedPrefs.displayName}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {savedPrefs.city}, Ghana • {savedPrefs.preferredFormat}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-b border-[var(--line)] py-[18px]">
                <div>
                  <span className="mb-1 block text-[11px] text-[var(--muted)]">
                    Active bookings
                  </span>
                  <strong className="font-serif text-xl text-[var(--ink)]">
                    {myBookings.length}
                  </strong>
                </div>
                <div>
                  <span className="mb-1 block text-[11px] text-[var(--muted)]">
                    Home city
                  </span>
                  <strong className="font-serif text-xl text-[var(--ink)]">
                    {savedPrefs.city}
                  </strong>
                </div>
              </div>

              <div className="mt-2.5 flex flex-col">
                <Link
                  href="/bookings"
                  className="flex min-h-[46px] items-center justify-between border-b border-[var(--line)] py-2.5 text-[13px] text-[var(--ink)]"
                >
                  <span>View my bookings</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/explore"
                  className="flex min-h-[46px] items-center justify-between border-b border-[var(--line)] py-2.5 text-[13px] text-[var(--ink)]"
                >
                  <span>Find a pitch nearby</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/#owners"
                  className="flex min-h-[46px] items-center justify-between py-2.5 text-[13px] text-[var(--ink)]"
                >
                  <span>List a turf as an owner</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--line)] bg-[#fffef7] p-[26px]">
              <p className="eyebrow">MATCH PREFERENCES</p>
              <h2 className="mt-2 font-serif text-[26px] tracking-[-0.8px]">
                Player defaults
              </h2>
              <form className="mt-4 space-y-5" onSubmit={handleSavePrefs}>
                <div>
                  <label
                    htmlFor="profile-name"
                    className="mb-2 block text-xs text-[var(--ink)]"
                  >
                    Captain / Player name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    maxLength={80}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Kwame Mensah"
                    className="min-h-[49px] w-full min-w-0 rounded-[5px] border border-[#bec9b7] bg-[#fffef7] px-3.5 py-3 text-base text-[var(--ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-city"
                    className="mb-2 block text-xs text-[var(--ink)]"
                  >
                    Preferred city
                  </label>
                  <select
                    id="profile-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="min-h-[49px] w-full min-w-0 rounded-[5px] border border-[#bec9b7] bg-[#fffef7] px-3.5 py-3 text-[15px] text-[var(--ink)]"
                  >
                    <option value="Accra">Accra</option>
                    <option value="Tema">Tema</option>
                    <option value="Kumasi">Kumasi</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="profile-format"
                    className="mb-2 block text-xs text-[var(--ink)]"
                  >
                    Preferred match format
                  </label>
                  <select
                    id="profile-format"
                    value={preferredFormat}
                    onChange={(e) => setPreferredFormat(e.target.value)}
                    className="min-h-[49px] w-full min-w-0 rounded-[5px] border border-[#bec9b7] bg-[#fffef7] px-3.5 py-3 text-[15px] text-[var(--ink)]"
                  >
                    <option value="5-a-side">5-a-side</option>
                    <option value="7-a-side">7-a-side</option>
                    <option value="11-a-side">11-a-side</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="button button-green mt-5 w-full"
                >
                  Save preferences <span>↗</span>
                </button>
              </form>

              <div className="mt-7 flex flex-col gap-4 border-t border-[var(--line)] pt-[22px]">
                <div>
                  <h3 className="mb-1 font-serif text-[17px]">
                    Account session
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    Sign out of your current Turfr session or switch accounts.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/login" className="button button-white">
                    Switch account
                  </Link>
                  <button
                    type="button"
                    className="button button-lime"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut ? "Leaving..." : "Log out"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
