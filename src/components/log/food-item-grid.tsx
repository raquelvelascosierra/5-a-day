"use client";

import type { FoodItem } from "@/types/database";
import type { Nutrients } from "@/lib/utils/nutrition";
import { FoodItemCard } from "./food-item-card";

interface FoodItemGridProps {
  items: FoodItem[];
  loggedItems: Map<string, number>;
  /** Names of the logged kinds of each food. */
  loggedKinds?: Map<string, string>;
  optimisticIds: Set<string>;
  onToggle: (itemId: string) => void;
  onLongPress?: (itemId: string) => void;
  onAddClick?: () => void;
  nutrientMax?: Nutrients;
}

export function FoodItemGrid({
  items,
  loggedItems,
  loggedKinds,
  optimisticIds,
  onToggle,
  onLongPress,
  onAddClick,
  nutrientMax,
}: FoodItemGridProps) {
  if (items.length === 0 && !onAddClick) {
    return (
      <p className="text-center text-sm text-muted-foreground py-8">
        No items in this category.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-2">
      {items.map((item) => (
        <FoodItemCard
          key={item.id}
          item={item}
          isLogged={loggedItems.has(item.id)}
          portions={loggedItems.get(item.id)}
          loggedKinds={loggedKinds?.get(item.id)}
          isOptimistic={optimisticIds.has(item.id)}
          onToggle={onToggle}
          onLongPress={onLongPress}
          nutrientMax={nutrientMax}
        />
      ))}
      {onAddClick && (
        <button
          onClick={onAddClick}
          className="flex flex-col items-center justify-center gap-1 rounded-2xl p-3 min-h-[80px] w-full border-2 border-dashed border-gray-300 text-gray-500 hover:border-green-400 hover:text-green-600 transition-colors"
        >
          <span className="text-2xl">+</span>
          <span className="text-xs">Add</span>
        </button>
      )}
    </div>
  );
}
