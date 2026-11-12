import type { DoodleStickerKey } from "@/types";

export function DoodleRingSparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="29"
        r="11"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M19 16L24 10L29 16L24 20L19 16Z"
        fill="#E8CF92"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M11 13L13 9L15 13L19 15L15 17L13 21L11 17L7 15L11 13Z"
        fill="#C8A253"
      />
      <path
        d="M36 9V15M33 12H39"
        stroke="#C8A253"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleMarigoldHearts({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="18" r="7" fill="#F59E0B" fillOpacity="0.3" stroke="#D97706" strokeWidth="1.8" />
      <circle cx="16" cy="18" r="2.8" fill="#D97706" />
      <path
        d="M32 23C29.2 18.5 23 19.5 23 25C23 30 32 36 32 36C32 36 41 30 41 25C41 19.5 34.8 18.5 32 23Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14 33C18 38 22 39 27 38"
        stroke="#C8A253"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

export function DoodleDhol({ className = "" }: { className?: string }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="24"
        cy="26"
        rx="14"
        ry="9"
        fill="#C8A253"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="2"
      />
      <ellipse cx="12" cy="26" rx="3.5" ry="8.5" fill="#FAF5EB" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="36" cy="26" rx="3.5" ry="8.5" fill="#FAF5EB" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M15 19L20 33L24 18L29 33L33 19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 8V14M18 8L24 6V12" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DoodleKapurthalaHeritage({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 35H41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M12 35V24L16 20L20 24V35"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M20 35V20C20 17 22 14 24 12C26 14 28 17 28 20V35"
        fill="#C8A253"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M28 35V24L32 20L36 24V35"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13 39H35" stroke="#C8A253" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function DoodleKalash({ className = "" }: { className?: string }) {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 20H30L33 28C33 34 29 38 24 38C19 38 15 34 15 28L18 20Z"
        fill="#C8A253"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="24" cy="15" r="4.5" fill="#D97706" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M18 18C14 14 11 14 10 17M30 18C34 14 37 14 38 17"
        stroke="#16655B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

const DOODLE_MAP: Record<
  DoodleStickerKey,
  (props: { className?: string }) => React.JSX.Element
> = {
  "ring-sparkle": DoodleRingSparkle,
  "marigold-hearts": DoodleMarigoldHearts,
  "dhol-beats": DoodleDhol,
  "kapurthala-heritage": DoodleKapurthalaHeritage,
  "lotus-blessing": DoodleKalash,
};

export function DoodleSticker({
  doodleKey,
  className = "",
}: {
  doodleKey: DoodleStickerKey;
  className?: string;
}) {
  const Icon = DOODLE_MAP[doodleKey] ?? DoodleRingSparkle;
  return <Icon className={className} />;
}
