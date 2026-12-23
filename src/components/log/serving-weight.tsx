import type { FoodItem } from "@/types/database";

/** What one serving weighs, before and after cooking, for use at the store. */
export function ServingWeight({ item }: { item: FoodItem }) {
  if (!item.weight) return null;

  const weights = item.uncooked_weight
    ? [
        { label: "Uncooked", value: item.uncooked_weight },
        { label: "Cooked", value: item.weight },
      ]
    : [{ label: null, value: item.weight }];

  return (
    <div className="rounded-xl bg-gray-50 px-3 py-2 text-center">
      <p className="text-xs text-muted-foreground">1 serving is about</p>
      <div className="mt-1 flex justify-around">
        {weights.map(({ label, value }) => (
          <div key={value + label}>
            <p className="text-sm font-semibold text-gray-900">{value}</p>
            {label && <p className="text-xs text-muted-foreground">{label}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
