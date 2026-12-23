"use client";

import { useState, useEffect, useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { FoodIcon } from "@/components/food-icon";
import { Button } from "@/components/ui/button";
import { EmojiPickerGrid } from "./emoji-picker-grid";
import { getEmojiMetadata, COLOR_GROUPS } from "@/lib/utils/food-emoji-data";
import { addCustomFoodItem } from "@/lib/actions/food-items";
import type { FoodCategory, FoodItem } from "@/types/database";

interface AddFoodSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultCategory: FoodCategory;
  onFoodAdded: (item: FoodItem) => void;
}

const CATEGORIES: { value: FoodCategory; label: string }[] = [
  { value: "fruit", label: "Fruit" },
  { value: "vegetable", label: "Veg" },
  { value: "legume", label: "Legume" },
  { value: "other", label: "Other" },
];

const defaultPortion = (category: FoodCategory) =>
  category === "other" ? "1 serving" : "80g";

const toGrams = (value: string) => (value.trim() === "" ? undefined : Number(value));

export function AddFoodSheet({
  open,
  onOpenChange,
  defaultCategory,
  onFoodAdded,
}: AddFoodSheetProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<FoodCategory>(defaultCategory);
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const [portionDescription, setPortionDescription] = useState(defaultPortion(defaultCategory));
  const [fiber, setFiber] = useState("");
  const [protein, setProtein] = useState("");
  const [colorGroup, setColorGroup] = useState("green");
  const [isPending, startTransition] = useTransition();

  // Reset form when sheet opens with new category
  useEffect(() => {
    if (open) {
      setName("");
      setCategory(defaultCategory);
      setSelectedEmoji("");
      setPortionDescription(defaultPortion(defaultCategory));
      setFiber("");
      setProtein("");
      setColorGroup("green");
    }
  }, [open, defaultCategory]);

  const handleCategoryChange = (next: FoodCategory) => {
    // Swap the suggested portion too, unless it's been edited
    if (portionDescription === defaultPortion(category)) {
      setPortionDescription(defaultPortion(next));
    }
    setCategory(next);
  };

  // Update color group when emoji changes
  const handleEmojiSelect = (emoji: string) => {
    setSelectedEmoji(emoji);
    const metadata = getEmojiMetadata(emoji);
    setColorGroup(metadata.defaultColorGroup);
  };

  const isOther = category === "other";

  const handleSubmit = () => {
    if (!name.trim() || !selectedEmoji) return;

    startTransition(async () => {
      const result = await addCustomFoodItem({
        name: name.trim(),
        emoji: selectedEmoji,
        category,
        color_group: colorGroup,
        portion_description: portionDescription.trim() || defaultPortion(category),
        ...(isOther && { fiber_g: toGrams(fiber), protein_g: toGrams(protein) }),
      });

      if (result.error) {
        toast.error(result.error);
      } else if (result.data) {
        onFoodAdded(result.data);
        toast.success(`Added ${result.data.name}`, {
          icon: <FoodIcon emoji={result.data.emoji} name={result.data.name} className="size-5 text-base" />,
        });
        onOpenChange(false);
      }
    });
  };

  // Other foods need at least one number, or logging them would do nothing
  const hasGrams = Number(fiber) > 0 || Number(protein) > 0;
  const isValid =
    name.trim().length >= 1 &&
    name.trim().length <= 50 &&
    selectedEmoji &&
    (!isOther || hasGrams);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
        <SheetHeader>
          <SheetTitle>Add Food Item</SheetTitle>
          <SheetDescription>Add a food that&apos;s missing from the list.</SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-4 px-4 pb-4">
          {/* Name input */}
          <div>
            <label htmlFor="food-name" className="text-sm font-medium mb-1.5 block">
              Name
            </label>
            <input
              id="food-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isOther ? "e.g. Lentil crackers" : "e.g. Dragon fruit"}
              maxLength={50}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <p className="text-xs text-muted-foreground mt-1">{name.length}/50</p>
          </div>

          {/* Category pills */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Category</label>
            <div className="flex gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => handleCategoryChange(cat.value)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                    category === cat.value
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Emoji picker */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Icon</label>
            <EmojiPickerGrid selectedEmoji={selectedEmoji} onSelect={handleEmojiSelect} />
          </div>

          {/* Portion description */}
          <div>
            <label htmlFor="portion-desc" className="text-sm font-medium mb-1.5 block">
              Portion description
            </label>
            <input
              id="portion-desc"
              type="text"
              value={portionDescription}
              onChange={(e) => setPortionDescription(e.target.value)}
              placeholder={isOther ? "e.g. 1 slice" : "e.g. 80g"}
              maxLength={50}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Other foods need rough grams; the rest need a color for the charts */}
          {isOther ? (
            <div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label htmlFor="food-fiber" className="text-sm font-medium mb-1.5 block">
                    Fiber (g)
                  </label>
                  <input
                    id="food-fiber"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100}
                    value={fiber}
                    onChange={(e) => setFiber(e.target.value)}
                    placeholder="0"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor="food-protein" className="text-sm font-medium mb-1.5 block">
                    Protein (g)
                  </label>
                  <input
                    id="food-protein"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100}
                    value={protein}
                    onChange={(e) => setProtein(e.target.value)}
                    placeholder="0"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                For one serving. Fill in at least one; a rough number is fine.
              </p>
            </div>
          ) : (
            <div>
              <label htmlFor="color-group" className="text-sm font-medium mb-1.5 block">
                Color group
              </label>
              <select
                id="color-group"
                value={colorGroup}
                onChange={(e) => setColorGroup(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              >
                {COLOR_GROUPS.map((color) => (
                  <option key={color} value={color}>
                    {color.charAt(0).toUpperCase() + color.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            disabled={!isValid || isPending}
            className="w-full"
          >
            {isPending ? "Adding..." : "Add Food Item"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
