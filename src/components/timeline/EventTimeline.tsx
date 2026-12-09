"use client";

import { useState } from "react";
import type { EventDayGroup } from "@/types";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import {
  DoodleDhol,
  DoodleMarigoldHearts,
} from "@/components/ui/WeddingDoodles";
import { EventCard } from "./EventCard";

export interface EventTimelineProps {
  eventsByDate: EventDayGroup[];
  guestDisplayName: string;
}

const AT_A_GLANCE_EVENTS = [
  {
    name: "Mehndi Ceremony",
    time: "11:00 AM",
    dateBadge: "9 Feb · 01 / 08",
    targetId: "mehndi",
  },
  {
    name: "Shagun Ceremony",
    time: "8:00 PM",
    dateBadge: "9 Feb · 02 / 08",
    targetId: "shagun",
  },
  {
    name: "Ring Ceremony",
    time: "9:00 PM",
    dateBadge: "9 Feb · 03 / 08",
    targetId: "ring-ceremony",
  },
  {
    name: "Dance & Dine",
    time: "9:30 PM onwards",
    dateBadge: "9 Feb · 04 / 08",
    targetId: "dance-and-dine",
  },
  {
    name: "Haldi Ceremony",
    time: "11:00 AM",
    dateBadge: "10 Feb · 05 / 08",
    targetId: "haldi",
  },
  {
    name: "DJ Night & Jaago",
    time: "8:00 PM onwards",
    dateBadge: "10 Feb · 06 / 08",
    targetId: "dj-night-jaago",
  },
  {
    name: "Sehrabandi",
    time: "6:00 PM",
    dateBadge: "11 Feb · 07 / 08",
    targetId: "sehrabandi",
  },
  {
    name: "Departure of Baraat",
    time: "8:00 PM for Ramada, Kapurthala",
    dateBadge: "11 Feb · 08 / 08",
    targetId: "baraat",
  },
];

/**
 * Schedule of ceremonies component supporting day filters, at-a-glance overview,
 * and individual ceremony cards.
 */
export function EventTimeline({
  eventsByDate,
  guestDisplayName,
}: EventTimelineProps) {
  const [selectedDateIso, setSelectedDateIso] = useState<string>("all");

  const visibleGroups =
    selectedDateIso === "all"
      ? eventsByDate
      : eventsByDate.filter((group) => group.dateIso === selectedDateIso);

  const totalFunctions = eventsByDate.reduce(
    (sum, group) => sum + group.events.length,
    0,
  );

  return (
    <section id="schedule" className="scroll-mt-24 space-y-8">
      {/* Compatibility alias for existing #events links */}
      <span id="events" className="sr-only" aria-hidden="true" />

      {/* Section Header */}
      <div className="text-center">
        <div className="mb-1 flex items-center justify-center gap-3 text-crimson/75">
          <DoodleMarigoldHearts className="h-8 w-8" />
          <p className="text-[11px] font-semibold tracking-[0.26em] text-crimson uppercase">
            ✦ Jashn-e-Shaadi ✦
          </p>
          <DoodleDhol className="h-8 w-8" />
        </div>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Rasmon Ka Schedule
        </h2>
        <p className="mx-auto mt-2 max-w-xl font-serif text-sm italic text-ink-muted sm:text-base">
          Har rasm ka apna rang hai, apna sangeet hai — aur apna ek pyaara
          aashirwad.
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          {guestDisplayName} ke liye khaas nimantran ({totalFunctions}{" "}
          {totalFunctions === 1 ? "rasm" : "rasmein"}).
        </p>
        <OrnamentalDivider className="mt-4" />
      </div>

      {/* At a glance — Quick Summary */}
      <div className="rounded-2xl border border-gold/45 bg-parchment/60 p-5 shadow-xs sm:p-7">
        <div className="text-center">
          <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
            Ek Nazar Mein — Mehndi se Baraat tak
          </h3>
          <p className="mt-1 font-serif text-xs italic text-crimson sm:text-sm">
            9 Feb · Mehndi subah 11 baje → 11 Feb · Baraat raat 8 baje
          </p>
        </div>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {AT_A_GLANCE_EVENTS.map((item) => (
            <a
              key={item.name}
              href={`#${item.targetId}`}
              className="flex flex-col rounded-xl border border-gold/30 bg-ivory/85 p-3 text-left transition hover:border-crimson/50 hover:bg-ivory hover:shadow-xs"
            >
              <span className="text-[10px] font-semibold tracking-wider text-crimson uppercase">
                {item.dateBadge}
              </span>
              <span className="mt-0.5 font-serif text-xs font-semibold text-ink">
                {item.name}
              </span>
              <span className="mt-0.5 text-[11px] text-ink-muted">
                {item.time}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Day Filter Tabs */}
      {eventsByDate.length > 1 && (
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter wedding schedule by date"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDateIso === "all"}
            onClick={() => setSelectedDateIso("all")}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              selectedDateIso === "all"
                ? "border-crimson bg-crimson text-ivory shadow-sm"
                : "border-gold/45 bg-ivory text-ink hover:bg-parchment"
            }`}
          >
            Sabhi Din
          </button>

          {eventsByDate.map((group) => {
            const active = selectedDateIso === group.dateIso;
            return (
              <button
                key={group.dateIso}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDateIso(group.dateIso)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "border-crimson bg-crimson text-ivory shadow-sm"
                    : "border-gold/45 bg-ivory text-ink hover:bg-parchment"
                }`}
              >
                {group.shortDateLabel}
              </button>
            );
          })}
        </div>
      )}

      {/* Chronological Timeline Groups */}
      <div className="space-y-10">
        {visibleGroups.map((group) => (
          <div key={group.dateIso} className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gold/35 pb-2.5">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-crimson uppercase">
                  {group.dateLabel}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {group.dayTitle}
                </h3>
              </div>
              <span className="text-xs font-medium text-ink-muted">
                {group.events.length}{" "}
                {group.events.length === 1 ? "Ceremony" : "Ceremonies"}
              </span>
            </div>

            <div className="space-y-6">
              {group.events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
