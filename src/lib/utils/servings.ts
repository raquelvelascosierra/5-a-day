import type { FoodItem } from "@/types/database";

const FRACTIONS: Record<string, string> = { "0.25": "¼", "0.5": "½", "0.75": "¾" };

/** Writes an amount the short way, such as 1½. */
export function formatAmount(amount: number): string {
  const whole = Math.floor(amount);
  const fraction = FRACTIONS[amount - whole];
  if (!fraction) return String(amount);
  return whole > 0 ? `${whole}${fraction}` : fraction;
}

export const SERVING_AMOUNTS = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4];

/**
 * For a food that's counted, such as "8 large shrimp", gives the number in one
 * serving and what is counted. Null when half a serving isn't a whole number.
 */
export function getServingCount(
  item: Pick<FoodItem, "portion_description">
): { count: number; unit: string } | null {
  const match = item.portion_description.match(/^(\d+) ([^,]+)$/);
  if (!match || Number(match[1]) % 2 !== 0) return null;
  return { count: Number(match[1]), unit: match[2] };
}

/** Says how much was logged, such as "12 large shrimp" or "1.5 servings". */
export function describeServings(item: FoodItem, servings: number): string {
  const counted = getServingCount(item);
  if (!counted) return `${servings} serving${servings > 1 ? "s" : ""}`;
  const total = servings * counted.count;
  return `${total} ${total === 1 ? counted.unit.replace(/s$/, "") : counted.unit}`;
}
