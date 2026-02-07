"use client";

import { cn } from "@/lib/utils";
import type { FoodItem } from "@/types/database";

interface FoodItemCardProps {
  item: FoodItem;
  isLogged: boolean;
  onToggle: (itemId: string) => void;
  isOptimistic?: boolean;
}

export function FoodItemCard({
  item,
  isLogged,
  onToggle,
  isOptimistic,
}: FoodItemCardProps) {
  return (
    <button
      onClick={() => onToggle(item.id)}
      className={cn(
        "flex flex-col items-center gap-1 rounded-xl p-3 transition-all duration-200 active:scale-95 min-h-[80px] w-full border",
        isLogged
          ? "bg-green-50 border-green-300 shadow-sm"
          : "bg-white border-gray-200 hover:border-gray-300",
        isOptimistic && "opacity-70"
      )}
    >
      <span className="text-2xl">{item.emoji}</span>
      <span
        className={cn(
          "text-xs text-center leading-tight",
          isLogged ? "font-medium text-green-800" : "text-gray-600"
        )}
      >
        {item.name}
      </span>
      <span className="text-[10px] text-muted-foreground text-center leading-tight">
        {item.portion_description}
      </span>
    </button>
  );
}
