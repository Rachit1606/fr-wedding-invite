"use client";

import { useEffect, useState } from "react";
import { GanpatiEmblem } from "@/components/ui/GanpatiEmblem";
import { RoyalCornerFiligree } from "@/components/ui/OrnamentalDivider";
import { RoseDecor } from "@/components/ui/RoseDecor";

export interface FormalInvitationCardProps {
  groomFirstName?: string;
  brideFirstName?: string;
  groomParents?: string;
  groomGrandparents?: string;
  maternalGrandparents?: string;
  brideParents?: string;
  dateRangeLabel?: string;
  city?: string;
}

/**
 * PAGE 2: Formal Wedding Invitation Card.
 * Placed at the very start of the unlocked portal and sized to fit comfortably
 * on a single mobile screen (iPhone & Android) with an elegant typing reveal
 * for the couple's names.
 */
export function FormalInvitationCard({
  groomFirstName = "Rachit",
  brideFirstName = "Freya",
  groomParents = "Mr. Vikas Khanna & Mrs. Anita Khanna",
  groomGrandparents = "Mr. Ramesh Chander Khanna & Late Mrs. Saroj Lata",
  maternalGrandparents = "Mr. Raj Kumar Manocha & Mrs. Swarn Kanta",
  brideParents = "Mr. Jayant Vora & Mrs. Rama Vora",
  dateRangeLabel = "09 – 11 Feb 2027",
  city = "Kapurthala, Punjab",
}: FormalInvitationCardProps) {
  const [groomChars, setGroomChars] = useState(0);
  const [brideChars, setBrideChars] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const immediateTimer = window.setTimeout(() => {
        setGroomChars(groomFirstName.length);
        setBrideChars(brideFirstName.length);
      }, 0);
      return () => window.clearTimeout(immediateTimer);
    }

    let g = 0;
    let b = 0;
    let brideInterval: number | undefined;

    const groomInterval = window.setInterval(() => {
      g += 1;
      setGroomChars(g);
      if (g >= groomFirstName.length) {
        window.clearInterval(groomInterval);
        brideInterval = window.setInterval(() => {
          b += 1;
          setBrideChars(b);
          if (b >= brideFirstName.length && brideInterval !== undefined) {
            window.clearInterval(brideInterval);
          }
        }, 125);
      }
    }, 125);

    return () => {
      window.clearInterval(groomInterval);
      if (brideInterval !== undefined) {
        window.clearInterval(brideInterval);
      }
    };
  }, [groomFirstName, brideFirstName]);

  const typedGroom = groomFirstName.slice(0, groomChars);
  const typedBride = brideFirstName.slice(0, brideChars);
  const isTypingGroom = groomChars < groomFirstName.length;
  const isTypingBride =
    groomChars >= groomFirstName.length && brideChars < brideFirstName.length;

  return (
    <div className="relative mx-auto flex min-h-[calc(100svh-6.5rem)] w-full max-w-2xl flex-col justify-center overflow-hidden rounded-3xl border-2 border-gold/65 bg-gradient-to-b from-[#4E0D1E] via-[#621226] to-[#3B0815] px-5 py-6 text-center text-ivory shadow-[0_24px_60px_rgba(44,6,16,0.32)] sm:min-h-0 sm:px-10 sm:py-9">
      {/* Subtle Inner Double Gold Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-2xl border border-gold/45"
      />
      <RoyalCornerFiligree position="top-left" />
      <RoyalCornerFiligree position="top-right" />
      <RoyalCornerFiligree position="bottom-left" />
      <RoyalCornerFiligree position="bottom-right" />

      {/* Corner 3D Roses */}
      <RoseDecor
        size={46}
        tone="blush"
        className="pointer-events-none absolute -top-2 -left-2 opacity-90 sm:size-14"
      />
      <RoseDecor
        size={46}
        tone="blush"
        className="pointer-events-none absolute -top-2 -right-2 rotate-45 opacity-90 sm:size-14"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Golden Ganesh Ji Symbol */}
        <GanpatiEmblem tone="gold" size="sm" />
        <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-gold-light/90 uppercase sm:text-[11px] sm:tracking-[0.24em]">
          Jai Bawa Lal Dayal Ji
        </p>

        <p className="mt-2.5 text-[10px] font-semibold tracking-[0.26em] text-gold-light uppercase sm:text-xs">
          With the blessings and good wishes of our beloved elders
        </p>

        <div className="mt-3 grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-gold/35 bg-black/10 px-3 py-2.5">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-gold-light uppercase">
              Dadda Ji &amp; Daddi Ji
            </p>
            <p className="mt-1 font-serif text-xs font-medium leading-relaxed text-ivory/95 sm:text-sm">
              {groomGrandparents}
            </p>
          </div>
          <div className="rounded-xl border border-gold/35 bg-black/10 px-3 py-2.5">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-gold-light uppercase">
              Nanna Ji &amp; Nanni Ji
            </p>
            <p className="mt-1 font-serif text-xs font-medium leading-relaxed text-ivory/95 sm:text-sm">
              {maternalGrandparents}
            </p>
          </div>
        </div>
        <p className="mt-2 max-w-xl font-serif text-[11px] italic leading-relaxed text-ivory/80 sm:text-xs">
          Their love, guidance, and blessings have been a cherished part of our
          journey, and we carry them with us as we begin this beautiful new
          chapter together.
        </p>

        <div className="my-2 flex items-center gap-3 sm:my-3" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
          <span className="font-script text-2xl leading-none text-gold">❧</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
        </div>

        
        <p className="mt-3 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase sm:text-xs">
          We invite you to join us in celebrating the wedding of
        </p>

        {/* Couple's Names */}
        <div className="mt-1 sm:mt-2">
          <h2 className="min-h-[2.6rem] font-script text-4xl leading-none text-[#F9E8B8] sm:min-h-[3.5rem] sm:text-6xl">
            <span>{typedGroom}</span>
            {isTypingGroom && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-7 w-0.5 animate-pulse bg-gold-light align-middle sm:h-10"
              />
            )}
          </h2>
          <p className="mt-1 font-serif text-xs text-ivory/90 sm:text-sm">
            <span className="mr-1 italic text-gold-light">Son of</span>{" "}
            <span className="font-medium">{groomParents}</span>
          </p>
          <p className="mt-0.5 text-[11px] text-ivory/75 sm:text-xs">
            Kapurthala, Punjab
          </p>
        </div>

        {/* Elegant & Symbol */}
        <div className="my-2 flex items-center gap-3 sm:my-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
          <span className="font-script text-3xl leading-none text-gold sm:text-4xl">
            &amp;
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
        </div>

        {/* Bride's Name */}
        <div>
          <h2 className="min-h-[2.6rem] font-script text-4xl leading-none text-[#F9E8B8] sm:min-h-[3.5rem] sm:text-6xl">
            <span>{typedBride}</span>
            {isTypingBride && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-7 w-0.5 animate-pulse bg-gold-light align-middle sm:h-10"
              />
            )}
          </h2>
          <p className="mt-1 font-serif text-xs text-ivory/90 sm:text-sm">
            <span className="mr-1 italic text-gold-light">Daughter of</span>{" "}
            <span className="font-medium">{brideParents}</span>
          </p>
          <p className="mt-0.5 text-[11px] text-ivory/75 sm:text-xs">
            Andheri East, Mumbai
          </p>
        </div>
        <div className="my-2 flex items-center gap-3 sm:my-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
          <span className="font-script text-2xl leading-none text-gold">❧</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
        </div>

        {/* Beautiful Wedding Invitation Message */}
        <p className="mx-auto mt-3.5 max-w-md font-serif text-xs leading-relaxed italic text-ivory/88 sm:mt-4 sm:text-sm">
          “With our warmest wishes for your presence and blessings, please join us
          to celebrate this beautiful union.”
        </p>

        <p className="mt-2.5 rounded-full border border-gold/45 bg-black/20 px-4 py-1 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase sm:text-[11px]">
          {dateRangeLabel} · {city}
        </p>
      </div>
    </div>
  );
}
