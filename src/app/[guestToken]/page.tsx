import { Suspense } from "react";
import type { Metadata } from "next";
import { resolveGuestInvitationCached } from "@/lib/services/invitationService";
import { parseGuestCodeFromPathSegment } from "@/lib/utils/guestCode";
import {
  GuestInvitationResolver,
  InvitationLoadingFallback,
} from "@/components/layout/GuestInvitationResolver";

/**
 * Supports path-based share links such as `/guest_code=acdbsfs` or `/acdbsfs`,
 * falling back cleanly to the private Access Gate when no matching code exists.
 */
export async function generateMetadata({
  params,
}: PageProps<"/[guestToken]">): Promise<Metadata> {
  const { guestToken } = await params;
  const code = parseGuestCodeFromPathSegment(guestToken);
  const context = await resolveGuestInvitationCached(code);

  if (!context) {
    return {
      title: "Private Wedding Invitation · Rachit Khanna & Freya Jayant Vora",
      description:
        "Enter your personal guest code to view Rachit Khanna & Freya Jayant Vora's wedding invitation.",
    };
  }

  const isBride = context.guest.side === "bride";
  const primaryName = isBride
    ? context.wedding.coupleNames.brideFullName
    : context.wedding.coupleNames.groomFullName;
  const secondaryName = isBride
    ? context.wedding.coupleNames.groomFullName
    : context.wedding.coupleNames.brideFullName;

  return {
    title: `${context.guest.displayName} · Invitation to ${primaryName} & ${secondaryName}'s Wedding`,
    description: `Personalized wedding itinerary (${context.events.length} ${
      context.events.length === 1 ? "function" : "functions"
    }) for ${context.guest.displayName} in ${context.wedding.city}.`,
  };
}

export default function GuestTokenPathPage({
  params,
}: PageProps<"/[guestToken]">) {
  const guestSlugPromise = params.then((resolved) =>
    parseGuestCodeFromPathSegment(resolved.guestToken),
  );

  return (
    <Suspense fallback={<InvitationLoadingFallback />}>
      <GuestInvitationResolver guestSlugPromise={guestSlugPromise} />
    </Suspense>
  );
}
