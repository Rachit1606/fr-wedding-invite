import { NextResponse } from "next/server";
import { JsonGuestRepository } from "@/lib/repositories/jsonGuestRepository";
import { defaultGoogleFormsRsvpService } from "@/lib/services/googleFormsService";
import type { RsvpApiResponse, RsvpSubmissionPayload } from "@/types";

const guestRepository = new JsonGuestRepository();
const MAX_PARTY_SIZE = 10;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<RsvpSubmissionPayload>;

    if (!body.guestSlug || typeof body.guestSlug !== "string") {
      return NextResponse.json<RsvpApiResponse>(
        {
          success: false,
          message: "Missing guest invitation identifier.",
          errors: ["guestSlug is required."],
        },
        { status: 400 },
      );
    }

    const guest = await guestRepository.findBySlug(body.guestSlug);
    if (!guest) {
      return NextResponse.json<RsvpApiResponse>(
        {
          success: false,
          message: "Invitation token could not be verified.",
          errors: ["Unknown guestSlug."],
        },
        { status: 404 },
      );
    }

    const decisions = Array.isArray(body.eventDecisions)
      ? body.eventDecisions
      : [];

    if (decisions.length === 0) {
      return NextResponse.json<RsvpApiResponse>(
        {
          success: false,
          message: "Please select attendance for at least one invited event.",
          errors: ["eventDecisions cannot be empty."],
        },
        { status: 400 },
      );
    }

    const allowedEvents = new Set(guest.invitedEventIds);
    for (const decision of decisions) {
      if (!allowedEvents.has(decision.eventId)) {
        return NextResponse.json<RsvpApiResponse>(
          {
            success: false,
            message: "Unauthorized event selection detected.",
            errors: [
              `Guest ${guest.slug} is not invited to event "${decision.eventId}".`,
            ],
          },
          { status: 403 },
        );
      }

      if (
        decision.status === "attending" &&
        (decision.guestCount < 1 || decision.guestCount > MAX_PARTY_SIZE)
      ) {
        return NextResponse.json<RsvpApiResponse>(
          {
            success: false,
            message: `Party size per event must be between 1 and ${MAX_PARTY_SIZE}.`,
            errors: [`Invalid guestCount for ${decision.eventId}.`],
          },
          { status: 400 },
        );
      }
    }

    const shortCode = guest.slug
      .replace(/[^a-z0-9]/gi, "")
      .slice(0, 6)
      .toUpperCase();
    const timestampSuffix = Date.now().toString(36).slice(-4).toUpperCase();
    const confirmationCode = `FR27-${shortCode}-${timestampSuffix}`;

    const normalizedPayload: RsvpSubmissionPayload = {
      guestSlug: guest.slug,
      guestDisplayName: guest.displayName,
      eventDecisions: decisions,
      submittedAtIso: body.submittedAtIso ?? new Date().toISOString(),
    };

    const syncResult = await defaultGoogleFormsRsvpService.submitRsvp(
      normalizedPayload,
      confirmationCode,
    );

    if (syncResult.status === "failed") {
      return NextResponse.json<RsvpApiResponse>(
        {
          success: false,
          syncedToGoogleForms: false,
          message:
            syncResult.reason ??
            "Could not sync RSVP with Google Forms. Please try again.",
          errors: syncResult.reason ? [syncResult.reason] : undefined,
        },
        { status: 502 },
      );
    }

    return NextResponse.json<RsvpApiResponse>({
      success: true,
      confirmationCode,
      syncedToGoogleForms: syncResult.status === "synced",
      message: `RSVP recorded for ${guest.displayName}.`,
      receivedAtIso: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json<RsvpApiResponse>(
      {
        success: false,
        message: "Malformed RSVP request payload.",
      },
      { status: 400 },
    );
  }
}
