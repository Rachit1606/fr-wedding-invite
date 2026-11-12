import type { WeddingEvent } from "@/types";
import { resolveEventTheme } from "./eventThemeRegistry";
import { DressCodeBadge } from "./DressCodeBadge";
import { VenueMapEmbed } from "./VenueMapEmbed";

export interface EventCardProps {
  event: WeddingEvent;
}

export function EventCard({ event }: EventCardProps) {
  const theme = resolveEventTheme(event.themeKey);

  return (
    <article
      className={`overflow-hidden rounded-2xl border ${theme.accentBorderClass} bg-ivory shadow-[0_14px_38px_rgba(38,24,26,0.06)] transition-shadow hover:shadow-[0_18px_44px_rgba(74,12,24,0.1)]`}
    >
      {/* Colored Editorial Header */}
      <div
        className={`border-b border-gold/25 bg-gradient-to-r ${theme.headerGradientClass} px-5 py-5 sm:px-7`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase ${theme.badgeClass}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${theme.dotColorClass}`}
              aria-hidden="true"
            />
            Day {event.dayNumber} · {theme.categoryLabel}
          </span>

          <span className="text-xs font-semibold tracking-wide text-ink">
            {event.timeRangeLabel}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          {event.title}
        </h3>
        <p className={`mt-0.5 text-sm font-medium ${theme.pillTextClass}`}>
          {event.subtitle}
        </p>
        <p className="mt-1 text-xs text-ink-muted">{event.dateLabel}</p>
      </div>

      {/* Card Body */}
      <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
        <p className="text-sm leading-relaxed text-ink-muted">
          {event.description}
        </p>

        {/* Ritual / Flow Highlights */}
        {event.rituals.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-crimson uppercase">
              Ceremony Flow
            </p>
            <ol className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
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

        {/* Dress Code & Venue Integration */}
        <div className="grid gap-4 lg:grid-cols-2">
          <DressCodeBadge dressCode={event.dressCode} />
          <VenueMapEmbed venue={event.venue} eventTitle={event.title} />
        </div>
      </div>
    </article>
  );
}
