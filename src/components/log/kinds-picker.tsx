"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatAmount, getServingCount } from "@/lib/utils/servings";
import { PickerPopup } from "./picker-popup";
import type { FoodItem } from "@/types/database";

const STEP = 0.5;
const MAX_SERVINGS = 10;

interface KindsPickerProps {
  item: FoodItem;
  /** Kinds of this food, such as breast and thigh for chicken. */
  kinds: FoodItem[];
  loggedItems: Map<string, number>;
  /** Gets only the amounts that changed. */
  onSave: (changes: Map<string, number>) => void;
  onClose: () => void;
}

/** Lists the kinds of a food, each with its own amount, so several can be logged at once. */
export function KindsPicker({ item, kinds, loggedItems, onSave, onClose }: KindsPickerProps) {
  const [changes, setChanges] = useState<Map<string, number>>(new Map());
  const getAmount = (id: string) => changes.get(id) ?? loggedItems.get(id) ?? 0;

  const handleChange = (id: string, amount: number) => {
    const next = new Map(changes).set(id, amount);
    // Naming the kind replaces a quick tap on the card, so it isn't counted twice
    const isNewKind = id !== item.id && getAmount(id) === 0;
    if (isNewKind && loggedItems.has(item.id) && !changes.has(item.id)) next.set(item.id, 0);
    setChanges(next);
  };

  const handleSave = () =>
    onSave(new Map([...changes].filter(([id, amount]) => amount !== (loggedItems.get(id) ?? 0))));

  return (
    <PickerPopup item={item} onClose={onClose} className="w-[21rem] max-w-[calc(100vw-2rem)]">
      <ul className="max-h-[55vh] divide-y divide-gray-100 overflow-y-auto">
        {[item, ...kinds].map((option) => (
          <KindRow
            key={option.id}
            option={option}
            label={option.id === item.id ? "Any kind" : option.name}
            amount={getAmount(option.id)}
            onChange={(amount) => handleChange(option.id, amount)}
          />
        ))}
      </ul>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onClose}
          className="rounded-xl border-2 border-gray-200 py-2.5 text-sm font-semibold text-gray-700 hover:border-green-300"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="rounded-xl border-2 border-green-500 bg-green-100 py-2.5 text-sm font-semibold text-green-800"
        >
          Done
        </button>
      </div>
    </PickerPopup>
  );
}

interface KindRowProps {
  option: FoodItem;
  label: string;
  amount: number;
  onChange: (amount: number) => void;
}

function KindRow({ option, label, amount, onChange }: KindRowProps) {
  const counted = getServingCount(option);
  const weight = option.uncooked_weight
    ? `${option.uncooked_weight} uncooked, ${option.weight} cooked`
    : option.weight;
  const buttonClass =
    "flex size-9 items-center justify-center rounded-full border border-gray-200 text-gray-700 hover:border-green-300 disabled:opacity-30";

  return (
    <li className="flex items-center gap-1 py-2">
      <div className="min-w-0 flex-1">
        <p className={cn("text-sm", amount > 0 && "font-semibold text-green-800")}>{label}</p>
        <p className="text-xs text-muted-foreground">{option.portion_description}</p>
        {weight && <p className="text-xs text-muted-foreground">{weight}</p>}
      </div>
      <button
        onClick={() => onChange(Math.max(0, amount - STEP))}
        disabled={amount === 0}
        aria-label={`Less ${label}`}
        className={buttonClass}
      >
        <Minus className="size-4" />
      </button>
      <span
        aria-label={`${label} amount`}
        className={cn(
          "w-10 text-center text-sm tabular-nums",
          amount > 0 ? "font-semibold text-green-800" : "text-gray-400"
        )}
      >
        {counted ? amount * counted.count : formatAmount(amount)}
        {counted && (
          <span className="block text-[10px] leading-tight font-normal text-muted-foreground">
            {counted.unit.split(" ").pop()}
          </span>
        )}
      </span>
      <button
        onClick={() => onChange(Math.min(MAX_SERVINGS, amount + STEP))}
        disabled={amount >= MAX_SERVINGS}
        aria-label={`More ${label}`}
        className={buttonClass}
      >
        <Plus className="size-4" />
      </button>
    </li>
  );
}
