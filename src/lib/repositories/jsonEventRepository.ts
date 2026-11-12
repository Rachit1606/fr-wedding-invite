import eventsData from "@/data/events.json";
import type { WeddingEvent } from "@/types";
import type { IEventRepository } from "./interfaces";

const typedEvents = eventsData as WeddingEvent[];

export class JsonEventRepository implements IEventRepository {
  private readonly events: WeddingEvent[];

  constructor(events: readonly WeddingEvent[] = typedEvents) {
    // Sort deterministically by startTimeIso so UI ordering is always chronological
    this.events = [...events].sort(
      (a, b) => Date.parse(a.startTimeIso) - Date.parse(b.startTimeIso),
    );
  }

  async listAll(): Promise<WeddingEvent[]> {
    return this.events;
  }

  async listByIds(eventIds: readonly string[]): Promise<WeddingEvent[]> {
    const allowedSet = new Set(eventIds);
    return this.events.filter((event) => allowedSet.has(event.id));
  }
}
