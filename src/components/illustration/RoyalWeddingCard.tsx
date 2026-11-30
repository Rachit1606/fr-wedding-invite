"use client";

import { useState, useId, useTransition } from "react";
import Image from "next/image";

export interface RoyalWeddingCardProps {
  coupleTitle?: string;
  coupleSubtitle?: string;
  dateVenueLabel?: string;
  className?: string;
  compact?: boolean;
  availablePhotos?: string[];
  initialMode?: "photo" | "art";
}

interface BurstPetal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  color: "crimson" | "gold" | "rose";
  size: number;
  rotation: number;
}

const DEFAULT_COUPLE_PHOTOS = [
  "/images/couple/DSCF4823.jpg",
  "/images/couple/DSCF4587.jpg",
  "/images/couple/DSCF4686.jpg",
  "/images/couple/DSCF4878.jpg",
  "/images/couple/DSCF5067.jpg",
  "/images/couple/DSCF4815.jpg",
];

/**
 * RoyalAnimatedWeddingCard
 * Inspired by traditional Indian royal wedding invitations:
 * - Real couple photoshoot portraits with royal golden filigree and lantern overlay
 * - Watercolor floral canopy option with hanging vintage brass lanterns
 * - Floating celebratory flower petals (phoolon ki barish) and golden fairy sparkles
 * - Interactive petal shower button, photo switcher, and motion controls
 */
export function RoyalWeddingCard({
  coupleTitle = "Rachit & Freya",
  coupleSubtitle = "Rachit Khanna & Freya Jayant Vora",
  dateVenueLabel = "09 Feb (Tue) · 10 Feb (Wed) · 11 Feb (Thu) — 2027 • Kapurthala, Punjab",
  className = "",
  compact = false,
  availablePhotos,
  initialMode = "photo",
}: RoyalWeddingCardProps) {
  const [cardMode, setCardMode] = useState<"photo" | "art">(initialMode);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [burstPetals, setBurstPetals] = useState<BurstPetal[]>([]);
  const [, startTransition] = useTransition();
  const idPrefix = useId().replace(/:/g, "");

  const photos =
    availablePhotos && availablePhotos.length > 0
      ? availablePhotos
      : DEFAULT_COUPLE_PHOTOS;

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const handleShowerPetals = () => {
    const newPetals: BurstPetal[] = Array.from({ length: 14 }).map((_, index) => ({
      id: Date.now() + index,
      x: Math.floor(Math.random() * 88) + 6,
      delay: Math.random() * 0.4,
      duration: 3.5 + Math.random() * 2,
      color: index % 3 === 0 ? "gold" : index % 3 === 1 ? "crimson" : "rose",
      size: 14 + Math.floor(Math.random() * 12),
      rotation: Math.floor(Math.random() * 360),
    }));

    startTransition(() => {
      setBurstPetals((prev) => [...prev.slice(-10), ...newPetals]);
    });

    window.setTimeout(() => {
      setBurstPetals((prev) => prev.filter((p) => !newPetals.some((np) => np.id === p.id)));
    }, 6000);
  };

  const bgGradId = `${idPrefix}-bg`;
  const goldGradId = `${idPrefix}-gold`;
  const redGradId = `${idPrefix}-red`;
  const archGradId = `${idPrefix}-arch`;
  const lanternGlowId = `${idPrefix}-glow`;

  return (
    <div
      className={`relative mx-auto flex flex-col items-center overflow-hidden rounded-3xl border-2 border-gold/60 bg-[#FAF4E8] shadow-[0_24px_60px_rgba(40,10,18,0.18)] transition-all ${
        compact ? "max-w-md p-3 sm:p-5" : "max-w-xl p-4 sm:p-7"
      } ${className}`}
    >
      {/* Top Controls: Auspicious Inscription & View Mode Toggle */}
      <div className="z-10 mb-3 flex flex-wrap items-center justify-between gap-2 w-full px-1">
        <span className="font-serif text-[11px] font-semibold tracking-[0.24em] text-crimson/90 uppercase sm:text-xs">
          || Shree Ganeshaya Namah ||
        </span>

        {/* View Mode Toggle: Real Photos vs Watercolor Art */}
        <div className="inline-flex items-center rounded-full border border-gold/45 bg-ivory/95 p-0.5 shadow-xs">
          <button
            type="button"
            onClick={() => setCardMode("photo")}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
              cardMode === "photo"
                ? "border border-crimson/30 bg-crimson text-ivory shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            📷 Photo Portrait ({photoIndex + 1}/{photos.length})
          </button>
          <button
            type="button"
            onClick={() => setCardMode("art")}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
              cardMode === "art"
                ? "border border-crimson/30 bg-crimson text-ivory shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            🎨 Illustrated Keepsake
          </button>
        </div>
      </div>

      {/* Main Artwork Stage */}
      <div className="relative aspect-[4/5.1] w-full overflow-hidden rounded-2xl border border-gold/45 bg-[#FCF8F2] shadow-inner">
        {cardMode === "photo" ? (
          <div className="relative h-full w-full overflow-hidden bg-parchment">
            <Image
              src={photos[photoIndex]}
              alt={`Rachit and Freya portrait ${photoIndex + 1}`}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 560px"
              className="object-cover transition-opacity duration-500"
            />

            {/* Gradient Overlays for contrast & elegance */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

            {/* Top Inscription overlay */}
            <div className="pointer-events-none absolute inset-x-0 top-3 text-center sm:top-4">
              <span className="font-serif text-[10px] font-semibold tracking-[0.28em] text-[#F9E8B8] uppercase drop-shadow-md sm:text-[11px]">
                || Shree Ganeshaya Namah ||
              </span>
            </div>

            {/* Hanging Lanterns Overlay */}
            {animationsEnabled && (
              <>
                <div
                  className="pointer-events-none absolute top-0 left-3 h-14 w-7 animate-lantern-1 sm:left-5 sm:h-18 sm:w-8"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 48" className="h-full w-full text-gold drop-shadow-md">
                    <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                    <path d="M 6 24 Q 12 18 18 24 Z" fill="currentColor" />
                    <rect x="7" y="24" width="10" height="14" rx="2" fill="#2A141A" stroke="currentColor" strokeWidth="1" />
                    <circle cx="12" cy="31" r="3" fill="#FFDC66" className="animate-candle-glow" />
                    <path d="M 8 38 L 12 44 L 16 38 Z" fill="currentColor" />
                  </svg>
                </div>
                <div
                  className="pointer-events-none absolute top-0 right-3 h-14 w-7 animate-lantern-4 sm:right-5 sm:h-18 sm:w-8"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 48" className="h-full w-full text-gold drop-shadow-md">
                    <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                    <path d="M 6 24 Q 12 18 18 24 Z" fill="currentColor" />
                    <rect x="7" y="24" width="10" height="14" rx="2" fill="#2A141A" stroke="currentColor" strokeWidth="1" />
                    <circle cx="12" cy="31" r="3" fill="#FFDC66" className="animate-candle-glow" />
                    <path d="M 8 38 L 12 44 L 16 38 Z" fill="currentColor" />
                  </svg>
                </div>
              </>
            )}

            {/* Next / Previous Photo arrows */}
            {photos.length > 1 && (
              <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-auto sm:inset-x-3">
                <button
                  type="button"
                  onClick={handlePrevPhoto}
                  aria-label="Previous couple photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition hover:bg-black/80 hover:scale-110 active:scale-95 cursor-pointer shadow-md sm:h-9 sm:w-9"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNextPhoto}
                  aria-label="Next couple photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition hover:bg-black/80 hover:scale-110 active:scale-95 cursor-pointer shadow-md sm:h-9 sm:w-9"
                >
                  ›
                </button>
              </div>
            )}

            {/* Bottom Caption Overlay */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 text-center text-ivory drop-shadow-md sm:bottom-6 sm:inset-x-6">
              <p className="font-script text-3xl sm:text-5xl text-[#F9E8B8] leading-tight">
                {coupleTitle}
              </p>
              <p className="mt-1 font-serif text-xs tracking-[0.2em] text-ivory/95 uppercase sm:text-sm">
                {coupleSubtitle}
              </p>
              <p className="mt-1 font-serif text-[11px] tracking-wider text-[#F9E8B8]/90 sm:text-xs">
                {dateVenueLabel}
              </p>

              {/* Dot Indicators */}
              {photos.length > 1 && (
                <div className="pointer-events-auto mt-2.5 flex items-center justify-center gap-1.5">
                  {photos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`Go to photo ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === photoIndex
                          ? "w-5 bg-[#F9E8B8]"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Vintage Double Gold Filigree Borders */}
            <div className="pointer-events-none absolute inset-2 rounded-xl border border-gold/75" />
            <div className="pointer-events-none absolute inset-3 rounded-lg border border-dashed border-gold/45" />
          </div>
        ) : (
          <svg
          viewBox="0 0 600 760"
          className="h-full w-full select-none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Hand-painted Indian wedding invitation card for Freya and Rachit featuring hanging lanterns, floral archway, and royal couple in traditional attire"
          role="img"
        >
          <defs>
            {/* Soft Warm Watercolor Backdrop Gradient */}
            <radialGradient id={bgGradId} cx="50%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="50%" stopColor="#FAF2E3" />
              <stop offset="85%" stopColor="#F4E6CF" />
              <stop offset="100%" stopColor="#EAD8BE" />
            </radialGradient>

            {/* Regal Antique Gold Gradient */}
            <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F9E8B8" />
              <stop offset="45%" stopColor="#D4A745" />
              <stop offset="80%" stopColor="#AA7E24" />
              <stop offset="100%" stopColor="#7F5B12" />
            </linearGradient>

            {/* Royal Crimson-Maroon Bridal Gradient */}
            <linearGradient id={redGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9C1E32" />
              <stop offset="45%" stopColor="#771324" />
              <stop offset="100%" stopColor="#480812" />
            </linearGradient>

            {/* Ethereal Palace Arch Shadow */}
            <linearGradient id={archGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E9D5BD" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#E3CEB4" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#D5BEA1" stopOpacity="0.05" />
            </linearGradient>

            {/* Warm Candlelight Lantern Glow */}
            <radialGradient id={lanternGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF3B8" stopOpacity="1" />
              <stop offset="40%" stopColor="#F9C348" stopOpacity="0.85" />
              <stop offset="80%" stopColor="#E58D20" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C86A0F" stopOpacity="0" />
            </radialGradient>

            {/* Reusable Petal Shapes */}
            <g id={`${idPrefix}-petal-rose`}>
              <path
                d="M0 0 C-6 -8, -10 -20, 0 -26 C10 -20, 6 -8, 0 0 Z"
                fill="#8F1D2C"
                opacity="0.85"
              />
            </g>
            <g id={`${idPrefix}-petal-marigold`}>
              <path
                d="M0 0 C-5 -6, -8 -16, 0 -22 C8 -16, 5 -6, 0 0 Z"
                fill="#E89818"
                opacity="0.9"
              />
            </g>
          </defs>

          {/* Background Canvas */}
          <rect width="600" height="760" fill={`url(#${bgGradId})`} />

          {/* Palace Watercolor Backdrop (Haveli Arches & Mandap Silhouette) */}
          <g opacity="0.42">
            {/* Center Palace Dome */}
            <path
              d="M300 120 C320 85 345 75 300 48 C255 75 280 85 300 120 Z"
              fill={`url(#${goldGradId})`}
              opacity="0.4"
            />
            <path
              d="M300 120 C350 145 365 185 365 240 H235 C235 185 250 145 300 120 Z"
              fill={`url(#${archGradId})`}
            />

            {/* Scalloped Mughal Grand Archway */}
            <path
              d="M 120 480 V 270 
                 C 120 220, 160 185, 205 185 
                 C 225 185, 240 195, 250 205 
                 C 265 185, 285 175, 300 175 
                 C 315 175, 335 185, 350 205 
                 C 360 195, 375 185, 395 185 
                 C 440 185, 480 220, 480 270 
                 V 480 Z"
              fill={`url(#${archGradId})`}
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Palace Jharokha Pillars */}
            <rect x="120" y="270" width="16" height="210" fill={`url(#${goldGradId})`} opacity="0.3" />
            <rect x="464" y="270" width="16" height="210" fill={`url(#${goldGradId})`} opacity="0.3" />
            <rect x="180" y="310" width="10" height="170" fill={`url(#${goldGradId})`} opacity="0.2" />
            <rect x="410" y="310" width="10" height="170" fill={`url(#${goldGradId})`} opacity="0.2" />
          </g>

          {/* Invitation Calligraphy Inscription on Card */}
          <g textAnchor="middle">
            <text
              x="300"
              y="225"
              fill="#7A202E"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="10"
              fontWeight="600"
              letterSpacing="3.5"
            >
              YOU ARE JOYFULLY INVITED TO THE WEDDING OF
            </text>

            <text
              x="300"
              y="280"
              fill="#5A0F1D"
              fontFamily="var(--font-vibes), 'Great Vibes', cursive"
              fontSize="56"
              fontWeight="400"
            >
              {coupleTitle}
            </text>

            {/* Thin Ornamental Separator Line */}
            <path
              d="M 210 295 Q 300 300 390 295"
              fill="none"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.5"
            />
            <circle cx="300" cy="297.5" r="3.5" fill="#C8A253" />

            <text
              x="300"
              y="322"
              fill="#3A1B22"
              fontFamily="var(--font-cormorant), Georgia, serif"
              fontSize="15"
              fontWeight="600"
              letterSpacing="2.5"
            >
              {coupleSubtitle.toUpperCase()}
            </text>

            <text
              x="300"
              y="346"
              fill="#6A4549"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="11"
              fontWeight="500"
              letterSpacing="1.8"
            >
              {dateVenueLabel}
            </text>
          </g>

          {/* THE ROYAL COUPLE ILLUSTRATION (Rachit & Freya) */}
          {/* Standing together in front of the palace archway */}
          <g transform="translate(160, 360)">
            {/* Subtle Drop Shadow on Ground */}
            <ellipse cx="140" cy="360" rx="110" ry="14" fill="#3D121B" opacity="0.12" />

            {/* GROOM (Rachit Khanna) - Left Side */}
            <g transform="translate(45, 10)">
              {/* Gold Embroidered Juttis & Churidar */}
              <ellipse cx="48" cy="344" rx="14" ry="7" fill="#C89D3C" />
              <path d="M 44 345 Q 64 344 68 340 Q 64 348 44 345 Z" fill="#8E6A1B" />
              <path d="M 38 270 L 46 342 L 54 342 L 56 270 Z" fill="#F4E8D1" stroke="#D1BE9C" strokeWidth="1" />

              {/* Royal Cream Silk Sherwani Coat with Gold Zari Brocade */}
              <path
                d="M 25 105 
                   C 10 120, -2 155, 4 200 
                   C 8 235, 12 285, 18 315 
                   C 36 322, 64 322, 86 315 
                   C 90 285, 94 235, 96 200 
                   C 98 155, 88 120, 75 105 
                   Z"
                fill="#FCF7EB"
                stroke="#D6BA7E"
                strokeWidth="1.6"
              />

              {/* Sherwani Gold Floral Motifs & Center Gold Button Patti */}
              <path d="M 50 105 V 318" stroke="#C89D3C" strokeWidth="2.5" />
              {/* Buttons */}
              <circle cx="50" cy="120" r="2.5" fill="#8E6A1B" />
              <circle cx="50" cy="138" r="2.5" fill="#8E6A1B" />
              <circle cx="50" cy="156" r="2.5" fill="#8E6A1B" />
              <circle cx="50" cy="174" r="2.5" fill="#8E6A1B" />
              <circle cx="50" cy="192" r="2.5" fill="#8E6A1B" />
              <circle cx="50" cy="210" r="2.5" fill="#8E6A1B" />

              {/* Intricate Gold Damask Embroidery Patterns on Sherwani Body */}
              <g stroke="#C89D3C" strokeWidth="0.8" fill="none" opacity="0.65">
                <path d="M 24 160 Q 34 170 26 182 Q 18 170 24 160 Z" />
                <path d="M 76 160 Q 86 170 78 182 Q 70 170 76 160 Z" />
                <path d="M 30 220 Q 40 230 32 242 Q 24 230 30 220 Z" />
                <path d="M 70 220 Q 80 230 72 242 Q 64 230 70 220 Z" />
                <path d="M 28 270 Q 38 280 30 292 Q 22 280 28 270 Z" />
                <path d="M 72 270 Q 82 280 74 292 Q 66 280 72 270 Z" />
              </g>

              {/* Groom's Royal Crimson Dupatta / Stole Draped Over Shoulder */}
              <path
                d="M 20 106 
                   C 10 135, 4 190, 8 260 
                   C 10 305, 16 335, 22 342 
                   C 28 342, 34 320, 30 260 
                   C 26 200, 32 140, 34 110 
                   Z"
                fill={`url(#${redGradId})`}
                stroke="#C89D3C"
                strokeWidth="1.2"
              />
              {/* Gold gotta patti fringe at the bottom of the stole */}
              <line x1="12" y1="338" x2="28" y2="338" stroke="#F9E8B8" strokeWidth="2.5" />

              {/* Groom's Collar & Neck */}
              <path d="M 40 92 Q 50 96 60 92 V 106 H 40 Z" fill="#E8D1B5" />
              {/* Pearl & Emerald Wedding Mala / Necklace */}
              <path
                d="M 36 108 Q 50 148 64 108"
                fill="none"
                stroke="#FAF3DE"
                strokeWidth="2.5"
                strokeDasharray="3 3"
              />
              <circle cx="50" cy="136" r="4" fill="#0B5345" stroke="#D4A745" strokeWidth="1" />

              {/* Groom's Head & Face Silhouette */}
              <ellipse cx="50" cy="72" rx="16" ry="19" fill="#E8CFB0" />

              {/* Royal Crimson Red Safa (Punjabi/Rajasthani Turban) */}
              <g>
                {/* Turban Wrap Folds */}
                <path
                  d="M 30 70 
                     C 28 50, 36 34, 52 32 
                     C 68 34, 76 50, 72 70 
                     C 70 64, 32 64, 30 70 Z"
                  fill={`url(#${redGradId})`}
                />
                <path
                  d="M 28 64 
                     C 30 45, 48 40, 72 58 
                     C 74 66, 30 68, 28 64 Z"
                  fill="#8B192B"
                  stroke="#C89D3C"
                  strokeWidth="0.8"
                />
                <path
                  d="M 32 54 
                     C 38 38, 62 36, 70 50 
                     C 65 54, 36 56, 32 54 Z"
                  fill="#A82439"
                />
                {/* Safa Kalgi (Jeweled Feather Emblem at Top Center) */}
                <path d="M 50 36 Q 52 16 58 10 Q 54 22 52 36 Z" fill="#FDF3CE" stroke="#C89D3C" strokeWidth="0.8" />
                <circle cx="50" cy="38" r="3.5" fill="#D4A745" stroke="#771324" strokeWidth="1" />
                <circle cx="50" cy="38" r="1.5" fill="#2ECC71" />
              </g>
            </g>

            {/* BRIDE (Freya Jayant Vora) - Right Side */}
            <g transform="translate(125, 30)">
              {/* Royal Crimson Bridal Lehenga Skirt */}
              <path
                d="M 35 110 
                   C 15 155, -20 250, -25 320 
                   C 10 338, 95 338, 130 320 
                   C 125 250, 90 155, 70 110 
                   Z"
                fill={`url(#${redGradId})`}
                stroke="#C89D3C"
                strokeWidth="1.5"
              />

              {/* Heavy Multi-Tiered Gold Zari Hem Border (Gotta Patti) */}
              <path
                d="M -23 306 C 12 324, 93 324, 128 306 L 130 320 C 95 338, 10 338, -25 320 Z"
                fill={`url(#${goldGradId})`}
              />
              <path
                d="M -20 288 C 15 304, 90 304, 125 288 L 126 298 C 91 314, 16 314, -22 298 Z"
                fill="#8E6A1B"
              />
              {/* Scalloped Gold Embroidery Trim */}
              <path
                d="M -22 300 
                   Q -10 304 0 298 
                   Q 15 304 30 298 
                   Q 45 304 60 298 
                   Q 75 304 90 298 
                   Q 105 304 124 298"
                fill="none"
                stroke="#FFF2CD"
                strokeWidth="2"
              />

              {/* Intricate Gold Buttas & Jaal Embroidery across the Lehenga Skirt */}
              <g fill="#F9E8B8" stroke="#AA7E24" strokeWidth="0.6">
                <circle cx="12" cy="180" r="3.5" />
                <circle cx="48" cy="175" r="4" />
                <circle cx="85" cy="180" r="3.5" />
                <circle cx="-2" cy="235" r="4" />
                <circle cx="32" cy="225" r="4.5" />
                <circle cx="70" cy="225" r="4.5" />
                <circle cx="102" cy="235" r="4" />
                <circle cx="12" cy="275" r="4.5" />
                <circle cx="52" cy="270" r="5" />
                <circle cx="92" cy="275" r="4.5" />
              </g>

              {/* Bridal Crimson Choli (Blouse) */}
              <path
                d="M 32 68 
                   C 26 80, 24 95, 33 112 
                   C 48 116, 58 116, 73 112 
                   C 80 95, 78 80, 72 68 
                   Z"
                fill="#8B1729"
                stroke="#D4A745"
                strokeWidth="1.2"
              />

              {/* Delicate Gold Waistband Belt (Kamarbandh) */}
              <path d="M 32 110 Q 52 118 74 110" fill="none" stroke={`url(#${goldGradId})`} strokeWidth="3" />

              {/* Bride's Arms & Traditional Gold Bangles (Chooda & Kalire) */}
              {/* Left Arm */}
              <path d="M 28 72 C 14 90, 8 110, 2 135" fill="none" stroke="#E5C7A7" strokeWidth="9" strokeLinecap="round" />
              <rect x="0" y="112" width="6" height="20" rx="3" fill="#B32438" stroke="#D4A745" strokeWidth="1" />
              {/* Kalire Hanging Droplets */}
              <path d="M 2 132 L 0 148 M 4 132 L 4 152 M 6 132 L 8 147" stroke="#D4A745" strokeWidth="1.2" />

              {/* Right Arm touching Groom */}
              <path d="M 72 72 C 78 90, 78 110, 74 130" fill="none" stroke="#E5C7A7" strokeWidth="8" strokeLinecap="round" />
              <rect x="71" y="112" width="6" height="18" rx="3" fill="#B32438" stroke="#D4A745" strokeWidth="1" />

              {/* Royal Sheer Red Dupatta / Veil Draped Over Head & Flowing Down */}
              <path
                d="M 52 28 
                   C 30 28, 18 45, 14 78 
                   C 8 125, 4 210, -6 280 
                   C 6 270, 20 220, 24 160 
                   C 28 110, 36 65, 52 65 
                   C 68 65, 76 110, 80 160 
                   C 84 220, 98 270, 110 280 
                   C 100 210, 96 125, 90 78 
                   C 86 45, 74 28, 52 28 Z"
                fill="#AA1C30"
                fillOpacity="0.82"
                stroke={`url(#${goldGradId})`}
                strokeWidth="1.8"
              />

              {/* Scalloped Gold Gotta Border along the Veil Edge */}
              <path
                d="M 14 78 C 8 125, 4 210, -6 280"
                fill="none"
                stroke="#F9E8B8"
                strokeWidth="2.2"
                strokeDasharray="4 2"
              />
              <path
                d="M 90 78 C 96 125, 100 210, 110 280"
                fill="none"
                stroke="#F9E8B8"
                strokeWidth="2.2"
                strokeDasharray="4 2"
              />

              {/* Bride's Head & Traditional Bridal Ornaments */}
              <ellipse cx="52" cy="50" rx="14" ry="16" fill="#E8CFB0" />
              {/* Elegant Hair Bun (Juda) with Fresh Jasmine Gajra */}
              <ellipse cx="52" cy="46" rx="13" ry="12" fill="#2C181C" />
              <path
                d="M 40 44 Q 52 38 64 44"
                fill="none"
                stroke="#FFFEEA"
                strokeWidth="3.5"
                strokeDasharray="2 2"
              />

              {/* Gold Maang Tikka & Matha Patti on Forehead */}
              <path d="M 52 35 V 45" stroke="#D4A745" strokeWidth="1.2" />
              <circle cx="52" cy="46" r="2.5" fill="#D4A745" stroke="#771324" strokeWidth="0.8" />
              <circle cx="52" cy="46" r="1" fill="#FFF" />
              {/* Gold Jhumka Earrings */}
              <circle cx="38" cy="54" r="2.5" fill="#D4A745" />
              <path d="M 36 56 L 40 56 L 38 61 Z" fill="#D4A745" />
              <circle cx="66" cy="54" r="2.5" fill="#D4A745" />
              <path d="M 64 56 L 68 56 L 66 61 Z" fill="#D4A745" />

              {/* Royal Gold Bridal Choker & Rani Haar Necklace */}
              <path d="M 44 65 Q 52 70 60 65" fill="none" stroke="#D4A745" strokeWidth="3" />
              <path d="M 40 68 Q 52 82 64 68" fill="none" stroke="#FAF2D8" strokeWidth="2" strokeDasharray="2 2" />
            </g>
          </g>

          {/* HANGING VINTAGE BRASS LANTERNS WITH FLICKERING CANDLELIGHT */}
          {/* Lantern 1: Far Left */}
          <g
            className={animationsEnabled ? "animate-lantern-1" : ""}
            style={{ transformOrigin: "85px 0px" }}
          >
            {/* Hanging Golden Chain */}
            <line x1="85" y1="0" x2="85" y2="120" stroke={`url(#${goldGradId})`} strokeWidth="1.2" strokeDasharray="3 2" />
            {/* Lantern Cap */}
            <path d="M 73 120 Q 85 110 97 120 Z" fill={`url(#${goldGradId})`} stroke="#6C4C10" strokeWidth="0.8" />
            <circle cx="85" cy="112" r="3" fill="none" stroke="#D4A745" strokeWidth="1.2" />
            {/* Glass Cage with Warm Candle Glow */}
            <rect x="74" y="120" width="22" height="34" rx="3" fill="#2A141A" stroke={`url(#${goldGradId})`} strokeWidth="1.2" />
            {/* Flickering Warm Diya Core */}
            <circle
              cx="85"
              cy="137"
              r="14"
              fill={`url(#${lanternGlowId})`}
              className={animationsEnabled ? "animate-candle-glow" : ""}
            />
            <ellipse cx="85" cy="138" rx="3.5" ry="5.5" fill="#FFF6D1" />
            {/* Lattice Filigree Over Glass */}
            <line x1="85" y1="120" x2="85" y2="154" stroke="#AA7E24" strokeWidth="1" />
            <line x1="74" y1="137" x2="96" y2="137" stroke="#AA7E24" strokeWidth="1" />
            {/* Bottom Teardrop Finial */}
            <path d="M 76 154 L 85 166 L 94 154 Z" fill={`url(#${goldGradId})`} />
            <circle cx="85" cy="168" r="2" fill="#D4A745" />
          </g>

          {/* Lantern 2: Inner Left (Large & Highly Ornate) */}
          <g
            className={animationsEnabled ? "animate-lantern-2" : ""}
            style={{ transformOrigin: "195px 0px" }}
          >
            {/* Chain */}
            <line x1="195" y1="0" x2="195" y2="160" stroke={`url(#${goldGradId})`} strokeWidth="1.4" strokeDasharray="4 2" />
            <circle cx="195" cy="152" r="4" fill="none" stroke="#D4A745" strokeWidth="1.4" />
            {/* Ornate Dome Top */}
            <path d="M 178 160 C 182 148, 195 142, 195 142 C 195 142, 208 148, 212 160 Z" fill={`url(#${goldGradId})`} stroke="#6C4C10" strokeWidth="1" />
            {/* Hexagonal Filigree Glass Body */}
            <polygon
              points="180,160 210,160 215,182 208,206 182,206 175,182"
              fill="#240E14"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.5"
            />
            {/* Pulsating Candle Diya Glow */}
            <circle
              cx="195"
              cy="183"
              r="22"
              fill={`url(#${lanternGlowId})`}
              className={animationsEnabled ? "animate-candle-glow" : ""}
            />
            <ellipse cx="195" cy="184" rx="4.5" ry="7" fill="#FFFFFF" />
            <ellipse cx="195" cy="184" rx="3" ry="5" fill="#FFE58F" />
            {/* Moroccan Star / Lattice Windows */}
            <path d="M 195 160 V 206 M 175 182 H 215" stroke="#AA7E24" strokeWidth="1" strokeDasharray="2 2" />
            {/* Base & Hanging Tassel */}
            <path d="M 184 206 L 195 220 L 206 206 Z" fill={`url(#${goldGradId})`} />
            <line x1="195" y1="220" x2="195" y2="232" stroke="#D4A745" strokeWidth="2" />
            <circle cx="195" cy="234" r="2.5" fill="#D4A745" />
          </g>

          {/* Lantern 3: Inner Right (Large & Highly Ornate) */}
          <g
            className={animationsEnabled ? "animate-lantern-3" : ""}
            style={{ transformOrigin: "405px 0px" }}
          >
            {/* Chain */}
            <line x1="405" y1="0" x2="405" y2="155" stroke={`url(#${goldGradId})`} strokeWidth="1.4" strokeDasharray="4 2" />
            <circle cx="405" cy="147" r="4" fill="none" stroke="#D4A745" strokeWidth="1.4" />
            {/* Ornate Dome Top */}
            <path d="M 388 155 C 392 143, 405 137, 405 137 C 405 137, 418 143, 422 155 Z" fill={`url(#${goldGradId})`} stroke="#6C4C10" strokeWidth="1" />
            {/* Hexagonal Filigree Glass Body */}
            <polygon
              points="390,155 420,155 425,177 418,201 392,201 385,177"
              fill="#240E14"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.5"
            />
            {/* Pulsating Candle Diya Glow */}
            <circle
              cx="405"
              cy="178"
              r="22"
              fill={`url(#${lanternGlowId})`}
              className={animationsEnabled ? "animate-candle-glow" : ""}
            />
            <ellipse cx="405" cy="179" rx="4.5" ry="7" fill="#FFFFFF" />
            <ellipse cx="405" cy="179" rx="3" ry="5" fill="#FFE58F" />
            {/* Moroccan Star / Lattice Windows */}
            <path d="M 405 155 V 201 M 385 177 H 425" stroke="#AA7E24" strokeWidth="1" strokeDasharray="2 2" />
            {/* Base & Hanging Tassel */}
            <path d="M 394 201 L 405 215 L 416 201 Z" fill={`url(#${goldGradId})`} />
            <line x1="405" y1="215" x2="405" y2="227" stroke="#D4A745" strokeWidth="2" />
            <circle cx="405" cy="229" r="2.5" fill="#D4A745" />
          </g>

          {/* Lantern 4: Far Right */}
          <g
            className={animationsEnabled ? "animate-lantern-4" : ""}
            style={{ transformOrigin: "515px 0px" }}
          >
            {/* Chain */}
            <line x1="515" y1="0" x2="515" y2="125" stroke={`url(#${goldGradId})`} strokeWidth="1.2" strokeDasharray="3 2" />
            <path d="M 503 125 Q 515 115 527 125 Z" fill={`url(#${goldGradId})`} stroke="#6C4C10" strokeWidth="0.8" />
            <circle cx="515" cy="117" r="3" fill="none" stroke="#D4A745" strokeWidth="1.2" />
            <rect x="504" y="125" width="22" height="34" rx="3" fill="#2A141A" stroke={`url(#${goldGradId})`} strokeWidth="1.2" />
            {/* Candle flame */}
            <circle
              cx="515"
              cy="142"
              r="14"
              fill={`url(#${lanternGlowId})`}
              className={animationsEnabled ? "animate-candle-glow" : ""}
            />
            <ellipse cx="515" cy="143" rx="3.5" ry="5.5" fill="#FFF6D1" />
            <line x1="515" y1="125" x2="515" y2="159" stroke="#AA7E24" strokeWidth="1" />
            <line x1="504" y1="142" x2="526" y2="142" stroke="#AA7E24" strokeWidth="1" />
            <path d="M 506 159 L 515 171 L 524 159 Z" fill={`url(#${goldGradId})`} />
            <circle cx="515" cy="173" r="2" fill="#D4A745" />
          </g>

          {/* LUSH WATERCOLOR FLORAL CANOPY & CORNER GARLANDS */}
          {/* Top Canopy Packed with Crimson Roses, Marigolds & Foliage */}
          <g>
            {/* Background Foliage (Eucalyptus & Olive Leaves) */}
            <g fill="#2D4A32" opacity="0.85">
              <path d="M 20 -10 Q 50 40 110 25 Q 60 5 20 -10 Z" />
              <path d="M 120 -5 Q 160 45 220 20 Q 170 -5 120 -5 Z" />
              <path d="M 240 -10 Q 300 40 360 15 Q 310 -15 240 -10 Z" />
              <path d="M 380 -5 Q 440 45 500 20 Q 450 -5 380 -5 Z" />
              <path d="M 490 -10 Q 550 40 590 20 Q 540 5 490 -10 Z" />
            </g>
            <g fill="#43684B" opacity="0.75">
              <ellipse cx="75" cy="35" rx="20" ry="10" transform="rotate(-25 75 35)" />
              <ellipse cx="160" cy="40" rx="22" ry="11" transform="rotate(30 160 40)" />
              <ellipse cx="270" cy="38" rx="24" ry="10" transform="rotate(-15 270 38)" />
              <ellipse cx="340" cy="36" rx="22" ry="10" transform="rotate(20 340 36)" />
              <ellipse cx="450" cy="40" rx="24" ry="11" transform="rotate(-25 450 40)" />
              <ellipse cx="535" cy="35" rx="20" ry="10" transform="rotate(35 535 35)" />
            </g>

            {/* Deep Crimson English Roses */}
            {/* Rose 1 (Top Left) */}
            <g transform="translate(40, 20)">
              <circle cx="0" cy="0" r="26" fill="#6B1322" />
              <circle cx="0" cy="0" r="20" fill="#8E192D" />
              <circle cx="-2" cy="-2" r="14" fill="#B3243B" />
              <circle cx="-1" cy="-1" r="8" fill="#D63A53" />
              <path d="M -8 -8 C -4 -16, 4 -16, 8 -8 C 16 -4, 16 4, 8 8 C 4 16, -4 16, -8 8 C -16 4, -16 -4, -8 -8 Z" fill="none" stroke="#FAF1E0" strokeWidth="0.8" opacity="0.4" />
            </g>

            {/* Rose 2 (Center Left) */}
            <g transform="translate(230, 25)">
              <circle cx="0" cy="0" r="28" fill="#6B1322" />
              <circle cx="0" cy="0" r="22" fill="#8E192D" />
              <circle cx="-2" cy="-2" r="15" fill="#B3243B" />
              <circle cx="-1" cy="-1" r="9" fill="#D63A53" />
            </g>

            {/* Rose 3 (Center Right) */}
            <g transform="translate(370, 25)">
              <circle cx="0" cy="0" r="28" fill="#6B1322" />
              <circle cx="0" cy="0" r="22" fill="#8E192D" />
              <circle cx="-2" cy="-2" r="15" fill="#B3243B" />
              <circle cx="-1" cy="-1" r="9" fill="#D63A53" />
            </g>

            {/* Rose 4 (Top Right) */}
            <g transform="translate(560, 20)">
              <circle cx="0" cy="0" r="26" fill="#6B1322" />
              <circle cx="0" cy="0" r="20" fill="#8E192D" />
              <circle cx="-2" cy="-2" r="14" fill="#B3243B" />
              <circle cx="-1" cy="-1" r="8" fill="#D63A53" />
            </g>

            {/* Vibrant Marigolds (Genda Phool) & Orange Ranunculus */}
            {/* Marigold 1 */}
            <g transform="translate(130, 25)">
              <circle cx="0" cy="0" r="22" fill="#C26A0E" />
              <circle cx="0" cy="0" r="18" fill="#E88B15" />
              <circle cx="0" cy="0" r="12" fill="#F7B228" />
              <circle cx="0" cy="0" r="6" fill="#FFDC66" />
            </g>

            {/* Marigold 2 (Center Top Accent) */}
            <g transform="translate(300, 18)">
              <circle cx="0" cy="0" r="24" fill="#C26A0E" />
              <circle cx="0" cy="0" r="19" fill="#E88B15" />
              <circle cx="0" cy="0" r="13" fill="#F7B228" />
              <circle cx="0" cy="0" r="7" fill="#FFDC66" />
            </g>

            {/* Marigold 3 */}
            <g transform="translate(470, 25)">
              <circle cx="0" cy="0" r="22" fill="#C26A0E" />
              <circle cx="0" cy="0" r="18" fill="#E88B15" />
              <circle cx="0" cy="0" r="12" fill="#F7B228" />
              <circle cx="0" cy="0" r="6" fill="#FFDC66" />
            </g>

            {/* Drooping Peach & Cream Bud Sprays */}
            <g fill="#F5C7A9" opacity="0.9">
              <circle cx="95" cy="55" r="5" />
              <circle cx="102" cy="65" r="4" />
              <circle cx="107" cy="74" r="3.5" />
              <circle cx="260" cy="55" r="5" />
              <circle cx="265" cy="65" r="4" />
              <circle cx="335" cy="55" r="5" />
              <circle cx="340" cy="65" r="4" />
              <circle cx="500" cy="55" r="5" />
              <circle cx="506" cy="65" r="4" />
            </g>
          </g>

          {/* Side Floral Borders (Left & Right Flanks) */}
          <g>
            {/* Left Flank */}
            <g transform="translate(10, 220)">
              <circle cx="0" cy="0" r="18" fill="#6B1322" />
              <circle cx="0" cy="0" r="12" fill="#B3243B" />
              <circle cx="14" cy="22" r="14" fill="#E88B15" />
              <circle cx="14" cy="22" r="8" fill="#F7B228" />
              <circle cx="2" cy="46" r="16" fill="#8E192D" />
              <path d="M 0 60 Q 20 80 15 110" stroke="#43684B" strokeWidth="3" fill="none" />
              <circle cx="15" cy="85" r="4" fill="#F5C7A9" />
              <circle cx="18" cy="98" r="3.5" fill="#F5C7A9" />
            </g>

            {/* Right Flank */}
            <g transform="translate(590, 220)">
              <circle cx="0" cy="0" r="18" fill="#6B1322" />
              <circle cx="0" cy="0" r="12" fill="#B3243B" />
              <circle cx="-14" cy="22" r="14" fill="#E88B15" />
              <circle cx="-14" cy="22" r="8" fill="#F7B228" />
              <circle cx="-2" cy="46" r="16" fill="#8E192D" />
              <path d="M 0 60 Q -20 80 -15 110" stroke="#43684B" strokeWidth="3" fill="none" />
              <circle cx="-15" cy="85" r="4" fill="#F5C7A9" />
              <circle cx="-18" cy="98" r="3.5" fill="#F5C7A9" />
            </g>
          </g>

          {/* Bottom Corner Florals & Foliage */}
          <g>
            <g transform="translate(30, 740)">
              <circle cx="0" cy="0" r="32" fill="#6B1322" />
              <circle cx="0" cy="0" r="22" fill="#B3243B" />
              <circle cx="36" cy="-10" r="22" fill="#E88B15" />
              <circle cx="36" cy="-10" r="14" fill="#F7B228" />
              <ellipse cx="65" cy="-25" rx="18" ry="8" fill="#3D5A42" transform="rotate(-30 65 -25)" />
            </g>
            <g transform="translate(570, 740)">
              <circle cx="0" cy="0" r="32" fill="#6B1322" />
              <circle cx="0" cy="0" r="22" fill="#B3243B" />
              <circle cx="-36" cy="-10" r="22" fill="#E88B15" />
              <circle cx="-36" cy="-10" r="14" fill="#F7B228" />
              <ellipse cx="-65" cy="-25" rx="18" ry="8" fill="#3D5A42" transform="rotate(30 -65 -25)" />
            </g>
          </g>

          {/* CONTINUOUS FLOATING FLOWER PETALS (Rose & Marigold) */}
          {animationsEnabled && (
            <g aria-hidden="true" pointerEvents="none">
              {/* Petal Stream 1 */}
              <use
                href={`#${idPrefix}-petal-rose`}
                x="140"
                y="100"
                className="animate-petal-1"
                style={{ animationDelay: "0s" }}
              />
              <use
                href={`#${idPrefix}-petal-marigold`}
                x="280"
                y="120"
                className="animate-petal-2"
                style={{ animationDelay: "1.8s" }}
              />
              <use
                href={`#${idPrefix}-petal-rose`}
                x="440"
                y="90"
                className="animate-petal-3"
                style={{ animationDelay: "3.2s" }}
              />
              <use
                href={`#${idPrefix}-petal-marigold`}
                x="90"
                y="140"
                className="animate-petal-2"
                style={{ animationDelay: "4.5s" }}
              />
              <use
                href={`#${idPrefix}-petal-rose`}
                x="350"
                y="110"
                className="animate-petal-1"
                style={{ animationDelay: "5.8s" }}
              />
              <use
                href={`#${idPrefix}-petal-marigold`}
                x="500"
                y="130"
                className="animate-petal-3"
                style={{ animationDelay: "2.5s" }}
              />
            </g>
          )}

          {/* Twinkling Gold Fairy Sparkles */}
          {animationsEnabled && (
            <g fill="#F9E8B8" aria-hidden="true" pointerEvents="none">
              <circle cx="160" cy="240" r="2" className="animate-gold-twinkle" style={{ animationDelay: "0.2s" }} />
              <circle cx="430" cy="230" r="2.5" className="animate-gold-twinkle" style={{ animationDelay: "1.4s" }} />
              <circle cx="210" cy="380" r="1.8" className="animate-gold-twinkle" style={{ animationDelay: "2.1s" }} />
              <circle cx="390" cy="370" r="2" className="animate-gold-twinkle" style={{ animationDelay: "0.8s" }} />
              <circle cx="300" cy="460" r="2.2" className="animate-gold-twinkle" style={{ animationDelay: "2.7s" }} />
              <circle cx="120" cy="500" r="1.6" className="animate-gold-twinkle" style={{ animationDelay: "1.9s" }} />
              <circle cx="480" cy="490" r="2" className="animate-gold-twinkle" style={{ animationDelay: "1.1s" }} />
            </g>
          )}

          {/* Golden Vintage Border Filigree Frame */}
          <rect
            x="14"
            y="14"
            width="572"
            height="732"
            rx="12"
            fill="none"
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.8"
          />
          <rect
            x="20"
            y="20"
            width="560"
            height="720"
            rx="8"
            fill="none"
            stroke={`url(#${goldGradId})`}
            strokeWidth="0.8"
            strokeDasharray="4 4"
            opacity="0.65"
          />
        </svg>
        )}

        {/* Dynamic Interactive Petal Shower Particles Overlay */}
        {burstPetals.map((petal) => (
          <div
            key={petal.id}
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: `${petal.x}%`,
              top: "-20px",
              animation: `petal-fall-1 ${petal.duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
              animationDelay: `${petal.delay}s`,
            }}
          >
            <div
              style={{
                width: `${petal.size}px`,
                height: `${petal.size * 1.3}px`,
                transform: `rotate(${petal.rotation}deg)`,
                backgroundColor:
                  petal.color === "gold"
                    ? "#E89B25"
                    : petal.color === "crimson"
                    ? "#8F1D2C"
                    : "#D63A53",
                borderRadius: "50% 50% 50% 10% / 60% 60% 40% 40%",
                boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
                opacity: 0.9,
              }}
            />
          </div>
        ))}
      </div>

      {/* Interactive Controls Bar */}
      <div className="z-10 mt-4 flex flex-wrap items-center justify-between gap-3 w-full px-2 text-xs">
        <button
          type="button"
          onClick={handleShowerPetals}
          aria-label="Shower celebratory rose and marigold petals"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/75 bg-crimson px-4 py-1.5 font-medium text-gold-light shadow-sm transition-all hover:bg-crimson-deep hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>🌸</span>
          <span>Shower Flower Petals</span>
        </button>

        <button
          type="button"
          onClick={() => setAnimationsEnabled((prev) => !prev)}
          aria-label={animationsEnabled ? "Pause animations" : "Play animations"}
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-ivory/80 px-3 py-1.5 text-ink-muted transition hover:bg-ivory hover:text-ink cursor-pointer"
        >
          <span>{animationsEnabled ? "🏮 Motion Active" : "⏸ Motion Paused"}</span>
        </button>
      </div>
    </div>
  );
}
