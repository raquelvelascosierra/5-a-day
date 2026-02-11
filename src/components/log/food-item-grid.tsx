"use client";

import type { FoodItem } from "@/types/database";
import { FoodItemCard } from "./food-item-card";

interface FoodItemGridProps {
  items: FoodItem[];
  loggedItemIds: Set<string>;
  optimisticIds: Set<string>;
  onToggle: (itemId: string) => void;
  onAddClick?: () => void;
}

export function FoodItemGrid({
  items,
  loggedItemIds,
  optimisticIds,
  onToggle,
  onAddClick,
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
          isLogged={loggedItemIds.has(item.id)}
          isOptimistic={optimisticIds.has(item.id)}
          onToggle={onToggle}
        />
      ))}
      {onAddClick && (
        <button
          onClick={onAddClick}
          className="flex flex-col items-center justify-center gap-1 rounded-xl p-3 min-h-[80px] w-full border-2 border-dashed border-gray-300 text-gray-400 hover:border-green-400 hover:text-green-500 transition-colors"
        >
          <span className="text-2xl">+</span>
          <span className="text-xs">Add</span>
        </button>
      )}
    </div>
  );
}
