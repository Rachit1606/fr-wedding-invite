import type { StoredRsvpReceipt } from "@/types";

const RSVP_STORAGE_PREFIX = "wedding-rsvp:v1:";
const ENVELOPE_SESSION_PREFIX = "wedding-envelope-opened:v1:";

export function loadStoredRsvp(guestSlug: string): StoredRsvpReceipt | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(`${RSVP_STORAGE_PREFIX}${guestSlug}`);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as StoredRsvpReceipt;
  } catch {
    return null;
  }
}

export function saveStoredRsvp(receipt: StoredRsvpReceipt): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(
      `${RSVP_STORAGE_PREFIX}${receipt.guestSlug}`,
      JSON.stringify(receipt),
    );
  } catch {
    // Ignore storage quota or private-mode failures gracefully
  }
}

export function loadEnvelopeOpenedState(guestSlug: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return (
      window.sessionStorage.getItem(`${ENVELOPE_SESSION_PREFIX}${guestSlug}`) ===
      "1"
    );
  } catch {
    return false;
  }
}

export function saveEnvelopeOpenedState(
  guestSlug: string,
  opened: boolean,
): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    if (opened) {
      window.sessionStorage.setItem(
        `${ENVELOPE_SESSION_PREFIX}${guestSlug}`,
        "1",
      );
    } else {
      window.sessionStorage.removeItem(`${ENVELOPE_SESSION_PREFIX}${guestSlug}`);
    }
  } catch {
    // Ignore sessionStorage restrictions
  }
}
