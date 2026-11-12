import guestsData from "@/data/guests.json";
import type { GuestProfile } from "@/types";
import type { IGuestRepository } from "./interfaces";

const typedGuests = guestsData as GuestProfile[];

export class JsonGuestRepository implements IGuestRepository {
  private readonly guestsBySlug: Map<string, GuestProfile>;

  constructor(guests: readonly GuestProfile[] = typedGuests) {
    this.guestsBySlug = new Map(
      guests.map((guest) => [guest.slug.toLowerCase(), guest]),
    );
  }

  async findBySlug(slug: string): Promise<GuestProfile | null> {
    const normalized = slug.trim().toLowerCase();
    if (!normalized) {
      return null;
    }
    return this.guestsBySlug.get(normalized) ?? null;
  }
}
