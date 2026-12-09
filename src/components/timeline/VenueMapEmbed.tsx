import type { EventVenue } from "@/types";

export interface VenueMapEmbedProps {
  venue: EventVenue;
  eventTitle?: string;
}

/**
 * Venue information and arrival logistics component.
 * Displays venue name, address, a link to open the location in Google Maps,
 * and host arrival notes cleanly.
 */
export function VenueMapEmbed({ venue }: VenueMapEmbedProps) {
  const mapsHref =
    venue.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      venue.mapQuery || venue.address,
    )}`;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-gold/35 bg-parchment/55 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-crimson uppercase">
            Venue &amp; Pahunchne Ki Jaankari
          </p>
          <h4 className="mt-1 font-serif text-lg font-semibold text-ink">
            {venue.name}
          </h4>
          <p className="text-xs font-medium text-ink/80">{venue.area}</p>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            {venue.address}
          </p>
        </div>

        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${venue.name} in Google Maps`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/60 bg-ivory px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-crimson shadow-xs transition hover:border-crimson hover:bg-crimson hover:text-ivory"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Maps Mein Dekhein
        </a>
      </div>

      <p className="mt-3 rounded-lg bg-ivory/80 px-3 py-2 text-xs text-ink-muted">
        <span className="font-semibold text-ink">Suvidha: </span>
        {venue.parkingOrShuttleNote}
      </p>
    </div>
  );
}
