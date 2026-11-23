"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { GuestInvitationContext } from "@/types";
import {
  loadEnvelopeOpenedState,
  saveEnvelopeOpenedState,
} from "@/lib/utils/rsvpStorage";
import { WaxSealEnvelope } from "@/components/envelope/WaxSealEnvelope";
import { GuestInvitationShell } from "@/components/layout/GuestInvitationShell";
import { PersonalizedHero } from "@/components/hero/PersonalizedHero";
import { FamilyBlessingsSection } from "@/components/family/FamilyBlessingsSection";
import { CoupleGallery } from "@/components/gallery/CoupleGallery";
import { EventTimeline } from "@/components/timeline/EventTimeline";
import { WeddingWeatherWidget } from "@/components/weather/WeddingWeatherWidget";
import {
  WeddingMusicPlayer,
  useWeddingAudio,
} from "@/components/audio/WeddingMusicPlayer";

export interface InvitationExperienceProps {
  context: GuestInvitationContext;
}

const ENVELOPE_EVENT = "wedding-envelope-state-change";

function subscribeEnvelopeState(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener(ENVELOPE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ENVELOPE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/**
 * Client orchestrator managing the transition from the sealed Wax Seal Envelope
 * to the unlocked personalized Wedding Invitation Portal and wedding soundtrack.
 */
export function InvitationExperience({ context }: InvitationExperienceProps) {
  const {
    guest,
    wedding,
    events,
    eventsByDate,
    weatherForecast,
    galleryPhotos,
  } = context;

  const audio = useWeddingAudio(wedding.music);

  const isOpened = useSyncExternalStore(
    subscribeEnvelopeState,
    () => loadEnvelopeOpenedState(guest.slug),
    () => false,
  );

  const handleBeforeUnlock = useCallback(
    (withMusic: boolean) => {
      if (withMusic) {
        audio.start();
      } else {
        audio.pause();
      }
    },
    [audio],
  );

  const handleUnlock = useCallback(() => {
    saveEnvelopeOpenedState(guest.slug, true);
    window.dispatchEvent(new Event(ENVELOPE_EVENT));
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [guest.slug]);

  const handleReseal = useCallback(() => {
    saveEnvelopeOpenedState(guest.slug, false);
    window.dispatchEvent(new Event(ENVELOPE_EVENT));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [guest.slug]);

  const coupleDisplay = `${wedding.coupleNames.first} & ${wedding.coupleNames.second}`;
  const eventTitlesSummary = events.map((event) => event.title).join(" · ");

  return (
    <>
      {!isOpened ? (
        <WaxSealEnvelope
          guestDisplayName={guest.displayName}
          salutation={guest.salutation}
          relationTag={guest.relationTag}
          eventCount={events.length}
          eventTitlesSummary={eventTitlesSummary}
          coupleMonogram={wedding.coupleNames.monogram}
          coupleDisplay={coupleDisplay}
          dateRangeLabel={wedding.dateRangeLabel}
          city={wedding.city}
          onBeforeUnlock={handleBeforeUnlock}
          onUnlock={handleUnlock}
        />
      ) : (
        <GuestInvitationShell
          guest={guest}
          wedding={wedding}
          onResealEnvelope={handleReseal}
        >
          <PersonalizedHero
            guest={guest}
            wedding={wedding}
            invitedEvents={events}
          />

          <FamilyBlessingsSection familySection={wedding.familySection} />

          <CoupleGallery
            photos={galleryPhotos}
            coupleLabel={`${wedding.coupleNames.first} & ${wedding.coupleNames.second}`}
          />

          <EventTimeline
            eventsByDate={eventsByDate}
            guestDisplayName={guest.displayName}
          />

          <WeddingWeatherWidget
            city={wedding.city}
            forecast={weatherForecast}
          />
        </GuestInvitationShell>
      )}

      <WeddingMusicPlayer
        music={wedding.music}
        controller={audio}
        isPlaying={audio.isPlaying}
        onToggle={audio.toggle}
      />
    </>
  );
}
