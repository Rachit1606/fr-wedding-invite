import type { GuestProfile, WeddingMetadata } from "./guest";
import type { EventDayGroup, WeddingEvent } from "./event";
import type { WeatherForecastDay } from "./weather";
import type { CouplePhotoMoment } from "./gallery";

export * from "./guest";
export * from "./event";
export * from "./weather";
export * from "./rsvp";
export * from "./gallery";

/**
 * Complete, RBAC-filtered server payload passed to the personalized client portal.
 * Contains ONLY events the guest is authorized to view.
 */
export interface GuestInvitationContext {
  guest: GuestProfile;
  wedding: WeddingMetadata;
  events: WeddingEvent[];
  eventsByDate: EventDayGroup[];
  weatherForecast: WeatherForecastDay[];
  galleryPhotos: CouplePhotoMoment[];
}
