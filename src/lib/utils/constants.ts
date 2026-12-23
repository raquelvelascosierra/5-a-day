/** A good day is anywhere in this range of portions. */
export const TARGET_MIN = 3;
export const TARGET_MAX = 5;

/** A range of daily values, shaded on the charts. */
export interface TargetRange {
  min: number;
  max: number;
}

export const PORTIONS_RANGE: TargetRange = { min: TARGET_MIN, max: TARGET_MAX };
/** Grams. EFSA and the WHO advise at least 25 g for adults, and the UK 30 g. */
export const FIBER_RANGE: TargetRange = { min: 25, max: 30 };
/** Grams. The FDA daily value of 50 g, up to 1.2 g per kg for a 62 kg adult. */
export const PROTEIN_RANGE: TargetRange = { min: 50, max: 75 };

/** What fills the fiber and protein circles: the FDA daily values, in grams. */
export const FIBER_DAILY_VALUE = 28;
export const PROTEIN_DAILY_VALUE = 50;

/** Foods logged before this day are placeholders, so they can't be analyzed. */
export const FOOD_DATA_START = "2026-02-07";

export const PORTIONS_COLOR = "#5f8a70";
export const FIBER_COLOR = "#6f88b8";
export const PROTEIN_COLOR = "#dba968";

/** Legume portions that count each day. The NHS counts 1; this app counts 2. */
export const LEGUME_DAILY_MAX = 2;

export const CATEGORY_LABELS: Record<string, string> = {
  fruit: "Fruit",
  vegetable: "Vegetables",
  legume: "Legumes",
  other: "Other",
};

export const COLOR_MAP: Record<string, string> = {
  red: "#cf6f62",
  orange: "#e3a05c",
  yellow: "#d9b84f",
  green: "#6e9767",
  blue: "#6f88b8",
  purple: "#8e78a8",
  white: "#efede6",
  beige: "#d9be8c",
  brown: "#8a6248",
};

export function getProgressMessage(portions: number): string {
  if (portions >= TARGET_MAX) return "That's your 5-a-day";
  if (portions >= TARGET_MIN) return "A good day of fruit and veg";
  if (portions > 0) return "Every portion counts";
  return "Nothing logged yet";
}
