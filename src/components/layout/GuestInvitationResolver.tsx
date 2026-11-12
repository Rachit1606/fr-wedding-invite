import {
  defaultInvitationService,
  resolveGuestInvitationCached,
} from "@/lib/services/invitationService";
import { AccessGate } from "@/components/layout/AccessGate";
import { InvitationExperience } from "@/components/layout/InvitationExperience";

export interface GuestInvitationResolverProps {
  guestSlugPromise: Promise<string | undefined>;
}

/**
 * Async Server Component rendered inside `<Suspense>` so Next.js 16 Cache
 * Components preserves a static App Shell while streaming guest-scoped data.
 * Enforces RBAC filtering before any props cross the Client boundary.
 */
export async function GuestInvitationResolver({
  guestSlugPromise,
}: GuestInvitationResolverProps) {
  const guestSlug = await guestSlugPromise;
  const context = await resolveGuestInvitationCached(guestSlug);

  if (!context) {
    const wedding = await defaultInvitationService.getWeddingMetadata();

    return <AccessGate wedding={wedding} invalidToken={guestSlug} />;
  }

  return <InvitationExperience context={context} />;
}

export function InvitationLoadingFallback() {
  return (
    <main className="bg-silk-backdrop flex min-h-screen flex-col items-center justify-center px-4 text-ivory">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-16 w-16 animate-pulse items-center justify-center rounded-full border border-gold/60 bg-crimson font-serif text-lg font-semibold text-gold-light">
          F &amp; R
        </div>
        <p className="font-serif text-xl tracking-wide text-gold-light">
          Preparing your royal invitation...
        </p>
      </div>
    </main>
  );
}
