"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Brand } from "./brand";
import { logout } from "../lib/auth";
import { toast } from "../lib/toast";
import { useBookings } from "../lib/turfs";

interface CustomerHeaderProps {
  onOpenBookingsDrawer?: () => void;
}

export function CustomerHeader({ onOpenBookingsDrawer }: CustomerHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const myBookings = useBookings();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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

  const isHome = pathname === "/home";
  const isExplore = pathname === "/explore";
  const isBookings = pathname === "/bookings";
  const isProfile = pathname === "/profile";

  return (
    <header className="site-header wrap">
      <Brand href="/home" />
      <nav aria-label="Customer navigation">
        {isHome ? (
          <>
            <a
              href="#pitches"
              className="header-login"
              style={{ fontWeight: 600 }}
            >
              Find Pitches
            </a>
            <a href="#community">Tonight&apos;s Games</a>
            <a href="#formats">Formats</a>
            <Link href="/#owners">For Owners</Link>
          </>
        ) : (
          <>
            <Link
              href="/home"
              className={isHome ? "header-login" : undefined}
              style={isHome ? { fontWeight: 600 } : undefined}
            >
              Home
            </Link>
            <Link
              href="/explore"
              className={isExplore ? "header-login" : undefined}
              style={isExplore ? { fontWeight: 600 } : undefined}
            >
              Explore
            </Link>
            <Link
              href="/bookings"
              className={isBookings ? "header-login" : undefined}
              style={isBookings ? { fontWeight: 600 } : undefined}
            >
              Bookings
            </Link>
            <Link
              href="/profile"
              className={isProfile ? "header-login" : undefined}
              style={isProfile ? { fontWeight: 600 } : undefined}
            >
              Profile
            </Link>
          </>
        )}
      </nav>
      <div className="header-actions">
        <span
          className="header-location-pill"
          title="Default search area in Ghana"
        >
          📍 Accra &amp; Kumasi, Ghana
        </span>
        {onOpenBookingsDrawer ? (
          <button
            type="button"
            className="header-badge-btn"
            onClick={onOpenBookingsDrawer}
            aria-label="View my bookings"
          >
            My Bookings
            {myBookings.length > 0 && (
              <span className="header-count-bubble">{myBookings.length}</span>
            )}
          </button>
        ) : (
          <Link
            href="/bookings"
            className="header-badge-btn"
            aria-label="View my bookings"
          >
            My Bookings
            {myBookings.length > 0 && (
              <span className="header-count-bubble">{myBookings.length}</span>
            )}
          </Link>
        )}
        <button
          type="button"
          className="header-badge-btn"
          onClick={handleLogout}
          disabled={isLoggingOut}
          aria-label="Log out"
          style={{ cursor: "pointer" }}
        >
          {isLoggingOut ? "Leaving..." : "Log out"}
        </button>
      </div>
    </header>
  );
}
