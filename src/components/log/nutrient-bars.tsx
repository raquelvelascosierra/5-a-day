import { FIBER_COLOR, PROTEIN_COLOR } from "@/lib/utils/constants";
import type { FoodItem } from "@/types/database";
import type { Nutrients } from "@/lib/utils/nutrition";

/** Small amounts keep the half gram, since that's the difference between foods. */
const formatGrams = (grams: number) =>
  `${grams < 10 ? Math.round(grams * 2) / 2 : Math.round(grams)} g`;

interface NutrientBarsProps {
  item: FoodItem;
  /** The highest amounts among the foods being compared, which fill the bar. */
  max: Nutrients;
}

/** Fiber and protein in one serving, as bars that compare across cards. */
export function NutrientBars({ item, max }: NutrientBarsProps) {
  const rows = [
    { label: "Fiber", grams: item.fiber_g ?? 0, max: max.fiber, color: FIBER_COLOR },
    { label: "Protein", grams: item.protein_g ?? 0, max: max.protein, color: PROTEIN_COLOR },
  ];

  return (
    <span className="relative mt-auto w-full space-y-1.5 pt-1.5">
      {rows.map((row) => (
        <span key={row.label} className="block">
          <span className="flex justify-between text-[11px] leading-tight text-gray-600">
            <span>{row.label}</span>
            <span className="font-medium tabular-nums">{formatGrams(row.grams)}</span>
          </span>
          <span className="mt-0.5 block h-1 overflow-hidden rounded-full bg-gray-200">
            <span
              className="block h-full rounded-full"
              style={{
                width: `${row.max > 0 ? (row.grams / row.max) * 100 : 0}%`,
                backgroundColor: row.color,
              }}
            />
          </span>
        </span>
      ))}
    </span>
  );
}
