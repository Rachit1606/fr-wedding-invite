/**
 * Represents standardized guest invitation tiers for internal organization,
 * while actual event visibility is driven granularly by `invitedEventIds`.
 */
export type AccessTier =
  | "all-events"
  | "wedding-and-prewedding"
  | "engagement-only"
  | "wedding-day-only";

export type GuestSide = "bride" | "groom" | "both";

/**
 * Core guest household/group record mapped in `src/data/guests.json`.
 */
export interface GuestProfile {
  id: string;
  slug: string;
  displayName: string;
  salutation: string;
  accessTier: AccessTier;
  side: GuestSide;
  relationTag: string;
  personalNote: string;
  invitedEventIds: string[];
  maxPartySize: number;
  tableAssignmentHint?: string;
  accommodationNote?: string;
}

export interface WeddingTrack {
  id: string;
  title: string;
  subtitle?: string;
  src: string;
}

export interface WeddingMusicConfig {
  title: string;
  subtitle: string;
  /**
   * Optional path to a primary MP3 file (e.g. "/audio/alfaaz.mp3").
   */
  trackSrc?: string;
  /**
   * Playlist array of songs from `public/audio/`.
   */
  playlist?: WeddingTrack[];
}

export interface IntroDetails {
  eyebrow: string;
  title: string;
  subtitle: string;
  groomLabel: string;
  groomGrandparents: string;
  groomParents: string;
  datesHighlight: string;
  description: string;
}

export interface FamilyCardDetails {
  title: string;
  grandparents: string;
  parents: string;
}

export interface FamilySectionDetails {
  eyebrow: string;
  heading: string;
  body: string;
  familyCard: FamilyCardDetails;
}

export interface ClosingDetails {
  heading: string;
  message: string;
  ornament: string;
  signOff: string;
  eventsStrip: string[];
}

/**
 * Couple, host family, and destination metadata from `src/data/wedding.json`.
 */
export interface WeddingMetadata {
  coupleNames: {
    first: string;
    second: string;
    brideFullName: string;
    groomFullName: string;
    monogram: string;
  };
  hosts: {
    brideSide: string;
    groomSide: string;
  };
  city: string;
  state: string;
  country: string;
  dateRangeLabel: string;
  primaryCeremonyIso: string;
  primaryCeremonyLabel: string;
  hashtag: string;
  rsvpDeadlineLabel: string;
  music: WeddingMusicConfig;
  introDetails?: IntroDetails;
  familySection?: FamilySectionDetails;
  closingDetails?: ClosingDetails;
}
