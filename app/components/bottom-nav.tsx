"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavItem {
  label: string;
  href: string;
  ariaLabel: string;
  icon: (active: boolean) => ReactNode;
}

const ICON_CLASS =
  "h-5 w-5 shrink-0 [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:h-[18px] [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:w-[18px]";

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg
      className={ICON_CLASS}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.1 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  );
}

function ExploreIcon({ active }: { active: boolean }) {
  return (
    <svg
      className={ICON_CLASS}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.1 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function BookingsIcon({ active }: { active: boolean }) {
  return (
    <svg
      className={ICON_CLASS}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.1 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg
      className={ICON_CLASS}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.1 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="10" r="3" />
      <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
    </svg>
  );
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/home",
    ariaLabel: "Home — Main landing page and featured content",
    icon: (active) => <HomeIcon active={active} />,
  },
  {
    label: "Explore",
    href: "/explore",
    ariaLabel: "Explore — Discover and search for available turfs",
    icon: (active) => <ExploreIcon active={active} />,
  },
  {
    label: "Bookings",
    href: "/bookings",
    ariaLabel: "Bookings — View and manage bookings",
    icon: (active) => <BookingsIcon active={active} />,
  },
  {
    label: "Profile",
    href: "/profile",
    ariaLabel: "Profile — Access personal account and settings",
    icon: (active) => <ProfileIcon active={active} />,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      data-bottom-nav
      aria-label="Customer mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 block w-full border-t border-[var(--line)] bg-[#fffef7]/95 pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)] shadow-[0_-4px_20px_rgba(28,54,41,0.06)] backdrop-blur-md min-[761px]:hidden [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:block"
    >
      <div className="grid h-16 w-full grid-cols-4 items-stretch [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:h-[52px]">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.ariaLabel}
              className={`flex min-h-[48px] w-full min-w-[48px] select-none flex-col items-center justify-center gap-[3px] px-1 py-1.5 transition-colors duration-150 hover:text-[var(--green)] focus-visible:rounded-[10px] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#638342] motion-reduce:transition-none [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:gap-0.5 [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:p-1 ${
                isActive ? "text-[var(--green)]" : "text-[#5a6458]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-150 motion-reduce:transition-none [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:h-[22px] [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:w-[38px]`}
              >
                {item.icon(isActive)}
              </span>
              <span
                className={`max-w-full truncate whitespace-nowrap text-[11px] leading-[1.15] tracking-[0.01em] [@media(max-width:960px)_and_(max-height:520px)_and_(orientation:landscape)]:text-[10px] ${
                  isActive ? "font-bold" : "font-medium"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
