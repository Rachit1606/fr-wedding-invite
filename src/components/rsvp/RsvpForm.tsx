"use client";

import { useEffect, useState, type FormEvent } from "react";
import type {
  EventRsvpDecision,
  GuestProfile,
  RsvpApiResponse,
  RsvpAttendanceStatus,
  StoredRsvpReceipt,
  WeddingEvent,
} from "@/types";
import { loadStoredRsvp, saveStoredRsvp } from "@/lib/utils/rsvpStorage";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

export interface RsvpFormProps {
  guest: GuestProfile;
  invitedEvents: WeddingEvent[];
  rsvpDeadlineLabel: string;
}

function createInitialDecisions(
  invitedEvents: WeddingEvent[],
  maxPartySize: number,
): EventRsvpDecision[] {
  return invitedEvents.map((event) => ({
    eventId: event.id,
    eventTitle: event.title,
    status: "attending",
    guestCount: Math.min(2, maxPartySize),
  }));
}

export function RsvpForm({
  guest,
  invitedEvents,
  rsvpDeadlineLabel,
}: RsvpFormProps) {
  const [decisions, setDecisions] = useState<EventRsvpDecision[]>(() =>
    createInitialDecisions(invitedEvents, guest.maxPartySize),
  );
  const [savedReceipt, setSavedReceipt] = useState<StoredRsvpReceipt | null>(
    null,
  );
  const [isEditing, setIsEditing] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const syncTimer = window.setTimeout(() => {
      const existing = loadStoredRsvp(guest.slug);
      if (existing) {
        setSavedReceipt(existing);
        setDecisions(existing.eventDecisions);
        setIsEditing(false);
      } else {
        setSavedReceipt(null);
        setDecisions(
          createInitialDecisions(invitedEvents, guest.maxPartySize),
        );
        setIsEditing(true);
      }
    }, 0);

    return () => window.clearTimeout(syncTimer);
  }, [guest.slug, guest.maxPartySize, invitedEvents]);

  const updateDecisionStatus = (
    eventId: string,
    status: RsvpAttendanceStatus,
  ) => {
    setDecisions((prev) =>
      prev.map((item) =>
        item.eventId === eventId
          ? {
              ...item,
              status,
              guestCount:
                status === "declined"
                  ? 0
                  : item.guestCount > 0
                    ? item.guestCount
                    : 1,
            }
          : item,
      ),
    );
  };

  const updateDecisionCount = (eventId: string, count: number) => {
    const clamped = Math.max(1, Math.min(guest.maxPartySize, count));
    setDecisions((prev) =>
      prev.map((item) =>
        item.eventId === eventId ? { ...item, guestCount: clamped } : item,
      ),
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const payload = {
      guestSlug: guest.slug,
      guestDisplayName: guest.displayName,
      eventDecisions: decisions,
      submittedAtIso: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as RsvpApiResponse;
      if (!res.ok || !data.success || !data.confirmationCode) {
        setErrorMessage(
          data.errors?.[0] ??
            data.message ??
            "Could not save your RSVP. Please review your selections.",
        );
        return;
      }

      const receipt: StoredRsvpReceipt = {
        ...payload,
        confirmationCode: data.confirmationCode,
      };
      saveStoredRsvp(receipt);
      setSavedReceipt(receipt);
      setIsEditing(false);
    } catch {
      setErrorMessage(
        "Network error while confirming RSVP. Please try again in a moment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (savedReceipt && !isEditing) {
    const attendingCount = savedReceipt.eventDecisions.filter(
      (d) => d.status === "attending",
    ).length;

    return (
      <section
        id="rsvp"
        className="scroll-mt-24 rounded-3xl border border-gold/55 bg-gradient-to-b from-ivory to-parchment/75 px-6 py-10 shadow-md sm:px-10"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/30 bg-emerald-700/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-900 uppercase">
            RSVP Confirmed · {savedReceipt.confirmationCode}
          </span>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Thank You, {guest.displayName}
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            {attendingCount > 0
              ? `We are overjoyed to welcome you to ${attendingCount} ${
                  attendingCount === 1 ? "celebration" : "celebrations"
                } in Kapurthala!`
              : "Thank you for sharing your warm wishes with Freya & Rachit."}
          </p>

          <OrnamentalDivider className="my-6" />

          <div className="space-y-2.5 text-left">
            {savedReceipt.eventDecisions.map((decision) => (
              <div
                key={decision.eventId}
                className="flex items-center justify-between rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm"
              >
                <span className="font-semibold text-ink">
                  {decision.eventTitle}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    decision.status === "attending"
                      ? "bg-emerald-700/10 text-emerald-900"
                      : "bg-zinc-200/80 text-zinc-700"
                  }`}
                >
                  {decision.status === "attending"
                    ? `Attending (${decision.guestCount} ${
                        decision.guestCount === 1 ? "Guest" : "Guests"
                      })`
                    : "Unable to Attend"}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="mt-6 inline-flex items-center rounded-full border border-crimson px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-crimson uppercase transition hover:bg-crimson hover:text-ivory cursor-pointer"
          >
            Modify Your RSVP
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="rsvp"
      className="scroll-mt-24 rounded-3xl border border-gold/50 bg-ivory/95 px-5 py-9 shadow-[0_18px_48px_rgba(74,12,24,0.08)] sm:px-9 sm:py-11"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-crimson uppercase">
            Kindly Respond By {rsvpDeadlineLabel}
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            RSVP for {guest.displayName}
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Please let us know how many guests from your family will attend
            each celebration (reserved up to {guest.maxPartySize}{" "}
            {guest.maxPartySize === 1 ? "guest" : "guests"}).
          </p>
          <OrnamentalDivider className="mt-4" />
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* Per-Event Attendance & Guest Count Matrix (strictly RBAC-filtered) */}
          <div className="space-y-3">
            {invitedEvents.map((event) => {
              const decision = decisions.find((d) => d.eventId === event.id);
              const status = decision?.status ?? "attending";
              const count = decision?.guestCount ?? 1;

              return (
                <div
                  key={event.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-gold/35 bg-parchment/45 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-semibold text-crimson">
                      {event.dateLabel} · {event.timeRangeLabel}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-ink">
                      {event.title}
                    </h3>
                    <p className="text-xs text-ink-muted">{event.venue.name}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="inline-flex rounded-full border border-gold/45 bg-ivory p-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateDecisionStatus(event.id, "attending")
                        }
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          status === "attending"
                            ? "bg-crimson text-ivory shadow-xs"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        Attending
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateDecisionStatus(event.id, "declined")
                        }
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          status === "declined"
                            ? "bg-zinc-700 text-ivory shadow-xs"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        Unable
                      </button>
                    </div>

                    {status === "attending" && (
                      <label className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-ivory px-3.5 py-1.5 text-xs font-medium text-ink">
                        <span>Guests Coming:</span>
                        <select
                          aria-label={`Number of guests attending ${event.title}`}
                          value={count}
                          onChange={(ev) =>
                            updateDecisionCount(
                              event.id,
                              Number(ev.target.value),
                            )
                          }
                          className="bg-transparent font-semibold text-crimson focus:outline-none cursor-pointer"
                        >
                          {Array.from(
                            { length: guest.maxPartySize },
                            (_, idx) => idx + 1,
                          ).map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800"
            >
              {errorMessage}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-crimson px-8 py-3 text-xs font-semibold tracking-[0.18em] text-ivory uppercase shadow-md transition hover:bg-crimson-deep disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? "Confirming RSVP..." : "Confirm Invitation RSVP"}
            </button>

            {savedReceipt && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="rounded-full border border-gold/55 px-5 py-3 text-xs font-semibold text-ink-muted transition hover:bg-parchment cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
