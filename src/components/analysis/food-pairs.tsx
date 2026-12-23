import { FoodIcon } from "@/components/food-icon";
import type { FoodPair } from "@/types/analysis";

interface FoodPairsProps {
  pairs: FoodPair[];
}

export function FoodPairs({ pairs }: FoodPairsProps) {
  return (
    <div className="rounded-2xl bg-white p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold">Often Eaten Together</h3>
        <span className="text-xs text-muted-foreground">Past 12 months</span>
      </div>
      {pairs.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Pairs show up once you&apos;ve logged two foods together on several days.
        </p>
      ) : (
        <ul className="grid gap-2 md:grid-cols-2 xl:grid-cols-4">
          {pairs.map(({ foods: [a, b], days }) => (
            <li
              key={`${a.id} ${b.id}`}
              className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs"
            >
              <FoodIcon emoji={a.emoji} name={a.name} className="size-6 text-lg" />
              <FoodIcon emoji={b.emoji} name={b.name} className="size-6 text-lg" />
              <span className="min-w-0 flex-1">
                {a.name} + {b.name}
              </span>
              <span className="shrink-0 text-muted-foreground">{days} days</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
