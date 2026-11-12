export interface GanpatiEmblemProps {
  tone?: "gold" | "crimson";
  size?: "sm" | "md" | "lg";
  showMantra?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 54,
  md: 76,
  lg: 96,
};

/**
 * Auspicious Shree Ganeshaya Namah crest rendered at the opening of the
 * Access Gate, Wax-Seal Envelope, and Hero Greeting.
 */
export function GanpatiEmblem({
  tone = "gold",
  size = "md",
  showMantra = true,
  className = "",
}: GanpatiEmblemProps) {
  const px = SIZE_MAP[size];
  const isLightBackdrop = tone === "crimson";
  const primaryColor = isLightBackdrop ? "#7A1C2E" : "#E8CF92";
  const accentColor = isLightBackdrop ? "#C8A253" : "#F6E2AE";
  const tilakColor = isLightBackdrop ? "#B91C1C" : "#F87171";
  const mantraTextClass = isLightBackdrop
    ? "text-crimson"
    : "text-gold-light";

  return (
    <div
      className={`flex flex-col items-center justify-center text-center ${className}`}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Auspicious Lord Ganesha blessing emblem"
      >
        {/* Outer Floral Aureole Ring */}
        <circle
          cx="60"
          cy="60"
          r="54"
          stroke={accentColor}
          strokeWidth="1.2"
          strokeOpacity="0.55"
          strokeDasharray="3 3"
        />
        <circle
          cx="60"
          cy="60"
          r="48"
          fill={accentColor}
          fillOpacity={isLightBackdrop ? "0.1" : "0.08"}
          stroke={primaryColor}
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />

        {/* Mukut (Royal Three-Tier Crown) */}
        <path
          d="M44 37L48 25L60 18L72 25L76 37H44Z"
          fill={accentColor}
          fillOpacity="0.28"
          stroke={primaryColor}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M49 32H71M52 26H68"
          stroke={accentColor}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="60" cy="14" r="2.6" fill={accentColor} />

        {/* Left & Right Ears */}
        <path
          d="M41 44C30 41 24 50 26 60C28 69 36 72 42 68"
          fill={accentColor}
          fillOpacity="0.16"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M79 44C90 41 96 50 94 60C92 69 84 72 78 68"
          fill={accentColor}
          fillOpacity="0.16"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Forehead Dome & Sacred Tilak */}
        <path
          d="M41 47C41 38 49 34 60 34C71 34 79 38 79 47"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M60 39V46"
          stroke={tilakColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M55 41C57 44 63 44 65 41"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Gentle Eyes */}
        <path
          d="M47 49C49.5 47 52.5 47 54.5 49"
          stroke={primaryColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M65.5 49C67.5 47 70.5 47 73 49"
          stroke={primaryColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Graceful Curved Trunk */}
        <path
          d="M56 53C55 64 56 75 64 81C70 85.5 78 83 79 77C80 72 75 70 72 73"
          stroke={primaryColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Tusks (Ekadanta) */}
        <path
          d="M49 58C46 62 47 66 50 67"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M71 58C73 61 73 63.5 71 65"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Lotus Pedestal */}
        <path
          d="M36 93C44 88 52 88 60 93C68 88 76 88 84 93C76 98 68 99 60 97C52 99 44 98 36 93Z"
          fill={accentColor}
          fillOpacity="0.28"
          stroke={primaryColor}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="102" r="1.8" fill={accentColor} />
        <circle cx="48" cy="100" r="1.2" fill={accentColor} />
        <circle cx="72" cy="100" r="1.2" fill={accentColor} />
      </svg>

      {showMantra && (
        <p
          className={`mt-1.5 text-[10px] font-semibold tracking-[0.26em] uppercase ${mantraTextClass}`}
        >
          || Shree Ganeshaya Namah ||
        </p>
      )}
    </div>
  );
}
