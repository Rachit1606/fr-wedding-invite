"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { CouplePhotoMoment, FrameStyle } from "@/types";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { DoodleSticker } from "@/components/ui/WeddingDoodles";
import { CartoonCouple } from "@/components/characters/CartoonCouple";

export interface CoupleGalleryProps {
  photos: CouplePhotoMoment[];
  coupleLabel: string;
}

const FRAME_CLASSES: Record<FrameStyle, string> = {
  arch: "rounded-t-[140px] rounded-b-2xl border-2 border-gold/55 bg-ivory p-2.5",
  polaroid: "rounded-2xl border border-gold/45 bg-white p-3 pb-4 shadow-md",
  stamp:
    "rounded-2xl border-2 border-dashed border-gold/65 bg-parchment/70 p-2.5",
};

/**
 * Scrapbook gallery combining couple photos (`public/images/couple/`)
 * with hand-drawn Indian wedding doodle stickers and a click-to-zoom lightbox.
 */
export function CoupleGallery({ photos, coupleLabel }: CoupleGalleryProps) {
  const [activePhoto, setActivePhoto] = useState<CouplePhotoMoment | null>(
    null,
  );

  useEffect(() => {
    if (!activePhoto) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePhoto(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhoto]);

  if (photos.length === 0) {
    return null;
  }

  return (
    <section id="moments" className="scroll-mt-24 space-y-6">
      <div className="text-center">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-crimson uppercase">
          Scrapbook &amp; Illustrated Doodles
        </p>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Moments with {coupleLabel}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted">
          Favorite chapters from our journey together—framed with hand-drawn
          celebration doodles ahead of Kapurthala.
        </p>
        <OrnamentalDivider className="mt-4" />

        {/* Cartoon couple stepping forward to introduce the gallery */}
        <div
          className="mt-4 flex items-end justify-center gap-5"
          aria-hidden="true"
        >
          <CartoonCouple
            character="rachit"
            pose="step-forward"
            size="sm"
            animated
            speechBubble={"Our Story 📸"}
          />
          <CartoonCouple
            character="freya"
            pose="step-forward"
            size="sm"
            animated
            speechBubble={"In pictures! 🌸"}
          />
        </div>
      </div>

      {/* Scrapbook Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <figure
            key={photo.id}
            className={`group relative flex flex-col transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${photo.tiltClass} ${FRAME_CLASSES[photo.frameStyle]}`}
          >
            {/* Floating Doodle Sticker */}
            <div className="pointer-events-none absolute -top-4 -right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/55 bg-ivory text-crimson shadow-sm transition-transform duration-300 group-hover:scale-110">
              <DoodleSticker doodleKey={photo.doodleKey} />
            </div>

            <button
              type="button"
              onClick={() => setActivePhoto(photo)}
              aria-label={`View larger photo: ${photo.title}`}
              className={`relative aspect-[4/5] w-full overflow-hidden bg-parchment focus-visible:ring-2 focus-visible:ring-crimson focus-visible:outline-none cursor-pointer ${
                photo.frameStyle === "arch"
                  ? "rounded-t-[130px] rounded-b-xl"
                  : "rounded-xl"
              }`}
            >
              <Image
                src={photo.imageSrc}
                alt={photo.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>

            <figcaption className="mt-3 px-1 text-center">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-crimson uppercase">
                {photo.dateLabel} · {photo.locationLabel}
              </p>
              <h3 className="mt-0.5 font-serif text-lg font-semibold text-ink">
                {photo.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {photo.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-gold/60 bg-ivory p-4 shadow-2xl sm:p-6"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gold/55 bg-ivory text-sm font-semibold text-ink transition hover:bg-crimson hover:text-ivory cursor-pointer"
            >
              ✕
            </button>

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-parchment">
              <Image
                src={activePhoto.imageSrc}
                alt={activePhoto.imageAlt}
                fill
                priority
                sizes="(max-width: 640px) 92vw, 512px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-crimson uppercase">
                  {activePhoto.dateLabel} · {activePhoto.locationLabel}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="shrink-0 text-crimson">
                <DoodleSticker doodleKey={activePhoto.doodleKey} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
