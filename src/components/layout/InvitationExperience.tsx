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
import { CartoonCouple } from "@/components/characters/CartoonCouple";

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

          {/* ── Cartoon interlude: couple "together" scene ── */}
          <div
            className="flex flex-col items-center gap-3 py-2"
            aria-hidden="true"
          >
            <CartoonCouple
              character="both"
              pose="together"
              size="md"
              animated
            />
            <p className="font-script text-xl text-crimson">
              Hand in Hand ✨
            </p>
          </div>

          <CoupleGallery
            photos={galleryPhotos}
            coupleLabel={`${wedding.coupleNames.first} & ${wedding.coupleNames.second}`}
          />

          {/* ── Cartoon interlude: couple inviting you to the schedule ── */}
          <div
            className="flex items-center justify-center gap-4 py-2"
            aria-hidden="true"
          >
            <CartoonCouple
              character="rachit"
              pose="step-forward"
              size="sm"
              animated
              speechBubble={"Let's celebrate! 🎉"}
            />
            <CartoonCouple
              character="freya"
              pose="namaste"
              size="sm"
              animated
              speechBubble={"See you there! 🙏"}
            />
          </div>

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
