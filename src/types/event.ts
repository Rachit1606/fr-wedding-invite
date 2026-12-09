/**
 * Extensible event category string union so new ceremonies added to JSON
 * require zero UI code rewrites (Open/Closed Principle).
 */
export type EventCategory =
  | "engagement"
  | "pre-wedding"
  | "ceremony"
  | "reception"
  | (string & {});

/**
 * Theme keys mapped to visual tokens inside `eventThemeRegistry.ts`.
 */
export type EventThemeKey =
  | "champagne-royal"
  | "marigold-sun"
  | "emerald-botanical"
  | "phulkari-midnight"
  | "crimson-heritage"
  | "velvet-gala"
  | (string & {});

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface DressCodeGuideline {
  themeTitle: string;
  summary: string;
  womensAttire: string;
  mensAttire: string;
  swatches: ColorSwatch[];
}

export interface EventVenue {
  name: string;
  area: string;
  address: string;
  mapQuery: string;
  googleMapsUrl: string;
  parkingOrShuttleNote: string;
}

export interface EventRitual {
  time: string;
  title: string;
  detail: string;
}

/**
 * Complete schema for a single wedding ceremony in `src/data/events.json`.
 */
export interface WeddingEvent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  orderLabel?: string;
  tagline?: string;
  quote?: string;
  category: EventCategory;
  themeKey: EventThemeKey;
  dateIso: string;
  dateLabel: string;
  dayNumber: number;
  startTimeIso: string;
  endTimeIso?: string;
  timeRangeLabel: string;
  description: string;
  dressCode: DressCodeGuideline;
  venue: EventVenue;
  rituals: EventRitual[];
}

/**
 * Chronologically grouped events for a single wedding calendar day.
 */
export interface EventDayGroup {
  dateIso: string;
  dateLabel: string;
  shortDateLabel: string;
  dayTitle: string;
  events: WeddingEvent[];
}
