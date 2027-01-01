"use client";

import { cn } from "@/lib/utils";
import { countsAsPortion } from "@/lib/utils/nutrition";
import { SERVING_AMOUNTS, formatAmount, getServingCount } from "@/lib/utils/servings";
import { PickerPopup } from "./picker-popup";
import { ServingWeight } from "./serving-weight";
import type { FoodItem } from "@/types/database";

const PORTION_AMOUNTS = [0.25, 0.5, 0.75, 1];

interface AmountPickerProps {
  item: FoodItem;
  loggedAmount?: number;
  onPick: (amount: number) => void;
  onClose: () => void;
}

export function AmountPicker({ item, loggedAmount = 1, onPick, onClose }: AmountPickerProps) {
  const isPortion = countsAsPortion(item);
  const counted = isPortion ? null : getServingCount(item);

  let question = `How many servings? (${item.portion_description})`;
  if (isPortion) question = "Adjust portion size";
  else if (counted) question = `How many ${counted.unit}?`;

  return (
    <PickerPopup item={item} onClose={onClose} className="w-64">
      <p className="text-center text-xs text-muted-foreground">{question}</p>
      <div className="grid grid-cols-4 gap-2">
        {(isPortion ? PORTION_AMOUNTS : SERVING_AMOUNTS).map((amount) => (
          <button
            key={amount}
            onClick={() => onPick(amount)}
            className={cn(
              "rounded-xl py-2.5 text-sm font-semibold border-2 transition-all",
              loggedAmount === amount
                ? "border-green-500 bg-green-100 text-green-800"
                : "border-gray-200 bg-white text-gray-700 hover:border-green-300"
            )}
          >
            {counted ? amount * counted.count : formatAmount(amount)}
          </button>
        ))}
      </div>
      <ServingWeight item={item} />
      <div className="flex justify-center pt-1 text-xs text-muted-foreground">
        <button onClick={onClose} className="hover:text-gray-600">
          Cancel
        </button>
      </div>
    </PickerPopup>
  );
}
