import { useId } from "react";

export interface RoseDecorProps {
  className?: string;
  size?: number;
  tone?: "crimson" | "blush";
}

/**
 * Dimensional 3D-styled layered SVG rose with leaves for the velvet book,
 * golden scroll, and royal invitation borders.
 */
export function RoseDecor({
  className = "",
  size = 64,
  tone = "crimson",
}: RoseDecorProps) {
  const id = useId().replace(/:/g, "");
  const outerColors =
    tone === "blush"
      ? ["#F4A3B4", "#D85D79", "#A82846"]
      : ["#D9435F", "#9E1B34", "#5B0A1B"];
  const innerColors =
    tone === "blush"
      ? ["#FFD2DC", "#EC7A95", "#B83252"]
      : ["#F2738B", "#B8223E", "#6B0F22"];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={`drop-shadow-[0_6px_12px_rgba(68,12,24,0.28)] ${className}`}
    >
      <defs>
        <radialGradient id={`${id}-outer`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={outerColors[0]} />
          <stop offset="55%" stopColor={outerColors[1]} />
          <stop offset="100%" stopColor={outerColors[2]} />
        </radialGradient>
        <radialGradient id={`${id}-inner`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor={innerColors[0]} />
          <stop offset="60%" stopColor={innerColors[1]} />
          <stop offset="100%" stopColor={innerColors[2]} />
        </radialGradient>
        <linearGradient id={`${id}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4F7A54" />
          <stop offset="100%" stopColor="#234229" />
        </linearGradient>
      </defs>

      {/* Leaves */}
      <path
        d="M18 68 C8 54, 16 36, 36 42 C30 56, 26 64, 18 68 Z"
        fill={`url(#${id}-leaf)`}
      />
      <path
        d="M82 66 C92 52, 84 34, 64 40 C70 54, 74 62, 82 66 Z"
        fill={`url(#${id}-leaf)`}
      />
      <path
        d="M48 86 C36 90, 26 78, 38 66 C48 72, 52 78, 48 86 Z"
        fill={`url(#${id}-leaf)`}
      />

      {/* Outer layered petals */}
      <circle cx="50" cy="48" r="26" fill={`url(#${id}-outer)`} />
      <ellipse
        cx="34"
        cy="42"
        rx="16"
        ry="13"
        transform="rotate(-22 34 42)"
        fill={`url(#${id}-outer)`}
      />
      <ellipse
        cx="66"
        cy="42"
        rx="16"
        ry="13"
        transform="rotate(22 66 42)"
        fill={`url(#${id}-outer)`}
      />
      <ellipse
        cx="50"
        cy="63"
        rx="18"
        ry="12"
        fill={`url(#${id}-outer)`}
      />

      {/* Mid petals */}
      <circle cx="50" cy="47" r="18" fill={`url(#${id}-inner)`} />
      <path
        d="M35 45 C36 33, 64 33, 65 45 C60 56, 40 56, 35 45 Z"
        fill={`url(#${id}-inner)`}
      />

      {/* Center spiral bud */}
      <path
        d="M42 45 C42 38, 58 38, 58 45 C58 51, 45 52, 44 46 C44 42, 53 41, 53 45"
        stroke="#FFE8EE"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
