import type { WeddingEvent } from "@/types";
import { resolveEventTheme } from "./eventThemeRegistry";
import { VenueMapEmbed } from "./VenueMapEmbed";
import { AddToCalendarButton } from "@/components/ui/AddToCalendarButton";

export interface EventCardProps {
  event: WeddingEvent;
}

export function EventCard({ event }: EventCardProps) {
  const theme = resolveEventTheme(event.themeKey);

  return (
    <article
      id={event.id}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border ${theme.accentBorderClass} bg-ivory shadow-[0_14px_38px_rgba(38,24,26,0.06)] transition-shadow hover:shadow-[0_18px_44px_rgba(74,12,24,0.1)]`}
    >
      {/* Colored Editorial Header */}
      <div
        className={`border-b border-gold/25 bg-gradient-to-r ${theme.headerGradientClass} px-5 py-5 sm:px-7`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {event.orderLabel && (
              <span className="font-serif text-xs font-semibold tracking-wider text-crimson">
                {event.orderLabel}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase ${theme.badgeClass}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${theme.dotColorClass}`}
                aria-hidden="true"
              />
              Day {event.dayNumber} · {theme.categoryLabel}
            </span>
          </div>

          <span className="text-xs font-semibold tracking-wide text-ink">
            {event.timeRangeLabel}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {event.title}
        </h3>
        {event.tagline && (
          <p className="mt-1 font-serif text-sm font-medium italic text-crimson/90">
            {event.tagline}
          </p>
        )}
        <p className="mt-1 text-xs text-ink-muted">{event.dateLabel}</p>
      </div>

      {/* Card Body */}
      <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
        {event.quote && (
          <blockquote className="rounded-xl border-l-2 border-gold/70 bg-parchment/40 px-4 py-2.5 font-serif text-sm italic text-ink/85 sm:text-base">
            {event.quote}
          </blockquote>
        )}

        <p className="text-sm leading-relaxed text-ink-muted">
          {event.description}
        </p>

        {/* Ritual / Flow Highlights */}
        {event.rituals.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-crimson uppercase">
              Rasm Ka Flow
            </p>
            <ol className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {event.rituals.map((ritual) => (
                <li
                  key={`${event.id}-${ritual.time}`}
                  className="rounded-xl border border-gold/25 bg-parchment/40 p-3"
                >
                  <p className="text-[11px] font-semibold text-crimson">
                    {ritual.time}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-ink">
                    {ritual.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                    {ritual.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Venue Integration */}
        <VenueMapEmbed venue={event.venue} eventTitle={event.title} />

        {/* Save the Date & Add to Calendar for this Function */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/30 bg-parchment/45 px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-crimson uppercase">
              Save the Date
            </p>
            <p className="mt-0.5 text-xs font-medium text-ink">
              {event.dateLabel} · {event.timeRangeLabel}
            </p>
          </div>
          <AddToCalendarButton
            variant="crimson"
            label="Add to Calendar"
            filenameSlug={`rachit-freya-${event.slug}`}
            event={{
              title: `${event.title} · Rachit & Freya`,
              description: `${event.tagline ? `${event.tagline} — ` : ""}${event.description}`,
              location: `${event.venue.name}, ${event.venue.address}`,
              startIso: event.startTimeIso,
              endIso: event.endTimeIso,
              durationHours: 3,
            }}
          />
        </div>
      </div>
    </article>
  );
}
