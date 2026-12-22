"use client";

import { useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { FoodIcon } from "@/components/food-icon";

const LONG_PRESS_MS = 500;

function portionLabel(p: number): string {
  if (p === 0.25) return "¼";
  if (p === 0.5) return "½";
  if (p === 0.75) return "¾";
  return "";
}

interface RecentFood {
  food_item_id: string;
  count: number;
  food_items: {
    id: string;
    name: string;
    emoji: string;
    category: string;
    portion_description: string;
  };
}

interface CommonRecentSectionProps {
  recentFoods: RecentFood[];
  loggedItems: Map<string, number>;
  onToggle: (itemId: string) => void;
  onLongPress?: (itemId: string) => void;
}

function RecentButton({
  item,
  isLogged,
  portions,
  onToggle,
  onLongPress,
}: {
  item: RecentFood;
  isLogged: boolean;
  portions?: number;
  onToggle: (itemId: string) => void;
  onLongPress?: (itemId: string) => void;
}) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didLongPress = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handlePointerDown = useCallback(() => {
    didLongPress.current = false;
    if (!onLongPress) return;
    timerRef.current = setTimeout(() => {
      didLongPress.current = true;
      onLongPress(item.food_item_id);
    }, LONG_PRESS_MS);
  }, [onLongPress, item.food_item_id]);

  const handlePointerUp = useCallback(() => {
    clearTimer();
  }, [clearTimer]);

  const handleClick = useCallback(() => {
    if (didLongPress.current) {
      didLongPress.current = false;
      return;
    }
    onToggle(item.food_item_id);
  }, [onToggle, item.food_item_id]);

  const fractionText = isLogged && portions !== undefined && portions < 1 ? portionLabel(portions) : "";

  return (
    <button
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onContextMenu={(e) => {
        if (onLongPress) {
          e.preventDefault();
          onLongPress(item.food_item_id);
        }
      }}
      className={cn(
        "relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm border transition-all active:scale-95 select-none",
        isLogged
          ? "bg-green-100 border-green-300 text-green-800"
          : "bg-white border-transparent text-gray-700"
      )}
    >
      <FoodIcon emoji={item.food_items.emoji} name={item.food_items.name} className="size-5 text-base" />
      <span className="whitespace-nowrap">{item.food_items.name}</span>
      {fractionText && (
        <span className="text-xs font-bold text-green-700">{fractionText}</span>
      )}
    </button>
  );
}

export function CommonRecentSection({
  recentFoods,
  loggedItems,
  onToggle,
  onLongPress,
}: CommonRecentSectionProps) {
  if (recentFoods.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground">Recent</h3>
      <div className="overflow-x-auto pb-2 -mx-1 px-1">
        <div className="grid grid-rows-2 grid-flow-col gap-2 w-max">
          {recentFoods.map((item) => (
            <RecentButton
              key={item.food_item_id}
              item={item}
              isLogged={loggedItems.has(item.food_item_id)}
              portions={loggedItems.get(item.food_item_id)}
              onToggle={onToggle}
              onLongPress={onLongPress}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
