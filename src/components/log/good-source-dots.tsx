import { FIBER_COLOR, PROTEIN_COLOR } from "@/lib/utils/constants";
import { isGoodSource } from "@/lib/utils/nutrition";
import type { FoodItem } from "@/types/database";

const SOURCES = [
  { id: "fiber", label: "Good for fiber", color: FIBER_COLOR },
  { id: "protein", label: "Good for protein", color: PROTEIN_COLOR },
] as const;

/** Dots in a card's corner for foods that are high in fiber or protein. */
export function GoodSourceDots({ item }: { item: FoodItem }) {
  const good = isGoodSource(item);

  return (
    <span className="absolute left-2.5 top-2.5 flex gap-1">
      {SOURCES.filter(({ id }) => good[id]).map(({ id, label, color }) => (
        <span
          key={id}
          role="img"
          aria-label={label}
          className="size-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}

/** Explains the dots, listing only the ones these foods use. */
export function GoodSourceKey({ items }: { items: FoodItem[] }) {
  const used = SOURCES.filter(({ id }) => items.some((item) => isGoodSource(item)[id]));
  if (used.length === 0) return null;

  return (
    <div className="mb-2 flex gap-4 px-1">
      {used.map(({ id, label, color }) => (
        <span key={id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full" style={{ backgroundColor: color }} />
          {label}
        </span>
      ))}
    </div>
  );
}
