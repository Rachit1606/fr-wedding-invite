export type RsvpAttendanceStatus = "attending" | "declined" | "pending";

export interface EventRsvpDecision {
  eventId: string;
  eventTitle: string;
  status: RsvpAttendanceStatus;
  guestCount: number;
}

export interface RsvpSubmissionPayload {
  guestSlug: string;
  guestDisplayName: string;
  eventDecisions: EventRsvpDecision[];
  submittedAtIso: string;
}

export interface StoredRsvpReceipt extends RsvpSubmissionPayload {
  confirmationCode: string;
}

export interface RsvpApiResponse {
  success: boolean;
  confirmationCode?: string;
  syncedToGoogleForms?: boolean;
  message: string;
  receivedAtIso?: string;
  errors?: string[];
}
