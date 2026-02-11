"use client";

import { cn } from "@/lib/utils";
import { FOOD_EMOJIS } from "@/lib/utils/food-emoji-data";

interface EmojiPickerGridProps {
  selectedEmoji: string;
  onSelect: (emoji: string) => void;
}

export function EmojiPickerGrid({ selectedEmoji, onSelect }: EmojiPickerGridProps) {
  return (
    <div className="grid grid-cols-8 gap-1.5">
      {FOOD_EMOJIS.map(({ emoji }) => (
        <button
          key={emoji}
          type="button"
          onClick={() => onSelect(emoji)}
          className={cn(
            "flex items-center justify-center text-2xl rounded-lg p-2 transition-all",
            selectedEmoji === emoji
              ? "ring-2 ring-green-500 bg-green-50"
              : "hover:bg-gray-100"
          )}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
