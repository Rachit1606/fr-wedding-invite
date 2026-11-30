"use client";

/**
 * CartoonCouple — Rachit & Freya as stylized 3D animated movie characters.
 * Rendered as inline SVG with:
 *  - Large expressive eyes with catch-lights (Pixar/Disney style)
 *  - Smooth 3D facial shading with radial gradients
 *  - Warm cinematic lighting and soft skin tones
 *  - Traditional Indian wedding attire
 *  - Optional animation (wave, step-forward, idle bounce)
 */

export type CartoonPose =
  | "wave"
  | "step-forward"
  | "idle"
  | "together"
  | "namaste";

export type CartoonCharacter = "rachit" | "freya" | "both";

export interface CartoonCoupleProps {
  character?: CartoonCharacter;
  pose?: CartoonPose;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  animated?: boolean;
  /** speech bubble text */
  speechBubble?: string;
}

const SIZE_MAP = {
  xs: 80,
  sm: 120,
  md: 180,
  lg: 260,
  xl: 360,
};

/** Rachit — groom cartoon character in cream sherwani & crimson safa */
function RachitCharacter({
  idPrefix,
  animated,
  pose,
}: {
  idPrefix: string;
  animated: boolean;
  pose: CartoonPose;
}) {
  const stepClass =
    animated && pose === "step-forward" ? "animate-character-step-r" : "";
  const waveClass =
    animated && pose === "wave" ? "animate-character-wave-r" : "";
  const idleClass =
    animated && pose === "idle" ? "animate-character-idle" : "";
  const namasteClass =
    animated && pose === "namaste" ? "animate-character-idle" : "";
  const bodyClass = stepClass || idleClass || namasteClass || "";

  return (
    <g className={bodyClass}>
      <defs>
        {/* Skin tone 3D shading */}
        <radialGradient
          id={`${idPrefix}-rskin`}
          cx="42%"
          cy="35%"
          r="58%"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0%" stopColor="#F5D5A8" />
          <stop offset="55%" stopColor="#E8C090" />
          <stop offset="100%" stopColor="#C9965A" />
        </radialGradient>
        {/* Sherwani gradient */}
        <linearGradient
          id={`${idPrefix}-rsherwani`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FEFAF2" />
          <stop offset="60%" stopColor="#FAF0DC" />
          <stop offset="100%" stopColor="#EDE0C4" />
        </linearGradient>
        {/* Safa/turban crimson gradient */}
        <linearGradient
          id={`${idPrefix}-rsafa`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#C41E3A" />
          <stop offset="50%" stopColor="#8B1429" />
          <stop offset="100%" stopColor="#5C0D1A" />
        </linearGradient>
        {/* Eye gradient */}
        <radialGradient
          id={`${idPrefix}-reye`}
          cx="35%"
          cy="30%"
          r="60%"
        >
          <stop offset="0%" stopColor="#4A2808" />
          <stop offset="100%" stopColor="#1A0A03" />
        </radialGradient>
        {/* Gold gradient */}
        <linearGradient id={`${idPrefix}-rgold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9E8B8" />
          <stop offset="50%" stopColor="#D4A745" />
          <stop offset="100%" stopColor="#9A7020" />
        </linearGradient>
        {/* Dupatta crimson */}
        <linearGradient id={`${idPrefix}-rdup`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B01830" />
          <stop offset="100%" stopColor="#6B0F1E" />
        </linearGradient>
        {/* Cinematic rim light */}
        <radialGradient id={`${idPrefix}-rrim`} cx="85%" cy="20%" r="50%">
          <stop offset="0%" stopColor="#FFF5DC" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFF5DC" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── BODY SHADOW ── */}
      <ellipse cx="50" cy="198" rx="34" ry="6" fill="#2A0A14" opacity="0.18" />

      {/* ── LEGS & CHURIDAR ── */}
      <rect x="34" y="150" width="14" height="46" rx="5" fill="#EEE4D0" />
      <rect x="52" y="150" width="14" height="46" rx="5" fill="#E5D9C2" />
      {/* Juttis */}
      <ellipse cx="41" cy="196" rx="11" ry="5" fill={`url(#${idPrefix}-rgold)`} />
      <ellipse cx="59" cy="196" rx="11" ry="5" fill="#B8912A" />

      {/* ── SHERWANI BODY ── */}
      <path
        d="M18 90 C10 110, 8 140, 12 158 L38 160 L62 160 L88 158 C92 140, 90 110, 82 90 Z"
        fill={`url(#${idPrefix}-rsherwani)`}
        stroke="#D6BA7E"
        strokeWidth="1"
      />
      {/* Sherwani center gold patti */}
      <line x1="50" y1="90" x2="50" y2="160" stroke={`url(#${idPrefix}-rgold)`} strokeWidth="2.5" />
      {/* Buttons */}
      {[100, 113, 126, 139, 152].map((y, i) => (
        <circle key={i} cx="50" cy={y} r="2.2" fill="#8E6A1B" />
      ))}
      {/* Embroidery motifs */}
      <g stroke="#D4A745" strokeWidth="0.7" fill="none" opacity="0.7">
        <path d="M22 115 Q28 122 22 129 Q16 122 22 115 Z" />
        <path d="M78 115 Q84 122 78 129 Q72 122 78 115 Z" />
        <path d="M22 138 Q28 145 22 152 Q16 145 22 138 Z" />
        <path d="M78 138 Q84 145 78 152 Q72 145 78 138 Z" />
      </g>
      {/* Rim light on sherwani */}
      <path
        d="M18 90 C10 110, 8 140, 12 158 L22 158 C18 140, 20 110, 28 90 Z"
        fill={`url(#${idPrefix}-rrim)`}
      />

      {/* ── DUPATTA / STOLE ── */}
      <path
        d="M18 92 C10 115, 6 150, 10 170 C14 170, 20 155, 18 130 C16 110, 20 95, 22 92 Z"
        fill={`url(#${idPrefix}-rdup)`}
        opacity="0.9"
      />
      <line x1="12" y1="166" x2="22" y2="166" stroke="#F9E8B8" strokeWidth="2" />

      {/* ── ARMS ── */}
      {/* Left arm at side */}
      <path
        d="M18 95 C8 110, 4 130, 6 148"
        fill="none"
        stroke="#E8C090"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Right arm */}
      <path
        d={
          pose === "wave"
            ? "M82 95 C94 80, 102 65, 100 50"
            : pose === "namaste"
            ? "M82 95 C78 108, 72 118, 68 128"
            : "M82 95 C92 110, 94 130, 90 148"
        }
        fill="none"
        stroke="#E8C090"
        strokeWidth="10"
        strokeLinecap="round"
        className={waveClass}
      />
      {/* Right hand */}
      {pose === "wave" && (
        <ellipse cx="100" cy="47" rx="8" ry="6" fill={`url(#${idPrefix}-rskin)`} transform="rotate(-20 100 47)" />
      )}
      {/* Namaste hands */}
      {pose === "namaste" && (
        <g>
          <path d="M42 128 C38 135, 36 142, 38 148 C44 150, 56 150, 62 148 C64 142, 62 135, 58 128 Z"
            fill={`url(#${idPrefix}-rskin)`} />
        </g>
      )}

      {/* ── NECK ── */}
      <rect x="43" y="76" width="14" height="16" rx="5" fill={`url(#${idPrefix}-rskin)`} />
      {/* Pearl necklace */}
      <path d="M38 94 Q50 102 62 94" fill="none" stroke="#FAF3DE" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="50" cy="100" r="3.5" fill="#0B6B4A" stroke="#D4A745" strokeWidth="0.8" />

      {/* ── HEAD ── */}
      {/* Head shape — slightly wider at jaw, smooth */}
      <ellipse cx="50" cy="55" rx="22" ry="24" fill={`url(#${idPrefix}-rskin)`} />
      {/* 3D cheek highlights */}
      <ellipse cx="34" cy="58" rx="6" ry="4" fill="#F9DDB8" opacity="0.5" />
      <ellipse cx="66" cy="58" rx="6" ry="4" fill="#F9DDB8" opacity="0.4" />
      {/* Chin shading */}
      <ellipse cx="50" cy="74" rx="10" ry="5" fill="#C9965A" opacity="0.3" />

      {/* ── EYES (large expressive Pixar style) ── */}
      {/* Eye whites */}
      <ellipse cx="40" cy="52" rx="8" ry="7" fill="white" />
      <ellipse cx="60" cy="52" rx="8" ry="7" fill="white" />
      {/* Eye shadow / upper lid */}
      <path d="M32 50 Q40 44 48 50" fill="#C9965A" opacity="0.3" />
      <path d="M52 50 Q60 44 68 50" fill="#C9965A" opacity="0.3" />
      {/* Irises */}
      <circle cx="40" cy="53" r="5.5" fill={`url(#${idPrefix}-reye)`} />
      <circle cx="60" cy="53" r="5.5" fill={`url(#${idPrefix}-reye)`} />
      {/* Pupils */}
      <circle cx="40" cy="53" r="3" fill="#0D0503" />
      <circle cx="60" cy="53" r="3" fill="#0D0503" />
      {/* Catch-lights */}
      <circle cx="37" cy="50" r="1.6" fill="white" />
      <circle cx="57" cy="50" r="1.6" fill="white" />
      <circle cx="42" cy="55" r="0.8" fill="white" opacity="0.5" />
      <circle cx="62" cy="55" r="0.8" fill="white" opacity="0.5" />
      {/* Upper eyelashes */}
      <path d="M32 50 Q40 45 48 50" fill="none" stroke="#2C1308" strokeWidth="2" strokeLinecap="round" />
      <path d="M52 50 Q60 45 68 50" fill="none" stroke="#2C1308" strokeWidth="2" strokeLinecap="round" />
      {/* Eyebrows — dark & expressive */}
      <path d="M33 44 Q40 40 47 43" fill="none" stroke="#2C1308" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M53 43 Q60 40 67 44" fill="none" stroke="#2C1308" strokeWidth="2.2" strokeLinecap="round" />

      {/* ── NOSE ── */}
      <path d="M48 60 Q50 65 52 60" fill="none" stroke="#C9965A" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="50" cy="65" rx="4" ry="2" fill="#C9965A" opacity="0.25" />

      {/* ── SMILE ── */}
      <path d="M42 70 Q50 77 58 70" fill="none" stroke="#8B4513" strokeWidth="1.8" strokeLinecap="round" />
      {/* Lip fill */}
      <path d="M43 70 Q50 75 57 70 Q50 72 43 70 Z" fill="#C87070" opacity="0.5" />

      {/* ── HAIR ── */}
      {/* Dark short hair visible at sides of turban */}
      <ellipse cx="50" cy="34" rx="21" ry="8" fill="#1A0D05" />
      {/* Ear */}
      <ellipse cx="28" cy="56" rx="4" ry="5.5" fill={`url(#${idPrefix}-rskin)`} />
      <ellipse cx="72" cy="56" rx="4" ry="5.5" fill={`url(#${idPrefix}-rskin)`} />

      {/* ── SAFA (TURBAN) ── */}
      <ellipse cx="50" cy="36" rx="23" ry="14" fill={`url(#${idPrefix}-rsafa)`} />
      {/* Turban wrap folds */}
      <path d="M28 38 C32 26, 50 22, 68 30 C72 34, 68 40, 28 38 Z" fill="#A82030" opacity="0.6" />
      <path d="M30 32 C38 20, 62 18, 70 26 C65 28, 35 30, 30 32 Z" fill="#C41E3A" opacity="0.5" />
      {/* Turban fold lines */}
      <path d="M28 36 C38 30, 62 30, 72 36" fill="none" stroke="#8B1429" strokeWidth="1" opacity="0.6" />
      <path d="M29 32 C38 26, 62 26, 71 32" fill="none" stroke="#8B1429" strokeWidth="0.8" opacity="0.4" />
      {/* Kalgi feather emblem */}
      <path d="M50 22 Q52 10, 56 4 Q52 14 50 22 Z" fill="#FDF3CE" stroke="#D4A745" strokeWidth="0.8" />
      <circle cx="50" cy="23" r="3" fill={`url(#${idPrefix}-rgold)`} stroke="#8B1429" strokeWidth="0.8" />
      <circle cx="50" cy="23" r="1.2" fill="#2ECC71" />
      {/* Turban gold border */}
      <ellipse cx="50" cy="47" rx="23" ry="4" fill="none" stroke={`url(#${idPrefix}-rgold)`} strokeWidth="1.5" />
    </g>
  );
}

/** Freya — bride cartoon character in crimson lehenga & dupatta */
function FreyaCharacter({
  idPrefix,
  animated,
  pose,
}: {
  idPrefix: string;
  animated: boolean;
  pose: CartoonPose;
}) {
  const stepClass =
    animated && pose === "step-forward" ? "animate-character-step-f" : "";
  const idleClass =
    animated && pose === "idle" ? "animate-character-idle" : "";
  const namasteClass =
    animated && pose === "namaste" ? "animate-character-idle" : "";
  const bodyClass = stepClass || idleClass || namasteClass || "";

  return (
    <g className={bodyClass}>
      <defs>
        {/* Skin — lighter warm tone */}
        <radialGradient
          id={`${idPrefix}-fskin`}
          cx="40%"
          cy="32%"
          r="58%"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0%" stopColor="#FAE0C0" />
          <stop offset="55%" stopColor="#F0C898" />
          <stop offset="100%" stopColor="#D4A070" />
        </radialGradient>
        {/* Lehenga crimson */}
        <linearGradient
          id={`${idPrefix}-flehenga`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#C41E3A" />
          <stop offset="50%" stopColor="#8B1429" />
          <stop offset="100%" stopColor="#5C0D1A" />
        </linearGradient>
        {/* Dupatta sheer */}
        <linearGradient
          id={`${idPrefix}-fdup`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#D42040" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8B1429" stopOpacity="0.7" />
        </linearGradient>
        {/* Eye */}
        <radialGradient id={`${idPrefix}-feye`} cx="30%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#3D1E05" />
          <stop offset="100%" stopColor="#120704" />
        </radialGradient>
        {/* Gold */}
        <linearGradient id={`${idPrefix}-fgold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9E8B8" />
          <stop offset="50%" stopColor="#D4A745" />
          <stop offset="100%" stopColor="#9A7020" />
        </linearGradient>
        {/* Blouse choli */}
        <linearGradient id={`${idPrefix}-fcholi`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A01830" />
          <stop offset="100%" stopColor="#6B0F1E" />
        </linearGradient>
        {/* Cinematic rim */}
        <radialGradient id={`${idPrefix}-frim`} cx="20%" cy="15%" r="55%">
          <stop offset="0%" stopColor="#FFE8E8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFE8E8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── BODY SHADOW ── */}
      <ellipse cx="50" cy="202" rx="38" ry="6" fill="#2A0A14" opacity="0.16" />

      {/* ── LEHENGA SKIRT (wide, flared) ── */}
      <path
        d="M32 115 C18 145, 2 170, -2 198 C15 206, 85 206, 102 198 C98 170, 82 145, 68 115 Z"
        fill={`url(#${idPrefix}-flehenga)`}
        stroke="#C89D3C"
        strokeWidth="1"
      />
      {/* Rim light on lehenga left side */}
      <path
        d="M32 115 C18 145, 2 170, -2 198 C4 196, 10 170, 24 145 C30 130, 34 118, 36 115 Z"
        fill={`url(#${idPrefix}-frim)`}
      />
      {/* Gold hem borders */}
      <path
        d="M-1 190 C20 200, 80 200, 101 190 L102 198 C85 206, 15 206, -2 198 Z"
        fill={`url(#${idPrefix}-fgold)`}
      />
      <path
        d="M2 178 C22 188, 78 188, 98 178 L99 184 C79 194, 21 194, 1 184 Z"
        fill="#8E6A1B"
        opacity="0.7"
      />
      {/* Scalloped hem */}
      <path
        d="M2 184 Q12 188 22 184 Q32 188 42 184 Q52 188 62 184 Q72 188 82 184 Q92 188 98 184"
        fill="none"
        stroke="#FFF2CD"
        strokeWidth="1.8"
      />
      {/* Embroidery gold buttas */}
      <g fill="#F9E8B8" stroke="#AA7E24" strokeWidth="0.5">
        <circle cx="20" cy="148" r="3.5" />
        <circle cx="50" cy="143" r="4" />
        <circle cx="80" cy="148" r="3.5" />
        <circle cx="10" cy="168" r="3.5" />
        <circle cx="35" cy="163" r="4" />
        <circle cx="65" cy="163" r="4" />
        <circle cx="90" cy="168" r="3.5" />
      </g>

      {/* ── CHOLI / BLOUSE ── */}
      <path
        d="M32 72 C26 84, 24 100, 32 115 L50 118 L68 115 C76 100, 74 84, 68 72 Z"
        fill={`url(#${idPrefix}-fcholi)`}
        stroke="#D4A745"
        strokeWidth="1"
      />
      {/* Kamarbandh / waistband */}
      <path d="M32 113 Q50 120 68 113" fill="none" stroke={`url(#${idPrefix}-fgold)`} strokeWidth="3" />

      {/* ── DUPATTA (veil/scarf) ── */}
      <path
        d="M50 32 C28 32, 16 48, 12 80 C6 125, 2 180, -8 230 C4 220, 18 170, 22 118 C26 72, 36 50, 50 50 C64 50, 74 72, 78 118 C82 170, 96 220, 108 230 C98 180, 94 125, 88 80 C84 48, 72 32, 50 32 Z"
        fill={`url(#${idPrefix}-fdup)`}
        stroke={`url(#${idPrefix}-fgold)`}
        strokeWidth="1.5"
      />
      {/* Dupatta gold border line */}
      <path d="M12 80 C6 125, 2 180, -8 230" fill="none" stroke="#F9E8B8" strokeWidth="1.8" strokeDasharray="4 2" />
      <path d="M88 80 C94 125, 98 180, 108 230" fill="none" stroke="#F9E8B8" strokeWidth="1.8" strokeDasharray="4 2" />

      {/* ── ARMS ── */}
      {/* Left arm with bangles */}
      <path
        d="M28 76 C16 90, 10 112, 6 134"
        fill="none"
        stroke="#F0C898"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Chooda bangles (red & gold) */}
      <rect x="4" y="118" width="7" height="5" rx="2.5" fill="#C41E3A" stroke="#D4A745" strokeWidth="0.8" />
      <rect x="4" y="124" width="7" height="5" rx="2.5" fill="#D4A745" stroke="#8E6A1B" strokeWidth="0.8" />
      {/* Kalire droplets */}
      <path d="M5 130 L3 144 M7 130 L7 148 M9 130 L11 143" stroke="#D4A745" strokeWidth="1.2" />

      {/* Right arm */}
      <path
        d={
          pose === "namaste"
            ? "M72 76 C78 88, 76 100, 70 112"
            : "M72 76 C80 90, 84 112, 80 134"
        }
        fill="none"
        stroke="#F0C898"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <rect x="74" y="118" width="7" height="5" rx="2.5" fill="#C41E3A" stroke="#D4A745" strokeWidth="0.8" />

      {/* Namaste hands together */}
      {pose === "namaste" && (
        <g>
          <path d="M38 130 C34 138, 32 146, 34 152 C40 155, 60 155, 66 152 C68 146, 66 138, 62 130 Z"
            fill={`url(#${idPrefix}-fskin)`} />
        </g>
      )}

      {/* ── NECK ── */}
      <rect x="43" y="58" width="14" height="16" rx="5" fill={`url(#${idPrefix}-fskin)`} />
      {/* Choker necklace */}
      <path d="M38 73 Q50 78 62 73" fill="none" stroke="#D4A745" strokeWidth="2.5" />
      {/* Rani haar */}
      <path d="M34 76 Q50 90 66 76" fill="none" stroke="#FAF2D8" strokeWidth="1.5" strokeDasharray="2 2" />

      {/* ── HEAD ── */}
      <ellipse cx="50" cy="42" rx="20" ry="22" fill={`url(#${idPrefix}-fskin)`} />
      {/* Cheek blush */}
      <ellipse cx="36" cy="46" rx="6" ry="4" fill="#F4A0A0" opacity="0.4" />
      <ellipse cx="64" cy="46" rx="6" ry="4" fill="#F4A0A0" opacity="0.4" />
      {/* Chin */}
      <ellipse cx="50" cy="60" rx="8" ry="4" fill="#D4A070" opacity="0.3" />

      {/* ── EYES (large, expressive) ── */}
      <ellipse cx="40" cy="40" rx="8" ry="7.5" fill="white" />
      <ellipse cx="60" cy="40" rx="8" ry="7.5" fill="white" />
      {/* Upper lid shadows */}
      <path d="M32 38 Q40 32 48 38" fill="#D4A070" opacity="0.3" />
      <path d="M52 38 Q60 32 68 38" fill="#D4A070" opacity="0.3" />
      {/* Irises */}
      <circle cx="40" cy="41" r="6" fill={`url(#${idPrefix}-feye)`} />
      <circle cx="60" cy="41" r="6" fill={`url(#${idPrefix}-feye)`} />
      {/* Pupils */}
      <circle cx="40" cy="41" r="3.2" fill="#0A0402" />
      <circle cx="60" cy="41" r="3.2" fill="#0A0402" />
      {/* Catch-lights */}
      <circle cx="37" cy="38" r="1.8" fill="white" />
      <circle cx="57" cy="38" r="1.8" fill="white" />
      <circle cx="43" cy="43" r="0.9" fill="white" opacity="0.5" />
      <circle cx="63" cy="43" r="0.9" fill="white" opacity="0.5" />
      {/* Lashes (longer for bride) */}
      <path d="M32 38 Q40 32 48 38" fill="none" stroke="#1A0804" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M52 38 Q60 32 68 38" fill="none" stroke="#1A0804" strokeWidth="2.2" strokeLinecap="round" />
      {/* Extra lash tips */}
      <line x1="34" y1="37" x2="31" y2="33" stroke="#1A0804" strokeWidth="1.2" />
      <line x1="46" y1="36" x2="48" y2="31" stroke="#1A0804" strokeWidth="1.2" />
      <line x1="54" y1="36" x2="52" y2="31" stroke="#1A0804" strokeWidth="1.2" />
      <line x1="66" y1="37" x2="69" y2="33" stroke="#1A0804" strokeWidth="1.2" />
      {/* Eyebrows — arched, feminine */}
      <path d="M33 31 Q40 27 47 31" fill="none" stroke="#1A0804" strokeWidth="2" strokeLinecap="round" />
      <path d="M53 31 Q60 27 67 31" fill="none" stroke="#1A0804" strokeWidth="2" strokeLinecap="round" />

      {/* ── NOSE ── */}
      <path d="M48 48 Q50 53 52 48" fill="none" stroke="#D4A070" strokeWidth="1.1" strokeLinecap="round" />

      {/* ── LIPS (bridal red) ── */}
      <path d="M42 56 Q50 63 58 56" fill="none" stroke="#8B1429" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M42 56 Q50 61 58 56 Q50 59 42 56 Z" fill="#C0304A" opacity="0.65" />
      {/* Cupid's bow */}
      <path d="M44 54 Q47 51 50 54 Q53 51 56 54" fill="none" stroke="#C0304A" strokeWidth="1" opacity="0.8" />

      {/* ── HAIR & BUN ── */}
      {/* Hair dark, pulled into bun */}
      <ellipse cx="50" cy="23" rx="20" ry="10" fill="#1A0D05" />
      {/* Hair bun */}
      <ellipse cx="50" cy="18" rx="13" ry="10" fill="#1A0D05" />
      {/* Jasmine gajra in hair */}
      <path d="M38 18 Q50 12 62 18" fill="none" stroke="#FFFAEF" strokeWidth="3" strokeDasharray="2 2" />
      {/* Ears */}
      <ellipse cx="30" cy="43" rx="3.5" ry="5" fill={`url(#${idPrefix}-fskin)`} />
      <ellipse cx="70" cy="43" rx="3.5" ry="5" fill={`url(#${idPrefix}-fskin)`} />
      {/* Jhumka earrings */}
      <circle cx="30" cy="43" r="3" fill={`url(#${idPrefix}-fgold)`} />
      <path d="M28 46 L30 52 L32 46 Z" fill={`url(#${idPrefix}-fgold)`} />
      <circle cx="70" cy="43" r="3" fill={`url(#${idPrefix}-fgold)`} />
      <path d="M68 46 L70 52 L72 46 Z" fill={`url(#${idPrefix}-fgold)`} />

      {/* ── MAANG TIKKA ── */}
      <line x1="50" y1="23" x2="50" y2="32" stroke="#D4A745" strokeWidth="1" />
      <circle cx="50" cy="33" r="2.5" fill={`url(#${idPrefix}-fgold)`} stroke="#8B1429" strokeWidth="0.8" />
      <circle cx="50" cy="33" r="1" fill="white" />

      {/* ── BINDI ── */}
      <circle cx="50" cy="36" r="2" fill="#C41E3A" />
    </g>
  );
}

/** Speech bubble */
function SpeechBubble({
  text,
  x,
  y,
  direction = "left",
}: {
  text: string;
  x: number;
  y: number;
  direction?: "left" | "right";
}) {
  const lines = text.split("\n");
  const maxLen = Math.max(...lines.map((l) => l.length));
  const bw = Math.max(80, maxLen * 6.5 + 20);
  const bh = lines.length * 16 + 14;
  const tailX = direction === "left" ? x + 14 : x + bw - 14;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={bw}
        height={bh}
        rx="10"
        fill="white"
        stroke="#D4A745"
        strokeWidth="1.5"
        filter="drop-shadow(0 2px 4px rgba(0,0,0,0.12))"
      />
      {/* Tail */}
      <path
        d={`M${tailX - 6} ${y + bh} L${tailX} ${y + bh + 10} L${tailX + 6} ${y + bh} Z`}
        fill="white"
        stroke="#D4A745"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + bw / 2}
          y={y + 14 + i * 16}
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="10"
          fill="#3A1B22"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** Main export — renders chosen character(s) at requested size & pose */
export function CartoonCouple({
  character = "both",
  pose = "idle",
  size = "md",
  className = "",
  animated = true,
  speechBubble,
}: CartoonCoupleProps) {
  const px = SIZE_MAP[size];
  const idPrefix = `cc-${character}-${pose}-${size}`.replace(/[^a-zA-Z0-9-]/g, "");

  if (character === "rachit") {
    const vw = 100;
    const vh = 210;
    return (
      <svg
        viewBox="0 0 100 210"
        width={px}
        height={Math.round(px * (vh / vw))}
        className={className}
        aria-label="Rachit cartoon character"
        xmlns="http://www.w3.org/2000/svg"
      >
        <RachitCharacter idPrefix={idPrefix} animated={animated} pose={pose} />
        {speechBubble && (
          <SpeechBubble text={speechBubble} x={-10} y={-45} direction="right" />
        )}
      </svg>
    );
  }

  if (character === "freya") {
    const vw = 110;
    const vh = 240;
    return (
      <svg
        viewBox="-10 0 120 240"
        width={px}
        height={Math.round(px * (vh / vw))}
        className={className}
        aria-label="Freya cartoon character"
        xmlns="http://www.w3.org/2000/svg"
      >
        <FreyaCharacter idPrefix={idPrefix} animated={animated} pose={pose} />
        {speechBubble && (
          <SpeechBubble text={speechBubble} x={-5} y={-45} direction="left" />
        )}
      </svg>
    );
  }

  // Both characters together
  const vw = 220;
  const vh = 240;
  return (
    <svg
      viewBox="-10 0 230 240"
      width={px}
      height={Math.round(px * (vh / vw))}
      className={className}
      aria-label="Rachit and Freya cartoon characters"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rachit on left */}
      <g transform="translate(0, 32)">
        <RachitCharacter
          idPrefix={`${idPrefix}-r`}
          animated={animated}
          pose={pose}
        />
      </g>
      {/* Freya on right */}
      <g transform="translate(110, 0)">
        <FreyaCharacter
          idPrefix={`${idPrefix}-f`}
          animated={animated}
          pose={pose}
        />
      </g>
      {/* Joined hands between them when "together" */}
      {pose === "together" && (
        <g>
          <path d="M86 174 C96 170 110 170 118 174" fill="none" stroke="#E8C090" strokeWidth="8" strokeLinecap="round" />
          {/* Heart above joined hands */}
          <path
            d="M100 158 C100 153 94 150 94 155 C94 150 88 148 88 153 C88 160 100 168 100 168 C100 168 112 160 112 153 C112 148 106 150 106 155 C106 150 100 153 100 158 Z"
            fill="#C41E3A"
            opacity="0.8"
            className={animated ? "animate-heart-beat" : ""}
          />
        </g>
      )}
      {speechBubble && (
        <SpeechBubble text={speechBubble} x={50} y={-50} direction="left" />
      )}
    </svg>
  );
}
