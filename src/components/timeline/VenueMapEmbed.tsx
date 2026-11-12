import type { EventVenue } from "@/types";

export interface VenueMapEmbedProps {
  venue: EventVenue;
  eventTitle?: string;
}

/**
 * Venue information and arrival logistics component.
 * Displays venue name, address, and host arrival notes cleanly.
 */
export function VenueMapEmbed({ venue }: VenueMapEmbedProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-gold/35 bg-parchment/55 p-4">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.2em] text-crimson uppercase">
          Venue &amp; Arrival
        </p>
        <h4 className="mt-1 font-serif text-lg font-semibold text-ink">
          {venue.name}
        </h4>
        <p className="text-xs font-medium text-ink/80">{venue.area}</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          {venue.address}
        </p>
      </div>

      <p className="mt-3 rounded-lg bg-ivory/80 px-3 py-2 text-xs text-ink-muted">
        <span className="font-semibold text-ink">Logistics: </span>
        {venue.parkingOrShuttleNote}
      </p>
    </div>
  );
}
