"use client";

import { useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { FoodIcon } from "@/components/food-icon";
import { formatAmount } from "@/lib/utils/servings";
import type { Nutrients } from "@/lib/utils/nutrition";
import { GoodSourceDots } from "./good-source-dots";
import { NutrientBars } from "./nutrient-bars";
import type { FoodItem } from "@/types/database";

const LONG_PRESS_MS = 500;

interface FoodItemCardProps {
  item: FoodItem;
  isLogged: boolean;
  portions?: number;
  /** Kinds of this food that are logged, shown in place of the serving size. */
  loggedKinds?: string;
  onToggle: (itemId: string) => void;
  onLongPress?: (itemId: string) => void;
  isOptimistic?: boolean;
  /** Shows fiber and protein bars, scaled to these amounts. */
  nutrientMax?: Nutrients;
}

export function FoodItemCard({
  item,
  isLogged,
  portions,
  loggedKinds,
  onToggle,
  onLongPress,
  isOptimistic,
  nutrientMax,
}: FoodItemCardProps) {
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
      onLongPress(item.id);
    }, LONG_PRESS_MS);
  }, [onLongPress, item.id]);

  const handlePointerUp = useCallback(() => {
    clearTimer();
  }, [clearTimer]);

  const handleClick = useCallback(() => {
    if (didLongPress.current) {
      didLongPress.current = false;
      return;
    }
    onToggle(item.id);
  }, [onToggle, item.id]);

  const isPartial = isLogged && portions !== undefined && portions < 1;
  const amountText = isLogged && portions !== undefined && portions !== 1 ? formatAmount(portions) : "";
  // Fill percentage for the visual indicator (bottom-up fill)
  const fillPercent = isPartial ? Math.round(portions * 100) : 0;

  return (
    <button
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onContextMenu={(e) => {
        if (onLongPress) {
          e.preventDefault();
          onLongPress(item.id);
        }
      }}
      className={cn(
        "relative flex flex-col items-center gap-1 rounded-2xl p-3 transition-all duration-200 active:scale-95 min-h-[80px] w-full border select-none overflow-hidden",
        isLogged
          ? isPartial
            ? "bg-white border-green-300"
            : "bg-green-100 border-green-300"
          : "bg-white border-transparent hover:border-gray-300",
        isOptimistic && "opacity-70"
      )}
    >
      {/* Partial portion fill — green fill rising from the bottom */}
      {isPartial && (
        <div
          className="absolute inset-x-0 bottom-0 bg-green-100 transition-all duration-300 rounded-b-2xl"
          style={{ height: `${fillPercent}%` }}
        />
      )}
      {/* Card content (above the fill) */}
      <FoodIcon emoji={item.emoji} name={item.name} className="relative size-10 text-3xl" />
      <span
        className={cn(
          "relative text-xs text-center leading-tight",
          isLogged ? "font-medium text-green-800" : "text-gray-600"
        )}
      >
        {item.name}
      </span>
      <span className="relative text-[11px] text-muted-foreground text-center leading-tight">
        {loggedKinds || item.portion_description}
      </span>
      {nutrientMax ? (
        <NutrientBars item={item} max={nutrientMax} />
      ) : (
        <GoodSourceDots item={item} />
      )}
      {amountText && (
        <span className="absolute top-1 right-1.5 text-xs font-bold text-white bg-green-600 rounded-full min-w-5 px-1 h-5 flex items-center justify-center">
          {amountText}
        </span>
      )}
    </button>
  );
}
