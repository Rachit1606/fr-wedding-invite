import type { RsvpSubmissionPayload } from "@/types";

export interface GoogleFormsSyncResult {
  status: "synced" | "skipped_unconfigured" | "failed";
  reason?: string;
}

export interface IRsvpSyncService {
  submitRsvp(
    payload: RsvpSubmissionPayload,
    confirmationCode: string,
  ): Promise<GoogleFormsSyncResult>;
}

interface GoogleFormFieldMapping {
  confirmationCode?: string;
  guestCode?: string;
  guestName?: string;
  eventsSummary?: string;
  maxGuests?: string;
}

function readEnvMapping(): {
  actionUrl?: string;
  fields: GoogleFormFieldMapping;
} {
  return {
    actionUrl: process.env.GOOGLE_FORM_ACTION_URL?.trim() || undefined,
    fields: {
      confirmationCode:
        process.env.GOOGLE_FORM_ENTRY_CONFIRMATION_CODE?.trim() || undefined,
      guestCode: process.env.GOOGLE_FORM_ENTRY_GUEST_CODE?.trim() || undefined,
      guestName: process.env.GOOGLE_FORM_ENTRY_GUEST_NAME?.trim() || undefined,
      eventsSummary:
        process.env.GOOGLE_FORM_ENTRY_EVENTS_SUMMARY?.trim() || undefined,
      maxGuests: process.env.GOOGLE_FORM_ENTRY_MAX_GUESTS?.trim() || undefined,
    },
  };
}

function validateGoogleFormActionUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol !== "https:" ||
      parsed.hostname !== "docs.google.com" ||
      !parsed.pathname.startsWith("/forms/") ||
      !parsed.pathname.endsWith("/formResponse")
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function buildGoogleFormParams(
  payload: RsvpSubmissionPayload,
  confirmationCode: string,
  fields: GoogleFormFieldMapping,
): URLSearchParams {
  const params = new URLSearchParams();

  const eventsSummary = payload.eventDecisions
    .map((d) =>
      d.status === "attending"
        ? `${d.eventTitle}: Attending (${d.guestCount})`
        : `${d.eventTitle}: Unable`,
    )
    .join(" | ");

  const maxAttendingGuests = payload.eventDecisions.reduce(
    (max, d) => (d.status === "attending" ? Math.max(max, d.guestCount) : max),
    0,
  );

  const appendIfConfigured = (entryKey: string | undefined, value: string) => {
    if (!entryKey) {
      return;
    }
    const normalizedKey = entryKey.startsWith("entry.")
      ? entryKey
      : `entry.${entryKey}`;
    params.append(normalizedKey, value);
  };

  appendIfConfigured(fields.confirmationCode, confirmationCode);
  appendIfConfigured(fields.guestCode, payload.guestSlug);
  appendIfConfigured(fields.guestName, payload.guestDisplayName);
  appendIfConfigured(fields.eventsSummary, eventsSummary);
  appendIfConfigured(fields.maxGuests, String(maxAttendingGuests));

  return params;
}

/**
 * Server-side Google Forms adapter (Single Responsibility).
 * Relays validated RSVP headcounts directly to Google Forms `/formResponse`
 * so Google Sheets records responses while keeping RBAC and UI fully custom.
 */
export class GoogleFormsRsvpService implements IRsvpSyncService {
  async submitRsvp(
    payload: RsvpSubmissionPayload,
    confirmationCode: string,
  ): Promise<GoogleFormsSyncResult> {
    const { actionUrl, fields } = readEnvMapping();
    if (!actionUrl) {
      return { status: "skipped_unconfigured" };
    }

    const validatedUrl = validateGoogleFormActionUrl(actionUrl);
    if (!validatedUrl) {
      return {
        status: "failed",
        reason:
          "GOOGLE_FORM_ACTION_URL must be an https://docs.google.com/forms/.../formResponse URL.",
      };
    }

    const bodyParams = buildGoogleFormParams(payload, confirmationCode, fields);
    if (Array.from(bodyParams.keys()).length === 0) {
      return {
        status: "failed",
        reason:
          "No GOOGLE_FORM_ENTRY_* field mappings are configured in environment variables.",
      };
    }

    try {
      const response = await fetch(validatedUrl.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: bodyParams.toString(),
        redirect: "manual",
      });

      if (response.status >= 200 && response.status < 300) {
        return { status: "synced" };
      }

      if (response.status >= 300 && response.status < 400) {
        return {
          status: "failed",
          reason:
            "Google Forms redirected to login. Disable 'Limit to 1 response' and verified email collection in Form Settings.",
        };
      }

      return {
        status: "failed",
        reason: `Google Forms returned HTTP ${response.status}. Verify entry.<id> field mappings and required fields.`,
      };
    } catch {
      return {
        status: "failed",
        reason: "Unable to reach Google Forms endpoint from the server.",
      };
    }
  }
}

export const defaultGoogleFormsRsvpService = new GoogleFormsRsvpService();
