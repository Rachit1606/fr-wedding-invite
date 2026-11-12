import { Suspense } from "react";
import type { Metadata } from "next";
import { resolveGuestInvitationCached } from "@/lib/services/invitationService";
import { parseGuestCodeFromPathSegment } from "@/lib/utils/guestCode";
import {
  GuestInvitationResolver,
  InvitationLoadingFallback,
} from "@/components/layout/GuestInvitationResolver";

export async function generateMetadata({
  params,
}: PageProps<"/invite/[guestId]">): Promise<Metadata> {
  const { guestId } = await params;
  const code = parseGuestCodeFromPathSegment(guestId);
  const context = await resolveGuestInvitationCached(code);

  if (!context) {
    return {
      title: "Private Wedding Invitation · Rachit Khanna & Freya Jayant Vora",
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
    description: `Personalized wedding schedule for ${context.guest.displayName} (${context.wedding.dateRangeLabel}).`,
  };
}

export default function InviteSlugPage({
  params,
}: PageProps<"/invite/[guestId]">) {
  const guestSlugPromise = params.then((resolved) =>
    parseGuestCodeFromPathSegment(resolved.guestId),
  );

  return (
    <Suspense fallback={<InvitationLoadingFallback />}>
      <GuestInvitationResolver guestSlugPromise={guestSlugPromise} />
    </Suspense>
  );
}
