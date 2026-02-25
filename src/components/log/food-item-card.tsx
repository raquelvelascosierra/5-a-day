"use client";

import { useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import type { FoodItem } from "@/types/database";

const LONG_PRESS_MS = 500;

function portionLabel(p: number): string {
  if (p === 0.25) return "¼";
  if (p === 0.5) return "½";
  if (p === 0.75) return "¾";
  return "";
}

interface FoodItemCardProps {
  item: FoodItem;
  isLogged: boolean;
  portions?: number;
  onToggle: (itemId: string) => void;
  onLongPress?: (itemId: string) => void;
  isOptimistic?: boolean;
}

export function FoodItemCard({
  item,
  isLogged,
  portions,
  onToggle,
  onLongPress,
  isOptimistic,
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
  const fractionText = isPartial ? portionLabel(portions) : "";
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
        "relative flex flex-col items-center gap-1 rounded-xl p-3 transition-all duration-200 active:scale-95 min-h-[80px] w-full border select-none overflow-hidden",
        isLogged
          ? isPartial
            ? "border-green-300 shadow-sm"
            : "bg-green-50 border-green-300 shadow-sm"
          : "bg-white border-gray-200 hover:border-gray-300",
        isOptimistic && "opacity-70"
      )}
    >
      {/* Partial portion fill — green fill rising from the bottom */}
      {isPartial && (
        <div
          className="absolute inset-x-0 bottom-0 bg-green-50 transition-all duration-300 rounded-b-xl"
          style={{ height: `${fillPercent}%` }}
        />
      )}
      {/* Card content (above the fill) */}
      <span className="relative text-2xl">{item.emoji}</span>
      <span
        className={cn(
          "relative text-xs text-center leading-tight",
          isLogged ? "font-medium text-green-800" : "text-gray-600"
        )}
      >
        {item.name}
      </span>
      <span className="relative text-[10px] text-muted-foreground text-center leading-tight">
        {item.portion_description}
      </span>
      {fractionText && (
        <span className="absolute top-1 right-1.5 text-xs font-bold text-green-700 bg-green-100 rounded-full w-5 h-5 flex items-center justify-center">
          {fractionText}
        </span>
      )}
    </button>
  );
}
