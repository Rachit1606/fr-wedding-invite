import type { FamilySectionDetails } from "@/types";
import {
  OrnamentalDivider,
  RoyalCornerFiligree,
} from "@/components/ui/OrnamentalDivider";

export interface FamilyBlessingsSectionProps {
  familySection?: FamilySectionDetails;
}

export function FamilyBlessingsSection({
  familySection,
}: FamilyBlessingsSectionProps) {
  const eyebrow = familySection?.eyebrow ?? "With love & gratitude";
  const heading = familySection?.heading ?? "A family becomes a celebration.";
  const body =
    familySection?.body ??
    "Surrounded by elders, parents and everyone we hold dear, we open our home and our hearts for three unforgettable days.";
  const familyCard = familySection?.familyCard ?? {
    title: "The Khanna Family",
    grandparents: "Mr. Ramesh Chander Khanna & Late Mrs. Saroj Lata",
    maternalGrandparents: "Mr. Raj Kumar Manocha & Mrs. Swarn Kanta",
    parents: "Mrs. Anita Khanna & Mr. Vikas Khanna",
  };

  return (
    <section id="family" className="scroll-mt-24 space-y-6">
      <div className="text-center">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-crimson uppercase">
          ✦ {eyebrow} ✦
        </p>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {body}
        </p>
        <OrnamentalDivider className="mt-4" />
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-ivory/65 px-6 py-8 shadow-[0_18px_44px_rgba(74,12,24,0.06)] backdrop-blur-sm sm:px-10 sm:py-10">
        <RoyalCornerFiligree position="top-left" />
        <RoyalCornerFiligree position="top-right" />
        <RoyalCornerFiligree position="bottom-left" />
        <RoyalCornerFiligree position="bottom-right" />

        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2 text-gold">
            <span className="text-xs">✦</span>
            <span className="text-base">❦</span>
            <span className="text-xs">✦</span>
          </div>

          <h3 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            {familyCard.title}
          </h3>
          <p className="mt-1 text-xs tracking-[0.18em] text-ink-muted uppercase">
            Hosts &amp; Family · Kapurthala
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Grandparents Block */}
            <div className="rounded-2xl border border-gold/35 bg-parchment/65 p-5 text-center transition hover:border-gold/60">
              <span className="inline-block rounded-full border border-gold/50 bg-ivory px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-crimson uppercase">
                Dadda · Daddi
              </span>
              <p className="mt-3 font-serif text-lg font-medium text-ink">
                {familyCard.grandparents} ❧
              </p>
              <p className="mt-1 text-xs italic text-ink-muted">
                Unka aashirwad hamesha hamare saath hai
              </p>
            </div>

            {/* Maternal Grandparents Block */}
            <div className="rounded-2xl border border-gold/35 bg-parchment/65 p-5 text-center transition hover:border-gold/60">
              <span className="inline-block rounded-full border border-gold/50 bg-ivory px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-crimson uppercase">
                Nanna · Nanni
              </span>
              <p className="mt-3 font-serif text-lg font-medium text-ink">
                {familyCard.maternalGrandparents} ❧
              </p>
              <p className="mt-1 text-xs italic text-ink-muted">
                Unka aashirwad hamesha hamare saath hai
              </p>
            </div>

            {/* Parents Block */}
            <div className="rounded-2xl border border-gold/35 bg-parchment/65 p-5 text-center transition hover:border-gold/60">
              <span className="inline-block rounded-full border border-gold/50 bg-ivory px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-crimson uppercase">
                Maa · Papa
              </span>
              <p className="mt-3 font-serif text-lg font-medium text-ink">
                {familyCard.parents}
              </p>
              <p className="mt-1 text-xs italic text-ink-muted">
                Sabhi pyaare mehmaanon ka dil se swagat karte hue
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
