"use client";

import { useState, useEffect } from "react";
import { WaxSealEmblem } from "./WaxSealEmblem";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { GanpatiEmblem } from "@/components/ui/GanpatiEmblem";

export interface WaxSealEnvelopeProps {
  guestDisplayName: string;
  salutation: string;
  relationTag: string;
  eventCount: number;
  eventTitlesSummary: string;
  coupleMonogram: string;
  coupleDisplay: string;
  dateRangeLabel: string;
  city: string;
  onBeforeUnlock?: (withMusic: boolean) => void;
  onUnlock: () => void;
}

interface WaxSparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

type EnvelopePhase = "sealed" | "cracking" | "opening" | "revealed";

/**
 * Realistic 3D Wax-Seal Envelope Experience.
 * Features:
 * - Dimensional wax seal with cracking animation and flying wax sparkle particles
 * - 3D envelope flap fold with crimson velvet interior lining revealed on open
 * - Smooth physical card rise gliding upwards from inside the envelope pocket
 * - Personalized couple name ordering ("Rachit & Freya" for groom/default, "Freya & Rachit" for bride)
 */
export function WaxSealEnvelope({
  guestDisplayName,
  salutation,
  relationTag,
  eventCount,
  eventTitlesSummary,
  coupleMonogram,
  coupleDisplay,
  dateRangeLabel,
  city,
  onBeforeUnlock,
  onUnlock,
}: WaxSealEnvelopeProps) {
  const [phase, setPhase] = useState<EnvelopePhase>("sealed");
  const [sparks, setSparks] = useState<WaxSparkle[]>([]);

  const handleOpen = (withMusic = true) => {
    if (phase !== "sealed") {
      return;
    }

    onBeforeUnlock?.(withMusic);

    // Spawn realistic wax fracture spark particles radiating outwards
    const newSparks: WaxSparkle[] = Array.from({ length: 14 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 160,
      y: (Math.random() - 0.5) * 160,
      size: 4 + Math.random() * 6,
      color: i % 2 === 0 ? "#D4AF37" : "#8A1728",
    }));
    setSparks(newSparks);

    // Step 1: Wax seal crack
    setPhase("cracking");

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      window.setTimeout(onUnlock, 200);
      return;
    }

    // Step 2: Flap opens in 3D
    const timerFlap = window.setTimeout(() => {
      setPhase("opening");
    }, 320);

    // Step 3: Card is fully revealed
    const timerReveal = window.setTimeout(() => {
      setPhase("revealed");
    }, 1800);

    // Step 4: Seamless unlock to the full portal
    const timerUnlock = window.setTimeout(() => {
      onUnlock();
    }, 2600);

    return () => {
      clearTimeout(timerFlap);
      clearTimeout(timerReveal);
      clearTimeout(timerUnlock);
    };
  };

  useEffect(() => {
    if (sparks.length > 0) {
      const timer = window.setTimeout(() => setSparks([]), 1200);
      return () => clearTimeout(timer);
    }
  }, [sparks]);

  const isCracking = phase === "cracking";
  const isOpen = phase === "opening" || phase === "revealed";

  return (
    <main className="bg-silk-backdrop envelope-safe-center relative flex min-h-screen flex-col items-center overflow-hidden px-4 py-6 text-ivory sm:py-8">
      {/* Subtle rotating sacred mandala halo */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="animate-mandala-slow pointer-events-none absolute h-[580px] w-[580px] text-gold/10 sm:h-[760px] sm:w-[760px]"
      >
        <circle
          cx="200"
          cy="200"
          r="192"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="6 6"
        />
        <circle
          cx="200"
          cy="200"
          r="158"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle
          cx="200"
          cy="200"
          r="120"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="3 6"
        />
      </svg>

      {/* Ambient radial gold glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Opening Crest & Couple Names */}
      <div className="relative z-10 mb-4 text-center animate-fade-up">
        <GanpatiEmblem tone="gold" size="sm" className="mb-1.5 sm:mb-2.5" />
        <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-gold-light/90 uppercase sm:text-[11px] sm:tracking-[0.24em]">
          Jai Bawa Lal Dayal Ji
        </p>
        <p className="text-[10px] font-medium tracking-[0.22em] text-gold-light/90 uppercase sm:text-[11px] sm:tracking-[0.3em]">
          Shubh Vivah · {city}
        </p>
        <h1 className="mt-1.5 max-w-full break-words font-script text-3xl leading-tight text-ivory drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)] sm:text-6xl">
          {coupleDisplay}
        </h1>
        <p className="mt-2 font-serif text-[10px] leading-relaxed font-medium tracking-[0.16em] text-gold-light/85 uppercase sm:text-sm sm:tracking-[0.26em]">
          {dateRangeLabel}
        </p>
      </div>

      {/* Interactive 3D Envelope Stage */}
      <div className="envelope-perspective relative z-10 w-full max-w-[450px] pt-12 sm:pt-16">
        <div
          className={`relative mx-auto aspect-[6/5] w-full rounded-2xl border-2 border-gold/50 bg-[#E2D2B5] shadow-[0_36px_85px_rgba(8,1,3,0.85)] transition-transform duration-700 sm:aspect-[4/3] ${
            isOpen ? "translate-y-12 sm:translate-y-14" : ""
          }`}
        >
          {/* Inner Envelope Crimson Velvet Lining */}
          <div
            className="absolute inset-x-3 top-2.5 bottom-1/2 rounded-t-xl border-t border-gold/30 bg-gradient-to-b from-[#6B1425] via-[#4D0B1A] to-[#30050E] shadow-inner"
            aria-hidden="true"
          />

          {/* RISING INNER INVITATION CARD (Glides UP out of the pocket) */}
          <div
            data-open={isOpen}
            className="envelope-card absolute inset-x-4 top-4 bottom-4 z-10 flex flex-col items-center justify-between gap-1 rounded-xl border border-gold/65 bg-[#FAF4E8] px-3 py-2 text-center text-ink shadow-lg overflow-hidden cursor-pointer sm:px-5 sm:py-4"
            onClick={() => isOpen && onUnlock()}
            role="region"
            aria-label="Rising invitation card preview"
          >
            {/* Hanging Lantern accents on card */}
            <div className="pointer-events-none absolute top-0 left-3 h-12 w-6 animate-lantern-1" aria-hidden="true">
              <svg viewBox="0 0 24 48" className="h-full w-full text-gold">
                <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                <path d="M 6 24 Q 12 18 18 24 Z" fill="currentColor" />
                <rect x="7" y="24" width="10" height="14" rx="2" fill="#2A141A" stroke="currentColor" strokeWidth="1" />
                <circle cx="12" cy="31" r="3" fill="#FFDC66" className="animate-candle-glow" />
                <path d="M 8 38 L 12 44 L 16 38 Z" fill="currentColor" />
              </svg>
            </div>
            <div className="pointer-events-none absolute top-0 right-3 h-12 w-6 animate-lantern-4" aria-hidden="true">
              <svg viewBox="0 0 24 48" className="h-full w-full text-gold">
                <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                <path d="M 6 24 Q 12 18 18 24 Z" fill="currentColor" />
                <rect x="7" y="24" width="10" height="14" rx="2" fill="#2A141A" stroke="currentColor" strokeWidth="1" />
                <circle cx="12" cy="31" r="3" fill="#FFDC66" className="animate-candle-glow" />
                <path d="M 8 38 L 12 44 L 16 38 Z" fill="currentColor" />
              </svg>
            </div>

            <div className="w-full shrink-0">
              <span className="whitespace-nowrap font-serif text-[9px] font-semibold tracking-[0.12em] text-crimson/90 uppercase sm:text-[10px] sm:tracking-[0.24em]">
                || Shree Ganeshaya Namah ||
              </span>
              <p className="mt-1 break-words font-script text-xl leading-tight text-crimson sm:text-2xl">
                {coupleDisplay}
              </p>
              <OrnamentalDivider tone="gold" className="my-1 sm:my-1.5" />
              <p className="text-[9px] font-semibold tracking-[0.16em] text-crimson uppercase sm:text-[10px] sm:tracking-[0.24em]">
                {salutation}
              </p>
              <p className="line-clamp-2 break-words font-serif text-base leading-tight font-semibold text-ink sm:text-xl sm:leading-normal">
                {guestDisplayName}
              </p>
              <p className="break-words text-[10px] leading-tight text-ink-muted sm:text-xs">
                {relationTag}
              </p>
            </div>

            <div className="w-full shrink-0 rounded-lg border border-gold/40 bg-parchment/80 px-2 py-1.5 sm:px-3 sm:py-2">
              <p className="whitespace-nowrap text-[9px] font-semibold tracking-wide text-crimson uppercase sm:text-[11px] sm:tracking-wider">
                {eventCount === 1
                  ? "1 Celebration Awaits"
                  : `${eventCount} Celebrations Curated For You`}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[10px] leading-tight text-ink-muted sm:text-xs">
                {eventTitlesSummary}
              </p>
            </div>
          </div>

          {/* Envelope Pocket: Left Triangular Fold */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 rounded-bl-2xl bg-gradient-to-r from-[#DFCEAF] to-[#EBE0CD]"
            style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
            aria-hidden="true"
          />

          {/* Envelope Pocket: Right Triangular Fold */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 rounded-br-2xl bg-gradient-to-l from-[#DFCEAF] to-[#EBE0CD]"
            style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
            aria-hidden="true"
          />

          {/* Envelope Lower Front Pocket (Main Face with Zari Seam) */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[58%] rounded-b-2xl border-t border-gold/50 bg-gradient-to-b from-[#F7EFE1] via-[#EFE2CC] to-[#E1CEA9] shadow-md"
            style={{
              clipPath: "polygon(0 0, 50% 28%, 100% 0, 100% 100%, 0 100%)",
            }}
            aria-hidden="true"
          />

          {/* Couture Front Nameplate Plaque on Closed Pocket */}
          <div
            className={`pointer-events-none absolute inset-x-5 bottom-3 z-20 rounded-xl border border-gold/45 bg-ivory/90 px-2 py-1.5 text-center shadow-xs backdrop-blur-xs transition-opacity duration-300 sm:inset-x-8 sm:bottom-4 sm:px-4 sm:py-2.5 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          >
            <p className="text-[8px] font-semibold tracking-[0.16em] text-crimson/85 uppercase sm:text-[9px] sm:tracking-[0.26em]">
              {salutation}
            </p>
            <p className="mt-0.5 line-clamp-2 break-words font-serif text-base leading-tight font-semibold text-ink sm:text-xl sm:leading-normal">
              {guestDisplayName}
            </p>
          </div>

          {/* Subtle Golden Zari Bottom Trim */}
          <div
            className="pointer-events-none absolute inset-x-2 bottom-2 z-20 h-[52%] rounded-b-xl border-x border-b border-gold/35"
            aria-hidden="true"
          />

          {/* REALISTIC 3D TOP FLAP WITH VELVET UNDERSIDE */}
          <div
            data-open={isOpen}
            className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[56%] rounded-t-2xl shadow-[0_12px_28px_rgba(28,4,8,0.3)] transition-all ${
              isOpen ? "z-5" : "z-30"
            }`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
            aria-hidden="true"
          >
            {/* Front Paper Face (visible when sealed) */}
            <div
              className={`h-full w-full bg-gradient-to-b from-[#FBF5E8] via-[#F2E5CE] to-[#DFCA9F] ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            {/* Back Velvet Lining (visible when folded open) */}
            <div
              className={`absolute inset-0 bg-gradient-to-b from-[#480915] via-[#650E20] to-[#80142A] ${
                isOpen ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* WAX SEAL TRIGGER BUTTON */}
          <div
            className={`absolute inset-x-0 top-[14%] z-40 flex flex-col items-center transition-all duration-400 sm:top-[31%] ${
              isOpen
                ? "pointer-events-none scale-75 opacity-0 -translate-y-4"
                : "opacity-100"
            }`}
          >
            <button
              type="button"
              onClick={() => handleOpen(true)}
              aria-label={`Break wax seal and open wedding invitation for ${guestDisplayName}`}
              className="group relative flex flex-col-reverse items-center rounded-full p-1 focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-crimson-deep focus-visible:outline-none cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 sm:flex-col"
            >
              <WaxSealEmblem
                monogram={coupleMonogram}
                isCracking={isCracking}
              />
              <span className="mb-1.5 mt-0 inline-flex items-center gap-2 rounded-full border border-gold/75 bg-crimson-deep/95 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-gold-light uppercase shadow-lg transition-colors group-hover:bg-crimson sm:mt-3.5 sm:mb-0 sm:px-5 sm:text-[11px] sm:tracking-[0.22em]">
                {isCracking ? "Breaking Seal..." : "Tap Wax Seal to Open"}
              </span>
            </button>
          </div>

          {/* Flying Wax Splinter Flecks (when seal breaks) */}
          {sparks.map((spark) => (
            <div
              key={spark.id}
              className="pointer-events-none absolute top-[36%] left-1/2 z-50 rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                backgroundColor: spark.color,
                boxShadow: "0 0 8px rgba(245, 175, 45, 0.8)",
                transform: `translate(${spark.x}px, ${spark.y}px)`,
                opacity: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* Action Prompt when Card is Risen */}
      {isOpen && (
        <div className="relative z-20 mt-16 text-center animate-fade-up">
          <button
            type="button"
            onClick={onUnlock}
            className="inline-flex items-center gap-2 rounded-full border-2 border-gold bg-crimson px-7 py-2.5 font-serif text-sm font-semibold tracking-wider text-ivory shadow-xl transition hover:bg-crimson-deep hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>Enter Wedding Portal</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {/* Accessibility fallback & audio options */}
      {!isOpen && (
        <div className="relative z-10 mt-9 flex flex-col items-center gap-2 text-center">
          <p className="text-xs text-ivory/80">
            With warm affection for{" "}
            <span className="font-semibold text-gold-light">
              {guestDisplayName}
            </span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleOpen(true)}
              className="text-xs font-medium text-gold-light/90 underline decoration-gold/55 underline-offset-4 transition hover:text-ivory cursor-pointer"
            >
              Open with wedding music
            </button>
            <span className="text-ivory/35" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="text-xs text-ivory/70 underline decoration-ivory/30 underline-offset-4 transition hover:text-ivory cursor-pointer"
            >
              Open quietly
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
