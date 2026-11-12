"use client";

import { useState } from "react";
import type { EventDayGroup } from "@/types";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { DoodleDhol, DoodleMarigoldHearts } from "@/components/ui/WeddingDoodles";
import { EventCard } from "./EventCard";

export interface EventTimelineProps {
  eventsByDate: EventDayGroup[];
  guestDisplayName: string;
}

/**
 * Renders only the dates and ceremonies authorized for the current guest.
 * Automatically scales from 1 ceremony (e.g., Engagement only) to multi-day celebrations.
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
    <section id="events" className="scroll-mt-24 space-y-6">
      <div className="text-center">
        <div className="mb-1 flex items-center justify-center gap-3 text-crimson/75">
          <DoodleMarigoldHearts className="h-8 w-8" />
          <p className="text-[11px] font-semibold tracking-[0.26em] text-crimson uppercase">
            Curated Celebrations
          </p>
          <DoodleDhol className="h-8 w-8" />
        </div>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Itinerary for {guestDisplayName}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted">
          Showing the {totalFunctions}{" "}
          {totalFunctions === 1 ? "celebration" : "celebrations"} personally
          scheduled on your invitation across {eventsByDate.length}{" "}
          {eventsByDate.length === 1 ? "day" : "days"}.
        </p>
        <OrnamentalDivider className="mt-4" />
      </div>

      {/* Day Filter Tabs (shown only when guest is invited across multiple days) */}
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
            All Invited ({totalFunctions})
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
                {group.shortDateLabel} · {group.events.length}{" "}
                {group.events.length === 1 ? "Event" : "Events"}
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
