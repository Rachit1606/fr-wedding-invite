"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  calculateCountdown,
  type CountdownBreakdown,
} from "@/lib/utils/date";

const INITIAL_STATE: CountdownBreakdown = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isComplete: false,
};

const emptySubscribe = () => () => {};

/**
 * Hydration-safe live countdown hook.
 * Uses `useSyncExternalStore` for mount detection and timers for tick updates,
 * ensuring SSR and initial client hydration never diverge on `Date.now()`.
 */
export function useCountdown(targetIso: string): {
  countdown: CountdownBreakdown;
  hasMounted: boolean;
} {
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [countdown, setCountdown] = useState<CountdownBreakdown>(INITIAL_STATE);

  useEffect(() => {
    const update = () => {
      setCountdown(calculateCountdown(targetIso, Date.now()));
    };

    const immediateTimer = window.setTimeout(update, 0);
    const intervalId = window.setInterval(update, 1000);

    return () => {
      window.clearTimeout(immediateTimer);
      window.clearInterval(intervalId);
    };
  }, [targetIso]);

  return { countdown, hasMounted };
}
