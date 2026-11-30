"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { WeddingMetadata } from "@/types";
import { normalizeManualGuestInput } from "@/lib/utils/guestCode";
import {
  OrnamentalDivider,
  RoyalCornerFiligree,
} from "@/components/ui/OrnamentalDivider";
import { GanpatiEmblem } from "@/components/ui/GanpatiEmblem";
import { CartoonCouple } from "@/components/characters/CartoonCouple";

export interface AccessGateProps {
  wedding: WeddingMetadata;
  invalidToken?: string;
}

/**
 * Private invitation entry screen shown when a guest visits without a guest code
 * or with an unrecognized code. Intentionally discloses zero other guest codes.
 */
export function AccessGate({ wedding, invalidToken }: AccessGateProps) {
  const router = useRouter();
  const [guestCodeInput, setGuestCodeInput] = useState("");
  const [clientError, setClientError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const extracted = normalizeManualGuestInput(guestCodeInput);
    if (!extracted) {
      setClientError("Please enter the guest code from your invitation message.");
      return;
    }
    setClientError(null);
    router.push(`/guest_code=${encodeURIComponent(extracted)}`);
  };

  return (
    <main className="bg-silk-backdrop relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12">
      {/* Rotating Sacred Mandala Backdrop */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="animate-mandala-slow pointer-events-none absolute h-[540px] w-[540px] text-gold/10 sm:h-[680px] sm:w-[680px]"
      >
        <circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="6 6"
        />
        <circle
          cx="200"
          cy="200"
          r="156"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle
          cx="200"
          cy="200"
          r="122"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="3 5"
        />
      </svg>

      {/* ── CARTOON CHARACTERS flanking the card ── */}
      {/* Rachit — left side, stepping forward toward the card */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-20 hidden sm:block"
        aria-hidden="true"
      >
        <CartoonCouple
          character="rachit"
          pose="step-forward"
          size="lg"
          animated
          speechBubble={"Welcome! 🙏\nEnter your code\nto unseal us!"}
          className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* Freya — right side, waving */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-20 hidden sm:block"
        aria-hidden="true"
      >
        <CartoonCouple
          character="freya"
          pose="wave"
          size="lg"
          animated
          speechBubble={"We can't wait\nto see you! 💕"}
          className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* Mobile: smaller characters above card */}
      <div
        className="pointer-events-none z-20 mb-4 flex items-end justify-center gap-4 sm:hidden"
        aria-hidden="true"
      >
        <CartoonCouple character="rachit" pose="namaste" size="sm" animated />
        <CartoonCouple character="freya" pose="wave" size="sm" animated />
      </div>

      <section className="relative z-10 w-full max-w-lg overflow-hidden rounded-[2rem] border border-gold/65 bg-ivory/98 p-2 shadow-[0_34px_85px_rgba(12,2,5,0.72)] animate-fade-up">
        {/* Inner Archival Gold Frame */}
        <div className="relative rounded-[1.6rem] border border-gold/40 bg-gradient-to-b from-ivory via-ivory to-parchment/60 px-6 py-9 text-ink sm:px-10 sm:py-11">
          <RoyalCornerFiligree position="top-left" />
          <RoyalCornerFiligree position="top-right" />
          <RoyalCornerFiligree position="bottom-left" />
          <RoyalCornerFiligree position="bottom-right" />

          <div className="text-center">
            <GanpatiEmblem tone="crimson" size="md" className="mb-3" />

            <p className="text-[10px] font-semibold tracking-[0.28em] text-crimson/85 uppercase">
              Private Wedding Invitation
            </p>

            {/* First Names Only at the Entrance */}
            <h1 className="mt-3 font-script text-5xl leading-none text-crimson sm:text-6xl">
              {wedding.coupleNames.first}{" "}
              <span className="text-gold">&amp;</span>{" "}
              {wedding.coupleNames.second}
            </h1>

            <p className="mt-2.5 font-serif text-sm font-medium tracking-[0.22em] text-ink-muted uppercase sm:text-base">
              {wedding.dateRangeLabel} · {wedding.city}
            </p>

            <OrnamentalDivider className="my-5" />

            {invalidToken ? (
              <p
                role="alert"
                className="mx-auto max-w-md rounded-2xl border border-amber-400/50 bg-amber-50/90 px-4 py-3 text-xs leading-relaxed font-medium text-amber-900"
              >
                We could not match the guest code{" "}
                <code className="font-mono font-semibold">{invalidToken}</code>.
                Please verify the code from your invitation message and enter it
                below.
              </p>
            ) : (
              <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
                Every household receives a private guest code and curated
                itinerary. Enter your code below to unseal your invitation.
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="mx-auto mt-7 max-w-md space-y-3.5">
            <label className="block text-center text-[11px] font-semibold tracking-[0.2em] text-crimson uppercase">
              Personal Guest Code
              <input
                type="text"
                value={guestCodeInput}
                onChange={(e) => {
                  setGuestCodeInput(e.target.value);
                  if (clientError) {
                    setClientError(null);
                  }
                }}
                placeholder="Enter your guest code"
                autoComplete="off"
                spellCheck={false}
                className="mt-2.5 w-full rounded-full border border-gold/65 bg-white px-5 py-3.5 text-center text-sm font-medium tracking-wider text-ink shadow-inner placeholder:font-normal placeholder:tracking-normal placeholder:text-ink-muted/65 focus:border-crimson focus:outline-none"
              />
            </label>

            {clientError && (
              <p role="alert" className="text-center text-xs font-medium text-red-700">
                {clientError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full border border-gold/60 bg-crimson px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-gold-light uppercase shadow-md transition hover:bg-crimson-deep cursor-pointer"
            >
              Unseal My Invitation
            </button>
          </form>

          {/* Cartoon couple peeking from below the form on the card */}
          <div className="mt-6 flex items-end justify-center gap-6" aria-hidden="true">
            <div className="flex flex-col items-center gap-1">
              <CartoonCouple
                character="rachit"
                pose="namaste"
                size="xs"
                animated
              />
              <p className="font-script text-xs text-crimson">Rachit</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-[10px] font-medium tracking-[0.18em] text-ink-muted uppercase">
                We&apos;re waiting for you!
              </p>
              <p className="font-script text-lg text-crimson">🌸</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <CartoonCouple
                character="freya"
                pose="wave"
                size="xs"
                animated
              />
              <p className="font-script text-xs text-crimson">Freya</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CARTOON CHARACTERS flanking the card (desktop) ── */}
      {/* Rachit — left side, stepping forward toward the card */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-20 hidden sm:block"
        aria-hidden="true"
      >
        <CartoonCouple
          character="rachit"
          pose="step-forward"
          size="lg"
          animated
          speechBubble={"Welcome! 🙏\nEnter your code\nto unseal us!"}
          className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* Freya — right side, waving */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-20 hidden sm:block"
        aria-hidden="true"
      >
        <CartoonCouple
          character="freya"
          pose="wave"
          size="lg"
          animated
          speechBubble={"We can't wait\nto see you! 💕"}
          className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        />
      </div>
    </main>
  );
}
