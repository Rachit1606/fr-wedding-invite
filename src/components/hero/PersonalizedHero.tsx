import type { GuestProfile, WeddingEvent, WeddingMetadata } from "@/types";
import {
  OrnamentalDivider,
  RoyalCornerFiligree,
} from "@/components/ui/OrnamentalDivider";
import { GanpatiEmblem } from "@/components/ui/GanpatiEmblem";
import {
  DoodleKalash,
  DoodleRingSparkle,
} from "@/components/ui/WeddingDoodles";
import { RoyalWeddingCard } from "@/components/illustration/RoyalWeddingCard";
import { CountdownTimer, type CountdownTarget } from "./CountdownTimer";

export interface PersonalizedHeroProps {
  guest: GuestProfile;
  wedding: WeddingMetadata;
  invitedEvents: WeddingEvent[];
}

function buildCountdownTargets(
  wedding: WeddingMetadata,
  invitedEvents: WeddingEvent[],
): CountdownTarget[] {
  const firstInvited = invitedEvents[0];
  if (!firstInvited) {
    return [
      {
        id: "wedding",
        tabLabel: "Wedding Day",
        caption: `Countdown · ${wedding.primaryCeremonyLabel}`,
        targetIso: wedding.primaryCeremonyIso,
      },
    ];
  }

  const targets: CountdownTarget[] = [
    {
      id: firstInvited.id,
      tabLabel: `Your First Event (${firstInvited.title})`,
      caption: `Countdown to Your First Celebration · ${firstInvited.title}`,
      targetIso: firstInvited.startTimeIso,
    },
  ];

  const isInvitedToWedding = invitedEvents.some(
    (event) => event.id === "wedding-ceremony",
  );
  if (isInvitedToWedding && firstInvited.id !== "wedding-ceremony") {
    targets.push({
      id: "wedding-day",
      tabLabel: "Wedding Ceremony",
      caption: `Countdown · ${wedding.primaryCeremonyLabel}`,
      targetIso: wedding.primaryCeremonyIso,
    });
  }

  return targets;
}

export function PersonalizedHero({
  guest,
  wedding,
  invitedEvents,
}: PersonalizedHeroProps) {
  const countdownTargets = buildCountdownTargets(wedding, invitedEvents);
  const isBrideSide = guest.side === "bride";
  const primaryFullName = isBrideSide
    ? wedding.coupleNames.brideFullName
    : wedding.coupleNames.groomFullName;
  const secondaryFullName = isBrideSide
    ? wedding.coupleNames.groomFullName
    : wedding.coupleNames.brideFullName;

  return (
    <section
      id="overview"
      className="relative overflow-hidden rounded-3xl border border-gold/45 bg-ivory/95 px-6 py-10 shadow-[0_22px_55px_rgba(74,12,24,0.08)] sm:px-10 sm:py-14"
    >
      <RoyalCornerFiligree position="top-left" />
      <RoyalCornerFiligree position="top-right" />
      <RoyalCornerFiligree position="bottom-left" />
      <RoyalCornerFiligree position="bottom-right" />

      <div className="mx-auto max-w-3xl text-center">
        {/* Auspicious Ganpati Ji Blessing Crest flanked by subtle wedding doodles */}
        <div className="flex items-center justify-center gap-5 sm:gap-8">
          <DoodleKalash className="hidden text-crimson/70 sm:block" />
          <GanpatiEmblem tone="crimson" size="lg" />
          <DoodleRingSparkle className="hidden text-crimson/70 sm:block" />
        </div>

        <p className="mt-4 text-sm text-ink-muted">
          <span className="font-medium text-ink">{wedding.hosts.brideSide}</span>
          <span className="mx-2 text-gold">&amp;</span>
          <span className="font-medium text-ink">{wedding.hosts.groomSide}</span>
        </p>
        <p className="mt-1 text-xs tracking-[0.16em] text-ink-muted uppercase">
          Joyfully invite you to the wedding celebrations of
        </p>

        {/* Couple Names — First names prominent, full formal names delicately styled below */}
        <div className="mt-5 flex flex-col items-center">
          <h1 className="font-script text-5xl leading-tight text-crimson sm:text-7xl">
            {wedding.coupleNames.first}{" "}
            <span className="text-gold">&amp;</span>{" "}
            {wedding.coupleNames.second}
          </h1>
          <p className="mt-1 font-serif text-sm font-medium tracking-[0.22em] text-ink/80 uppercase sm:text-base">
            {primaryFullName} · {secondaryFullName}
          </p>
          <p className="mt-2 font-serif text-sm font-medium tracking-[0.18em] text-ink-muted uppercase sm:text-base">
            {wedding.dateRangeLabel} · {wedding.city}, {wedding.state}
          </p>
        </div>

        {/* Animated Royal Watercolor Keepsake Card */}
        <div className="my-8">
          <RoyalWeddingCard
            coupleTitle={`${wedding.coupleNames.first} & ${wedding.coupleNames.second}`}
            coupleSubtitle={`${primaryFullName} & ${secondaryFullName}`}
            dateVenueLabel={`${wedding.dateRangeLabel} • ${wedding.city}, ${wedding.state}`}
          />
        </div>

        <OrnamentalDivider className="my-7" />

        {/* Dynamic Personalized Family Greeting Card */}
        <div className="rounded-2xl border border-gold/40 bg-gradient-to-b from-parchment/75 to-ivory px-5 py-6 shadow-inner sm:px-8">
          <span className="inline-flex items-center rounded-full border border-crimson/20 bg-crimson/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-crimson uppercase">
            {guest.relationTag}
          </span>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            {guest.salutation}{" "}
            <span className="text-crimson">{guest.displayName}</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {guest.personalNote}
          </p>

          {/* Guest Privileges & Logistics Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-ivory px-3.5 py-1.5 font-medium text-ink">
              <span
                className="h-2 w-2 rounded-full bg-crimson"
                aria-hidden="true"
              />
              {invitedEvents.length}{" "}
              {invitedEvents.length === 1
                ? "Invited Function"
                : "Invited Functions"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-ivory px-3.5 py-1.5 font-medium text-ink">
              <span
                className="h-2 w-2 rounded-full bg-gold"
                aria-hidden="true"
              />
              Reserved Party Size: Up to {guest.maxPartySize}{" "}
              {guest.maxPartySize === 1 ? "Guest" : "Guests"}
            </span>
            {guest.tableAssignmentHint && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-ivory px-3.5 py-1.5 font-medium text-ink-muted">
                {guest.tableAssignmentHint}
              </span>
            )}
          </div>

          {guest.accommodationNote && (
            <p className="mt-3 text-xs font-medium text-crimson/90">
              Hospitality Note: {guest.accommodationNote}
            </p>
          )}
        </div>

        {/* Countdown Timer */}
        <div className="mt-7">
          <CountdownTimer targets={countdownTargets} />
        </div>

        {/* Quick Action Anchor */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#events"
            className="inline-flex items-center justify-center rounded-full border border-crimson bg-crimson px-7 py-2.5 text-xs font-semibold tracking-[0.16em] text-ivory uppercase shadow-sm transition hover:bg-crimson-deep"
          >
            Explore Your Schedule
          </a>
        </div>
      </div>
    </section>
  );
}
