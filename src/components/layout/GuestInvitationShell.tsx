import type { ReactNode } from "react";
import Link from "next/link";
import type { GuestProfile, WeddingMetadata } from "@/types";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { CartoonCouple } from "@/components/characters/CartoonCouple";

export interface GuestInvitationShellProps {
  guest: GuestProfile;
  wedding: WeddingMetadata;
  onResealEnvelope: () => void;
  children: ReactNode;
}

const NAV_LINKS = [
  { href: "#overview", label: "Invitation" },
  { href: "#family", label: "Family" },
  { href: "#schedule", label: "Schedule" },
  { href: "#moments", label: "Moments" },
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
    <div className="flex min-h-screen flex-col">
      {/* Sticky Luxury Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-gold/35 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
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

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onResealEnvelope}
              className="cursor-pointer rounded-full border border-gold/55 bg-parchment/70 px-3 py-1.5 text-[11px] font-semibold text-ink transition hover:bg-gold/20"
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

      {/* Footer / Closing */}
      <footer className="border-t border-gold/35 bg-parchment/60 px-4 py-12 text-center">
        <div className="mx-auto max-w-3xl space-y-4">
          <p className="font-script text-4xl text-crimson sm:text-5xl">
            {wedding.coupleNames.first} &amp; {wedding.coupleNames.second}
          </p>

          <h3 className="font-serif text-2xl font-semibold tracking-wide text-ink sm:text-3xl">
            {wedding.closingDetails?.heading ?? "With Love"}
          </h3>

          <p className="mx-auto max-w-lg font-serif text-base italic leading-relaxed text-ink/85 sm:text-lg">
            {wedding.closingDetails?.message ??
              "“Your presence is the most precious gift. Please join us to bless the couple.”"}
          </p>

          {/* Ornament */}
          <div
            className="flex items-center justify-center gap-3 text-gold"
            aria-hidden="true"
          >
            <span className="text-sm">✦</span>
            <span className="text-lg">❦</span>
            <span className="text-sm">✦</span>
          </div>

          <p className="font-serif text-sm font-semibold tracking-[0.18em] text-crimson uppercase sm:text-base">
            {wedding.closingDetails?.signOff ??
              "The Khanna Family · Kapurthala · February 2027"}
          </p>

          {/* Events Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 pt-2 text-xs font-medium text-ink-muted">
            {(
              wedding.closingDetails?.eventsStrip ?? [
                "Mehndi",
                "Shagun",
                "Ring Ceremony",
                "Dance & Dine",
                "Haldi",
                "DJ Night & Jaago",
                "Sehrabandi",
                "Baraat",
              ]
            ).map((eventTitle, idx, arr) => (
              <span key={eventTitle} className="inline-flex items-center">
                <span>{eventTitle}</span>
                {idx < arr.length - 1 && (
                  <span className="mx-2 text-gold/60" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <OrnamentalDivider className="py-2" />

          {/* Cartoon couple waving goodbye at the footer */}
          <div
            className="flex items-end justify-center gap-6 pt-2"
            aria-hidden="true"
          >
            <CartoonCouple character="rachit" pose="namaste" size="xs" animated />
            <div className="pb-4 text-center">
              <p className="font-script text-base text-crimson">
                See you in Kapurthala! 🎉
              </p>
            </div>
            <CartoonCouple character="freya" pose="wave" size="xs" animated />
          </div>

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
