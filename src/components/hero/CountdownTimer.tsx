"use client";

import { useState } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import { padTwoDigits } from "@/lib/utils/date";

export interface CountdownTarget {
  id: string;
  tabLabel: string;
  caption: string;
  targetIso: string;
}

export interface CountdownTimerProps {
  targets: CountdownTarget[];
}

export function CountdownTimer({ targets }: CountdownTimerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeTarget = targets[selectedIndex] ?? targets[0];

  const { countdown, hasMounted } = useCountdown(
    activeTarget?.targetIso ?? "2027-02-11T11:00:00+05:30",
  );

  if (!activeTarget) {
    return null;
  }

  const units = [
    { label: "Days", value: hasMounted ? padTwoDigits(countdown.days) : "--" },
    { label: "Hours", value: hasMounted ? padTwoDigits(countdown.hours) : "--" },
    { label: "Mins", value: hasMounted ? padTwoDigits(countdown.minutes) : "--" },
    { label: "Secs", value: hasMounted ? padTwoDigits(countdown.seconds) : "--" },
  ];

  return (
    <div className="rounded-2xl border border-gold/45 bg-crimson-deep/95 px-4 py-5 text-ivory shadow-lg sm:px-6">
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
          {activeTarget.caption}
        </p>

        {targets.length > 1 && (
          <div
            className="inline-flex rounded-full border border-gold/30 bg-black/20 p-0.5"
            role="tablist"
            aria-label="Countdown target selection"
          >
            {targets.map((target, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={target.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(index)}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium transition cursor-pointer ${
                    isSelected
                      ? "bg-gold text-crimson-deep shadow-sm"
                      : "text-ivory/80 hover:text-ivory"
                  }`}
                >
                  {target.tabLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {hasMounted && countdown.isComplete ? (
        <p className="mt-4 text-center font-serif text-2xl font-semibold text-gold-light">
          The Celebrations Have Begun!
        </p>
      ) : (
        <div
          className="mt-4 grid grid-cols-4 gap-2.5 sm:gap-4"
          aria-live="off"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center rounded-xl border border-gold/25 bg-white/5 px-2 py-3 backdrop-blur-xs"
            >
              <span className="font-serif text-2xl font-semibold tabular-nums text-gold-light sm:text-4xl">
                {unit.value}
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-ivory/75 uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
