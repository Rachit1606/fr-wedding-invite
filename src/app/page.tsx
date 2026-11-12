import { Suspense } from "react";
import type { Metadata } from "next";
import { resolveGuestInvitationCached } from "@/lib/services/invitationService";
import { parseGuestCodeFromSearchParams } from "@/lib/utils/guestCode";
import {
  GuestInvitationResolver,
  InvitationLoadingFallback,
} from "@/components/layout/GuestInvitationResolver";

export async function generateMetadata({
  searchParams,
}: PageProps<"/">): Promise<Metadata> {
  const slug = parseGuestCodeFromSearchParams(await searchParams);
  const context = await resolveGuestInvitationCached(slug);

  if (!context) {
    return {
      title: "Rachit Khanna & Freya Jayant Vora · Royal Wedding Invitation (Feb 9–11, 2027)",
      description:
        "Enter your personalized guest code to celebrate Rachit Khanna & Freya Jayant Vora in Kapurthala, Punjab.",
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

export default function HomePage({ searchParams }: PageProps<"/">) {
  const guestSlugPromise = searchParams.then(parseGuestCodeFromSearchParams);

  return (
    <Suspense fallback={<InvitationLoadingFallback />}>
      <GuestInvitationResolver guestSlugPromise={guestSlugPromise} />
    </Suspense>
  );
}
