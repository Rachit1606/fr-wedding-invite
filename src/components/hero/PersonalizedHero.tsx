import type { GuestProfile, WeddingEvent, WeddingMetadata } from "@/types";
import {
  OrnamentalDivider,
  RoyalCornerFiligree,
} from "@/components/ui/OrnamentalDivider";
import { RoyalWeddingCard } from "@/components/illustration/RoyalWeddingCard";
import { FormalInvitationCard } from "./FormalInvitationCard";
import { SaveTheDateScroll } from "./SaveTheDateScroll";

export interface PersonalizedHeroProps {
  guest: GuestProfile;
  wedding: WeddingMetadata;
  invitedEvents: WeddingEvent[];
}

export function PersonalizedHero({
  guest,
  wedding,
  invitedEvents,
}: PersonalizedHeroProps) {
  const isBrideSide = guest.side === "bride";
  const isWeddingDayOnly =
    invitedEvents.length > 0 &&
    invitedEvents.every((event) => event.dateIso === "2027-02-11");
  const primaryFullName = isBrideSide
    ? wedding.coupleNames.brideFullName
    : wedding.coupleNames.groomFullName;
  const secondaryFullName = isBrideSide
    ? wedding.coupleNames.groomFullName
    : wedding.coupleNames.brideFullName;

  const intro = wedding.introDetails;

  return (
    <div id="overview" className="scroll-mt-24 space-y-8">
      {/* PAGE 2: Formal Wedding Invitation (Fits one mobile screen, typing names) */}
      <FormalInvitationCard
        groomFirstName={wedding.coupleNames.first}
        brideFirstName={wedding.coupleNames.second}
        groomParents={intro?.groomParents}
        groomGrandparents={intro?.groomGrandparents}
        maternalGrandparents={
          wedding.familySection?.familyCard.maternalGrandparents
        }
        brideParents={intro?.brideParents ?? "Ms. Rama Jayant Vora"}
        dateRangeLabel={
          isWeddingDayOnly ? "11 Feb 2027" : wedding.dateRangeLabel
        }
        city={`${wedding.city}, ${wedding.state}`}
      />

      {/* PAGE 3: Interactive Golden Save The Date Scroll with Hanging Tassel */}
      <SaveTheDateScroll
        coupleTitle={`${wedding.coupleNames.first} & ${wedding.coupleNames.second}`}
        weddingDateLabel="Thursday, 11 February 2027"
        muhuratLabel="Auspicious Muhurat & Baraat: 8:00 PM"
        targetIso={wedding.primaryCeremonyIso}
        venueLabel={`Ramada by Wyndham, ${wedding.city}, ${wedding.state}`}
        dateRangeStrip={
          isWeddingDayOnly ? "11 Feb 2027" : "09 · 10 · 11 Feb 2027"
        }
      />

      <section
        className="relative overflow-hidden px-2 py-6 sm:px-6 sm:py-8"
      >
      <RoyalCornerFiligree position="top-left" />
      <RoyalCornerFiligree position="top-right" />
      <RoyalCornerFiligree position="bottom-left" />
      <RoyalCornerFiligree position="bottom-right" />

      <div className="mx-auto max-w-3xl text-center">
        {/* Animated Royal Keepsake Card */}
        <RoyalWeddingCard
          coupleTitle={`${wedding.coupleNames.first} & ${wedding.coupleNames.second}`}
          coupleSubtitle={`${primaryFullName} & ${secondaryFullName}`}
          dateVenueLabel={`${isWeddingDayOnly ? "11 Feb (Thu) — 2027" : wedding.dateRangeLabel} • ${wedding.city}, ${wedding.state}`}
        />

        <OrnamentalDivider className="my-7" />

        {/* Dynamic Personalized Family Greeting Card */}
        <div className="rounded-2xl border border-gold/40 bg-gradient-to-b from-parchment/75 to-ivory px-5 py-6 shadow-inner sm:px-8">
          <span className="inline-flex items-center rounded-full border border-crimson/20 bg-crimson/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-crimson uppercase">
            {guest.relationTag}
          </span>

          <h3 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            {guest.salutation}{" "}
            <span className="text-crimson">{guest.displayName}</span>
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {guest.personalNote}
          </p>
        </div>

        {/* Navigation / CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#schedule"
            className="inline-flex items-center justify-center rounded-full border border-crimson bg-crimson px-7 py-2.5 text-xs font-semibold tracking-[0.16em] text-ivory uppercase shadow-sm transition hover:bg-crimson-deep"
          >
            View the Schedule
          </a>
          <a
            href="#family"
            className="inline-flex items-center justify-center rounded-full border border-gold/60 bg-ivory px-7 py-2.5 text-xs font-semibold tracking-[0.16em] text-ink uppercase shadow-sm transition hover:bg-parchment hover:border-crimson"
          >
            Family &amp; Blessings
          </a>
        </div>
      </div>
    </section>
    </div>
  );
}
