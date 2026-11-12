import type { ReactNode } from "react";
import Link from "next/link";
import type { GuestProfile, WeddingMetadata } from "@/types";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

export interface GuestInvitationShellProps {
  guest: GuestProfile;
  wedding: WeddingMetadata;
  onResealEnvelope: () => void;
  children: ReactNode;
}

const NAV_LINKS = [
  { href: "#overview", label: "Invitation" },
  { href: "#moments", label: "Moments" },
  { href: "#events", label: "Schedule" },
  { href: "#weather", label: "Weather" },
];

/**
 * Dynamic guest wrapper layout providing sticky navigation, personalized
 * household status indicator, envelope replay action, and royal footer.
 */
export function GuestInvitationShell({
  guest,
  wedding,
  onResealEnvelope,
  children,
}: GuestInvitationShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Luxury Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-gold/35 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-crimson font-serif text-sm font-semibold text-gold-light shadow-xs">
              {wedding.coupleNames.monogram}
            </span>
            <div className="min-w-0">
              <p className="truncate font-serif text-base font-semibold text-ink">
                {guest.displayName}
              </p>
              <p className="truncate text-[11px] text-ink-muted">
                {wedding.coupleNames.first} &amp; {wedding.coupleNames.second} ·{" "}
                {wedding.dateRangeLabel}
              </p>
            </div>
          </div>

          <nav
            aria-label="Invitation sections"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ink-muted transition hover:bg-parchment hover:text-crimson"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onResealEnvelope}
              className="rounded-full border border-gold/55 bg-parchment/70 px-3 py-1.5 text-[11px] font-semibold text-ink transition hover:bg-gold/20 cursor-pointer"
            >
              Re-seal Envelope
            </button>
          </div>
        </div>

        {/* Mobile Sticky Section Strip */}
        <nav
          aria-label="Mobile invitation sections"
          className="flex items-center justify-around border-t border-gold/20 bg-ivory/95 px-2 py-1.5 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1 text-[11px] font-semibold text-ink-muted transition hover:text-crimson"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-12 px-4 py-8 sm:px-6 sm:py-12 animate-fade-up">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gold/35 bg-parchment/60 px-4 py-8 text-center">
        <div className="mx-auto max-w-3xl space-y-3">
          <p className="font-script text-3xl text-crimson">
            {wedding.coupleNames.first} &amp; {wedding.coupleNames.second}
          </p>
          <p className="text-xs tracking-[0.2em] text-ink-muted uppercase">
            {wedding.city}, {wedding.state} · {wedding.hashtag}
          </p>
          <OrnamentalDivider className="py-1" />
          <p className="text-xs text-ink-muted">
            Viewing personalized invitation for{" "}
            <span className="font-semibold text-ink">{guest.displayName}</span>.{" "}
            <Link
              href="/"
              className="font-medium text-crimson underline decoration-gold/60 underline-offset-4 hover:text-crimson-deep"
            >
              Enter Another Guest Code
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
