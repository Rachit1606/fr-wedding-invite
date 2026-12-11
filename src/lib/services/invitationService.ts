import { cache } from "react";
import type {
  EventDayGroup,
  GuestInvitationContext,
  WeddingEvent,
  WeddingMetadata,
} from "@/types";
import type {
  IEventRepository,
  IGalleryRepository,
  IGuestRepository,
  IWeatherRepository,
  IWeddingMetadataRepository,
} from "@/lib/repositories/interfaces";
import { JsonGuestRepository } from "@/lib/repositories/jsonGuestRepository";
import { JsonEventRepository } from "@/lib/repositories/jsonEventRepository";
import {
  JsonWeatherRepository,
  JsonWeddingMetadataRepository,
} from "@/lib/repositories/jsonWeatherRepository";
import { JsonGalleryRepository } from "@/lib/repositories/jsonGalleryRepository";

function formatShortDate(dateIso: string): string {
  const [, month, day] = dateIso.split("-");
  const monthNames: Record<string, string> = {
    "02": "Feb",
  };
  const labelMonth = monthNames[month] ?? month;
  return `${Number(day)} ${labelMonth} 2027`;
}

function buildDayTitle(events: WeddingEvent[]): string {
  return events.map((event) => event.title).join(" · ");
}

function groupEventsByDate(events: WeddingEvent[]): EventDayGroup[] {
  const groups = new Map<string, WeddingEvent[]>();

  for (const event of events) {
    const bucket = groups.get(event.dateIso) ?? [];
    bucket.push(event);
    groups.set(event.dateIso, bucket);
  }

  return Array.from(groups.entries()).map(([dateIso, dayEvents]) => ({
    dateIso,
    dateLabel: dayEvents[0]?.dateLabel ?? dateIso,
    shortDateLabel: formatShortDate(dateIso),
    dayTitle: buildDayTitle(dayEvents),
    events: dayEvents,
  }));
}

/**
 * Dependency-inverted service responsible for resolving a guest code,
 * enforcing RBAC event visibility, and composing the guest-scoped context.
 */
export class InvitationService {
  constructor(
    private readonly guestRepo: IGuestRepository,
    private readonly eventRepo: IEventRepository,
    private readonly weatherRepo: IWeatherRepository,
    private readonly weddingRepo: IWeddingMetadataRepository,
    private readonly galleryRepo: IGalleryRepository,
  ) {}

  async resolveInvitationBySlug(
    rawSlug: string | undefined,
  ): Promise<GuestInvitationContext | null> {
    if (!rawSlug) {
      return null;
    }

    const guest = await this.guestRepo.findBySlug(rawSlug);
    if (!guest) {
      return null;
    }

    const [events, rawForecast, wedding, galleryPhotos] = await Promise.all([
      this.eventRepo.listByIds(guest.invitedEventIds),
      this.weatherRepo.listWeddingForecast(),
      this.weddingRepo.getMetadata(),
      this.galleryRepo.listMoments(),
    ]);

    const invitedDateSet = new Set(events.map((event) => event.dateIso));
    const isWeddingDayOnly =
      events.length > 0 &&
      events.every((event) => event.dateIso === "2027-02-11");
    const weatherForecast = rawForecast
      .filter((day) => !isWeddingDayOnly || day.dateIso === "2027-02-11")
      .map((day) => ({
        ...day,
        isInvitedDay: invitedDateSet.has(day.dateIso),
      }));

    const isBrideSide = guest.side === "bride";
    const personalizedWedding: WeddingMetadata = {
      ...wedding,
      dateRangeLabel: isWeddingDayOnly
        ? "11 Feb (Thu) — 2027"
        : wedding.dateRangeLabel,
      coupleNames: {
        ...wedding.coupleNames,
        first: isBrideSide ? "Freya" : "Rachit",
        second: isBrideSide ? "Rachit" : "Freya",
        monogram: isBrideSide ? "F & R" : "R & F",
      },
      introDetails: wedding.introDetails
        ? {
            ...wedding.introDetails,
            datesHighlight: isWeddingDayOnly
              ? "11 Feb (Thursday) — 2027"
              : wedding.introDetails.datesHighlight,
            description: isWeddingDayOnly
              ? "Join Rachit and Freya for the Sehra Bandi and Baraat departure, culminating in their wedding celebration at Ramada by Wyndham."
              : wedding.introDetails.description,
          }
        : wedding.introDetails,
      familySection: wedding.familySection
        ? {
            ...wedding.familySection,
            body: isWeddingDayOnly
              ? "Surrounded by our elders, parents, and dear relatives, we open our home and hearts to you for Rachit and Freya's wedding celebration."
              : wedding.familySection.body,
          }
        : wedding.familySection,
      closingDetails: wedding.closingDetails
        ? {
            ...wedding.closingDetails,
            signOff: isWeddingDayOnly
              ? "Khanna Family · Manocha Family · Kapurthala · 11 Feb 2027"
              : wedding.closingDetails.signOff,
            eventsStrip: isWeddingDayOnly
              ? ["Sehra Bandi", "Departure of Baraat"]
              : wedding.closingDetails.eventsStrip,
          }
        : wedding.closingDetails,
      hosts: {
        brideSide: isBrideSide ? wedding.hosts.brideSide : wedding.hosts.groomSide,
        groomSide: isBrideSide ? wedding.hosts.groomSide : wedding.hosts.brideSide,
      },
      hashtag: isBrideSide ? "#FreyaAndRachit" : "#RachitAndFreya",
    };

    return {
      guest,
      wedding: personalizedWedding,
      events,
      eventsByDate: groupEventsByDate(events),
      weatherForecast,
      galleryPhotos,
    };
  }

  async getWeddingMetadata() {
    return this.weddingRepo.getMetadata();
  }
}

export const defaultInvitationService = new InvitationService(
  new JsonGuestRepository(),
  new JsonEventRepository(),
  new JsonWeatherRepository(),
  new JsonWeddingMetadataRepository(),
  new JsonGalleryRepository(),
);

export const resolveGuestInvitationCached = cache(
  async (slug: string | undefined): Promise<GuestInvitationContext | null> => {
    return defaultInvitationService.resolveInvitationBySlug(slug);
  },
);
