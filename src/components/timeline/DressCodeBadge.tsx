import type { DressCodeGuideline } from "@/types";

export interface DressCodeBadgeProps {
  dressCode: DressCodeGuideline;
}

export function DressCodeBadge({ dressCode }: DressCodeBadgeProps) {
  return (
    <div className="rounded-xl border border-gold/35 bg-ivory/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-crimson uppercase">
            Dress Code Guideline
          </p>
          <h4 className="mt-0.5 font-serif text-lg font-semibold text-ink">
            {dressCode.themeTitle}
          </h4>
        </div>

        {/* Palette Swatches */}
        <div
          className="flex items-center gap-2"
          aria-label="Recommended attire color palette"
        >
          {dressCode.swatches.map((swatch) => (
            <div key={swatch.name} className="group relative flex flex-col items-center">
              <span
                className="h-6 w-6 rounded-full border border-black/15 shadow-xs transition-transform group-hover:scale-110"
                style={{ backgroundColor: swatch.hex }}
                title={swatch.name}
              />
              <span className="mt-1 hidden text-[10px] text-ink-muted sm:block">
                {swatch.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {dressCode.summary}
      </p>

      <div className="mt-3 grid gap-2 border-t border-gold/20 pt-3 text-xs sm:grid-cols-2">
        <div>
          <span className="font-semibold text-ink">Women: </span>
          <span className="text-ink-muted">{dressCode.womensAttire}</span>
        </div>
        <div>
          <span className="font-semibold text-ink">Men: </span>
          <span className="text-ink-muted">{dressCode.mensAttire}</span>
        </div>
      </div>
    </div>
  );
}
