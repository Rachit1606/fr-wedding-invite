import type { EventThemeKey } from "@/types";

export interface EventThemeStyle {
  accentBorderClass: string;
  headerGradientClass: string;
  badgeClass: string;
  pillTextClass: string;
  dotColorClass: string;
  categoryLabel: string;
}

const DEFAULT_THEME: EventThemeStyle = {
  accentBorderClass: "border-gold/45",
  headerGradientClass: "from-[#FAF1DF] via-[#FAF5EB] to-[#F3E8D6]",
  badgeClass: "border-gold/50 bg-gold/15 text-ink",
  pillTextClass: "text-crimson",
  dotColorClass: "bg-gold",
  categoryLabel: "Celebration",
};

/**
 * Open/Closed theme lookup registry:
 * Adding a new event or theme key to JSON requires zero modifications to EventCard JSX.
 */
const EVENT_THEME_REGISTRY: Record<string, EventThemeStyle> = {
  "champagne-royal": {
    accentBorderClass: "border-[#C8A253]/55",
    headerGradientClass: "from-[#FBF4E4] via-[#F7ECDA] to-[#EFE0C7]",
    badgeClass: "border-[#C8A253]/50 bg-[#C8A253]/15 text-[#5E4212]",
    pillTextClass: "text-[#7A5619]",
    dotColorClass: "bg-[#C8A253]",
    categoryLabel: "Ring Ceremony",
  },
  "marigold-sun": {
    accentBorderClass: "border-[#E89B25]/55",
    headerGradientClass: "from-[#FFF8E4] via-[#FDF0CC] to-[#FAE4AE]",
    badgeClass: "border-[#E89B25]/50 bg-[#E89B25]/15 text-[#7C4A03]",
    pillTextClass: "text-[#9A5B06]",
    dotColorClass: "bg-[#E89B25]",
    categoryLabel: "Morning Ritual",
  },
  "emerald-botanical": {
    accentBorderClass: "border-[#16655B]/45",
    headerGradientClass: "from-[#EEF7F4] via-[#E5F2EE] to-[#D8EBE5]",
    badgeClass: "border-[#16655B]/40 bg-[#16655B]/12 text-[#114B44]",
    pillTextClass: "text-[#16655B]",
    dotColorClass: "bg-[#16655B]",
    categoryLabel: "Garden Courtyard",
  },
  "phulkari-midnight": {
    accentBorderClass: "border-[#9D174D]/45",
    headerGradientClass: "from-[#FCF0F5] via-[#F8E2EB] to-[#F2D5E3]",
    badgeClass: "border-[#9D174D]/40 bg-[#9D174D]/12 text-[#7A123D]",
    pillTextClass: "text-[#9D174D]",
    dotColorClass: "bg-[#C21E56]",
    categoryLabel: "Folk Night",
  },
  "crimson-heritage": {
    accentBorderClass: "border-[#7A1C2E]/50",
    headerGradientClass: "from-[#FBF0F2] via-[#F7E5E8] to-[#EFE0D6]",
    badgeClass: "border-[#7A1C2E]/40 bg-[#7A1C2E]/12 text-[#6B1829]",
    pillTextClass: "text-[#6B1829]",
    dotColorClass: "bg-[#7A1C2E]",
    categoryLabel: "Sacred Pheras",
  },
  "velvet-gala": {
    accentBorderClass: "border-[#3B2F4A]/45",
    headerGradientClass: "from-[#F4F1F8] via-[#EBE6F2] to-[#E2DCEB]",
    badgeClass: "border-[#3B2F4A]/40 bg-[#3B2F4A]/12 text-[#2E233C]",
    pillTextClass: "text-[#3B2F4A]",
    dotColorClass: "bg-[#3B2F4A]",
    categoryLabel: "Grand Gala",
  },
};

export function resolveEventTheme(themeKey: EventThemeKey): EventThemeStyle {
  return EVENT_THEME_REGISTRY[themeKey] ?? DEFAULT_THEME;
}
