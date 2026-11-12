"use client";

export interface WaxSealEmblemProps {
  monogram: string;
  isCracking?: boolean;
}

export function WaxSealEmblem({ monogram, isCracking = false }: WaxSealEmblemProps) {
  return (
    <div className={`relative flex items-center justify-center transition-transform ${isCracking ? "scale-95" : ""}`}>
      {/* Ambient Pulsing Aura (only when sealed) */}
      {!isCracking && (
        <span
          className="wax-seal-pulse absolute inset-0 rounded-full bg-gold/30 blur-[3px]"
          aria-hidden="true"
        />
      )}

      {/* Dimensional Wax Seal SVG */}
      <svg
        width="88"
        height="88"
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative drop-shadow-[0_12px_22px_rgba(30,4,10,0.6)] transition-all duration-400 ${
          isCracking ? "animate-seal-crack" : ""
        }`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="waxBody" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#B32B40" />
            <stop offset="45%" stopColor="#82162B" />
            <stop offset="85%" stopColor="#550A19" />
            <stop offset="100%" stopColor="#35040E" />
          </radialGradient>

          <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9E8B8" />
            <stop offset="50%" stopColor="#D4A745" />
            <stop offset="100%" stopColor="#9A742B" />
          </linearGradient>

          <linearGradient id="crackGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D0" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
        </defs>

        {/* Organic hand-pressed wax edge perimeter */}
        <path
          d="M44 4 C51 3.8, 57 6.5, 62 9.2 C68 12.4, 75 14.8, 78.5 20.8 C82 26.5, 80.5 33.2, 82.8 39.6 C85 45.9, 85 53, 81.2 58.8 C77.5 64.8, 75 71.2, 69 75.2 C63.2 79, 56.4 79.2, 50 81.8 C43.5 84.4, 36.2 83, 29.8 79.6 C23.5 76.2, 16.8 73.2, 12.2 67.2 C7.8 61.2, 7.8 53.6, 5.4 46.8 C3 40, 3.8 32.5, 7.5 26.2 C11.2 19.8, 14.5 13.5, 20.8 9.5 C27.2 5.5, 36 4.3, 44 4 Z"
          fill="url(#waxBody)"
          stroke="#250308"
          strokeWidth="1.8"
        />

        {/* Embossed inner wax concentric rims */}
        <circle
          cx="44"
          cy="44"
          r="29"
          fill="none"
          stroke="url(#goldFoil)"
          strokeWidth="1.5"
          strokeOpacity="0.9"
        />
        <circle
          cx="44"
          cy="44"
          r="24.5"
          fill="none"
          stroke="url(#goldFoil)"
          strokeWidth="0.8"
          strokeDasharray="2.5 3"
          strokeOpacity="0.75"
        />

        {/* Auspicious dots flanking the monogram */}
        <circle cx="26" cy="44" r="1.8" fill="url(#goldFoil)" />
        <circle cx="62" cy="44" r="1.8" fill="url(#goldFoil)" />

        {/* Couple Monogram (e.g., "R & F" or "F & R") */}
        <text
          x="44"
          y="48.5"
          textAnchor="middle"
          fill="url(#goldFoil)"
          fontSize="15.5"
          fontWeight="600"
          letterSpacing="1.2"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {monogram}
        </text>

        {/* Dynamic Crack Fissure Line (appears when breaking) */}
        {isCracking && (
          <path
            d="M 18 22 L 34 38 L 44 44 L 56 52 L 72 68"
            stroke="url(#crackGlow)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="animate-pulse"
          />
        )}
      </svg>
    </div>
  );
}
