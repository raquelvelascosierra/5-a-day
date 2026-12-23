"use client";

import { useState } from "react";
import { FoodIcon } from "@/components/food-icon";
import { cn } from "@/lib/utils";
import { countsAsPortion } from "@/lib/utils/nutrition";
import { SERVING_AMOUNTS, formatAmount, getServingCount } from "@/lib/utils/servings";
import { ServingWeight } from "./serving-weight";
import type { FoodItem } from "@/types/database";

const PORTION_AMOUNTS = [0.25, 0.5, 0.75, 1];

interface AmountPickerProps {
  item: FoodItem;
  /** Kinds of this food to choose from, such as breast and thigh for chicken. */
  kinds: FoodItem[];
  loggedItems: Map<string, number>;
  onPick: (itemId: string, amount: number) => void;
  onRemove: (itemId: string) => void;
  onClose: () => void;
}

export function AmountPicker({
  item,
  kinds,
  loggedItems,
  onPick,
  onRemove,
  onClose,
}: AmountPickerProps) {
  const options = [item, ...kinds];
  const [selectedId, setSelectedId] = useState(
    () => (options.find((o) => loggedItems.has(o.id)) ?? item).id
  );
  const selected = options.find((o) => o.id === selectedId) ?? item;

  const isPortion = countsAsPortion(item);
  const counted = isPortion ? null : getServingCount(selected);
  const isLogged = loggedItems.has(selected.id);
  const currentAmount = loggedItems.get(selected.id) ?? 1;

  let question = `How many servings? (${selected.portion_description})`;
  if (isPortion) question = "Adjust portion size";
  else if (counted) question = `How many ${counted.unit}?`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-green-800/40"
      onClick={onClose}
    >
      <div
        className={cn(
          "bg-white rounded-2xl shadow-xl p-5 space-y-3",
          kinds.length > 0 ? "w-80" : "w-64"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <FoodIcon emoji={item.emoji} name={item.name} className="mx-auto size-14 text-4xl" />
          <p className="text-sm font-medium mt-1">{item.name}</p>
        </div>
        {kinds.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedId(option.id)}
                aria-pressed={option.id === selected.id}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs transition-colors",
                  option.id === selected.id
                    ? "border-green-500 bg-green-100 font-semibold text-green-800"
                    : "border-gray-200 text-gray-700 hover:border-green-300"
                )}
              >
                {option.id === item.id ? "Any kind" : option.name}
                {loggedItems.has(option.id) && " ✓"}
              </button>
            ))}
          </div>
        )}
        <p className="text-center text-xs text-muted-foreground">{question}</p>
        <div className="grid grid-cols-4 gap-2">
          {(isPortion ? PORTION_AMOUNTS : SERVING_AMOUNTS).map((amount) => (
            <button
              key={amount}
              onClick={() => onPick(selected.id, amount)}
              className={cn(
                "rounded-xl py-2.5 text-sm font-semibold border-2 transition-all",
                currentAmount === amount
                  ? "border-green-500 bg-green-100 text-green-800"
                  : "border-gray-200 bg-white text-gray-700 hover:border-green-300"
              )}
            >
              {counted ? amount * counted.count : formatAmount(amount)}
            </button>
          ))}
        </div>
        <ServingWeight item={selected} />
        <div className="flex justify-center gap-6 pt-1 text-xs text-muted-foreground">
          {kinds.length > 0 && isLogged && (
            <button onClick={() => onRemove(selected.id)} className="hover:text-gray-600">
              Remove
            </button>
          )}
          <button onClick={onClose} className="hover:text-gray-600">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
