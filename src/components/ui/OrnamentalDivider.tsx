export function OrnamentalDivider({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "crimson" | "ivory";
}) {
  const strokeClass =
    tone === "ivory"
      ? "text-gold-light/85"
      : tone === "crimson"
        ? "text-crimson/70"
        : "text-gold";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${strokeClass} ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-current opacity-60" />
      <svg
        width="36"
        height="22"
        viewBox="0 0 36 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M18 2C15.5 6.5 14 10.5 18 16C22 10.5 20.5 6.5 18 2Z"
          stroke="currentColor"
          strokeWidth="1.25"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path
          d="M18 16C13.5 14 9 11.5 6 7C9.5 7 13.5 9.5 18 16Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M18 16C22.5 14 27 11.5 30 7C26.5 7 22.5 9.5 18 16Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <circle cx="18" cy="19" r="1.5" fill="currentColor" />
        <circle cx="3" cy="11" r="1" fill="currentColor" fillOpacity="0.65" />
        <circle cx="33" cy="11" r="1" fill="currentColor" fillOpacity="0.65" />
      </svg>
      <span className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-current opacity-60" />
    </div>
  );
}

export function RoyalCornerFiligree({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const rotationMap = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-[-1]",
  };

  const posMap = {
    "top-left": "top-2 left-2",
    "top-right": "top-2 right-2",
    "bottom-left": "bottom-2 left-2",
    "bottom-right": "bottom-2 right-2",
  };

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posMap[position]} ${rotationMap[position]} text-gold/65`}
    >
      <path
        d="M2 38V14C2 7.37258 7.37258 2 14 2H38"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M7 30V15C7 10.5817 10.5817 7 15 7H30"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2 2"
      />
      <circle cx="11" cy="11" r="2.2" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}
