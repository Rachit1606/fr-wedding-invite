"use client";

import { useState, useRef, useEffect } from "react";
import { GanpatiEmblem } from "@/components/ui/GanpatiEmblem";
import { RoseDecor } from "@/components/ui/RoseDecor";
import { AddToCalendarButton } from "@/components/ui/AddToCalendarButton";
import { useCountdown } from "@/hooks/useCountdown";
import { padTwoDigits } from "@/lib/utils/date";

export interface SaveTheDateScrollProps {
  coupleTitle: string;
  weddingDateLabel?: string;
  muhuratLabel?: string;
  targetIso?: string;
  venueLabel?: string;
  dateRangeStrip?: string;
}

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
  isPetal: boolean;
}

const CELEBRATION_COLORS = [
  "#B91C3B",
  "#E89818",
  "#D4A745",
  "#F472B6",
  "#FDE047",
];

/**
 * PAGE 3: Interactive Golden Save the Date Scroll with Hanging Tassel.
 * Supports both tapping and dragging/pulling the hanging tassel down on mobile
 * (iPhone/Android) and desktop to unroll the scroll, shower petals & confetti,
 * reveal the Wedding Date, Muhurat time, live countdown, and Add to Calendar button.
 */
export function SaveTheDateScroll({
  coupleTitle,
  weddingDateLabel = "Thursday, 11 February 2027",
  muhuratLabel = "Muhurat & Baraat: 8:00 PM IST",
  targetIso = "2027-02-11T20:00:00+05:30",
  venueLabel = "Ramada by Wyndham, Kapurthala, Punjab",
  dateRangeStrip = "09 · 10 · 11 Feb 2027",
}: SaveTheDateScrollProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const dragStartY = useRef<number | null>(null);
  const didDrag = useRef(false);

  const { countdown, hasMounted } = useCountdown(targetIso);

  const triggerOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setPullOffset(0);

    const pieces: ConfettiPiece[] = Array.from({ length: 28 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.round((i / 28) * 94 + Math.random() * 4),
      delay: Math.random() * 0.45,
      duration: 2.0 + Math.random() * 1.4,
      color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
      size: 8 + Math.floor(Math.random() * 8),
      isPetal: i % 2 === 0,
    }));
    setConfetti(pieces);
  };

  useEffect(() => {
    if (confetti.length === 0) return;
    const timer = window.setTimeout(() => setConfetti([]), 3600);
    return () => window.clearTimeout(timer);
  }, [confetti]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isOpen) return;
    dragStartY.current = e.clientY;
    didDrag.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartY.current === null || isOpen) return;
    const delta = Math.max(0, Math.min(72, e.clientY - dragStartY.current));
    if (delta > 6) {
      didDrag.current = true;
    }
    setPullOffset(delta);
    if (delta >= 42) {
      dragStartY.current = null;
      triggerOpen();
    }
  };

  const handlePointerUp = () => {
    if (dragStartY.current === null) return;
    dragStartY.current = null;
    if (!didDrag.current || pullOffset >= 24) {
      triggerOpen();
    } else {
      setPullOffset(0);
    }
  };

  const units = [
    { label: "Days", value: hasMounted ? padTwoDigits(countdown.days) : "--" },
    { label: "Hours", value: hasMounted ? padTwoDigits(countdown.hours) : "--" },
    {
      label: "Minutes",
      value: hasMounted ? padTwoDigits(countdown.minutes) : "--",
    },
    {
      label: "Seconds",
      value: hasMounted ? padTwoDigits(countdown.seconds) : "--",
    },
  ];

  return (
    <section
      id="save-the-date"
      className="relative mx-auto w-full max-w-2xl py-2"
    >
      {/* Falling Petals & Confetti on Scroll Open */}
      {confetti.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {confetti.map((piece) => (
            <span
              key={piece.id}
              className="absolute -top-4 block"
              style={{
                left: `${piece.left}%`,
                width: `${piece.size}px`,
                height: `${piece.isPetal ? Math.round(piece.size * 1.4) : piece.size}px`,
                backgroundColor: piece.color,
                borderRadius: piece.isPetal
                  ? "60% 40% 70% 30% / 50% 60% 40% 50%"
                  : "2px",
                animation: `book-petal-fall ${piece.duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${piece.delay}s forwards`,
              }}
            />
          ))}
        </div>
      )}

      {/* Top Golden Scroll Rod */}
      <div className="relative z-10 flex items-center justify-center">
        <div className="h-5 w-4 rounded-l-full border border-[#8E6A1B] bg-gradient-to-b from-[#FFF3C4] via-[#D4A745] to-[#8E6A1B] shadow-md" />
        <div className="h-6 flex-1 rounded-full border-y border-[#9A7020] bg-gradient-to-b from-[#FFF5CC] via-[#D4A745] to-[#9A7020] shadow-md" />
        <div className="h-5 w-4 rounded-r-full border border-[#8E6A1B] bg-gradient-to-b from-[#FFF3C4] via-[#D4A745] to-[#8E6A1B] shadow-md" />
      </div>

      {/* Golden Parchment Scroll Body */}
      <div
        className="relative mx-2 overflow-hidden border-x-2 border-[#C89D3C] bg-gradient-to-b from-[#FFF9E8] via-[#FAF0D4] to-[#F3E1B6] px-4 text-center shadow-[0_20px_50px_rgba(90,50,10,0.18)] transition-all duration-700 ease-out sm:mx-4 sm:px-8"
        style={{
          maxHeight: isOpen ? "900px" : `${165 + pullOffset}px`,
          paddingTop: isOpen ? "2rem" : "1.25rem",
          paddingBottom: isOpen ? "2rem" : "1.25rem",
        }}
      >
        {/* Inner Golden Ornamental Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-xl border border-[#C89D3C]/65"
        />

        {/* Rose Decorations */}
        <RoseDecor
          size={48}
          tone="crimson"
          className="pointer-events-none absolute top-2 left-2 opacity-90 sm:size-14"
        />
        <RoseDecor
          size={48}
          tone="crimson"
          className="pointer-events-none absolute top-2 right-2 rotate-45 opacity-90 sm:size-14"
        />

        {!isOpen ? (
          /* Closed Scroll Preview */
          <div className="relative z-10 flex flex-col items-center py-2">
            <p className="text-[10px] font-semibold tracking-[0.28em] text-crimson uppercase">
              Save The Date
            </p>
            <h3 className="mt-1 font-script text-3xl text-crimson sm:text-4xl">
              {coupleTitle}
            </h3>
            <p className="mt-1 font-serif text-xs italic text-ink-muted sm:text-sm">
              Neeche lage sunehre tassel ko kheenchein ya tap karein
            </p>
          </div>
        ) : (
          /* Unrolled Full Save the Date Scroll */
          <div className="relative z-10 flex flex-col items-center animate-fade-up">
            <GanpatiEmblem tone="crimson" size="sm" />

            <p className="mt-2 text-[10px] font-semibold tracking-[0.28em] text-crimson uppercase sm:text-xs">
              Save The Date · Shubh Muhurat
            </p>

            <h3 className="mt-1 font-script text-4xl text-crimson sm:text-5xl">
              {coupleTitle}
            </h3>

            {/* Wedding Date & Muhurat Highlight Box */}
            <div className="mt-4 w-full max-w-md rounded-2xl border border-[#C89D3C]/70 bg-ivory/90 px-4 py-4 shadow-inner">
              <p className="font-serif text-lg font-semibold text-ink sm:text-xl">
                {weddingDateLabel}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-crimson uppercase sm:text-sm">
                {muhuratLabel}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{venueLabel}</p>
            </div>

            {/* Live Countdown: Days · Hours · Minutes · Seconds */}
            {hasMounted && countdown.isComplete ? (
              <p className="mt-4 font-serif text-xl font-semibold text-crimson">
                Jashn Shuru Ho Chuka Hai!
              </p>
            ) : (
              <div
                className="mt-4 grid w-full max-w-md grid-cols-4 gap-2 sm:gap-3"
                aria-live="off"
              >
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center rounded-xl border border-[#C89D3C]/55 bg-crimson px-2 py-2.5 text-ivory shadow-sm"
                  >
                    <span className="font-serif text-xl font-semibold tabular-nums text-gold-light sm:text-3xl">
                      {unit.value}
                    </span>
                    <span className="mt-0.5 text-[9px] font-medium tracking-[0.16em] text-ivory/80 uppercase sm:text-[10px]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Working Add to Calendar Button */}
            <div className="mt-5">
              <AddToCalendarButton
                variant="crimson"
                label="Calendar Mein Save Karein"
                filenameSlug="rachit-freya-wedding"
                event={{
                  title: `${coupleTitle} Wedding Celebration`,
                  description: `${muhuratLabel} — Celebrating the wedding of ${coupleTitle} in ${venueLabel}.`,
                  location: venueLabel,
                  startIso: targetIso,
                  durationHours: 3,
                }}
              />
            </div>

            {/* Bottom Corner Roses */}
            <div className="mt-4 flex items-center justify-center gap-3 text-crimson/70">
              <RoseDecor size={36} tone="blush" />
              <span className="font-serif text-xs italic text-ink-muted">
                {dateRangeStrip}
              </span>
              <RoseDecor size={36} tone="blush" className="rotate-45" />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Golden Scroll Rod */}
      <div
        className="relative z-10 flex items-center justify-center transition-transform duration-200"
        style={{
          transform: !isOpen ? `translateY(${pullOffset}px)` : "translateY(0)",
        }}
      >
        <div className="h-5 w-4 rounded-l-full border border-[#8E6A1B] bg-gradient-to-b from-[#FFF3C4] via-[#D4A745] to-[#8E6A1B] shadow-md" />
        <div className="h-6 flex-1 rounded-full border-y border-[#9A7020] bg-gradient-to-b from-[#FFF5CC] via-[#D4A745] to-[#9A7020] shadow-md" />
        <div className="h-5 w-4 rounded-r-full border border-[#8E6A1B] bg-gradient-to-b from-[#FFF3C4] via-[#D4A745] to-[#8E6A1B] shadow-md" />
      </div>

      {/* Hanging Tassel + Animated Pull Finger Hint (when closed) */}
      {!isOpen && (
        <div
          className="relative z-20 flex flex-col items-center"
          style={{
            transform: `translateY(${pullOffset}px)`,
          }}
        >
          {/* Tassel Cord & Pull Handle */}
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClick={triggerOpen}
            aria-label="Pull or tap the golden tassel to open Save the Date scroll"
            className="group flex touch-none cursor-grab flex-col items-center focus-visible:outline-none active:cursor-grabbing"
          >
            {/* Golden Cord */}
            <div className="h-7 w-1 bg-gradient-to-b from-[#8E6A1B] to-[#D4A745]" />
            {/* Tassel Bead */}
            <div className="h-4 w-4 rounded-full border border-[#8E6A1B] bg-gradient-to-br from-[#FFF3C4] to-[#C89D3C] shadow-sm" />
            {/* Crimson & Gold Tassel Skirt */}
            <div className="relative flex h-11 w-7 items-end justify-center overflow-hidden rounded-b-xl bg-gradient-to-b from-crimson via-[#8B1429] to-[#4A0917] shadow-md transition-transform group-hover:scale-105">
              <div className="h-full w-px bg-gold/60 mx-0.5" />
              <div className="h-full w-px bg-gold/60 mx-0.5" />
              <div className="h-full w-px bg-gold/60 mx-0.5" />
            </div>

            {/* Animated Finger Hint */}
            <div className="mt-2 flex items-center gap-1.5 rounded-full border border-gold/55 bg-ivory/95 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-crimson shadow-sm">
              <span
                aria-hidden="true"
                className="animate-finger-pull inline-block text-sm"
              >
                👆
              </span>
              <span>Tassel Kheenchein ya Tap Karein</span>
            </div>
          </button>
        </div>
      )}
    </section>
  );
}
