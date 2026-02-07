"use client";

import type { FoodItem } from "@/types/database";
import { FoodItemCard } from "./food-item-card";

interface FoodItemGridProps {
  items: FoodItem[];
  loggedItemIds: Set<string>;
  optimisticIds: Set<string>;
  onToggle: (itemId: string) => void;
}

export function FoodItemGrid({
  items,
  loggedItemIds,
  optimisticIds,
  onToggle,
}: FoodItemGridProps) {
  if (items.length === 0) {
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
    </div>
  );
}
