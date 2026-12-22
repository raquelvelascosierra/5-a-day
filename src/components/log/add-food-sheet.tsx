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
import type { FoodItem } from "@/types/database";

interface AddFoodSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultCategory: "fruit" | "vegetable" | "legume";
  onFoodAdded: (item: FoodItem) => void;
}

const CATEGORIES = [
  { value: "fruit" as const, label: "Fruit" },
  { value: "vegetable" as const, label: "Veg" },
  { value: "legume" as const, label: "Legume" },
];

export function AddFoodSheet({
  open,
  onOpenChange,
  defaultCategory,
  onFoodAdded,
}: AddFoodSheetProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<"fruit" | "vegetable" | "legume">(defaultCategory);
  const [selectedEmoji, setSelectedEmoji] = useState("");
  const [portionDescription, setPortionDescription] = useState("80g");
  const [colorGroup, setColorGroup] = useState("green");
  const [isPending, startTransition] = useTransition();

  // Reset form when sheet opens with new category
  useEffect(() => {
    if (open) {
      setName("");
      setCategory(defaultCategory);
      setSelectedEmoji("");
      setPortionDescription("80g");
      setColorGroup("green");
    }
  }, [open, defaultCategory]);

  // Update color group when emoji changes
  const handleEmojiSelect = (emoji: string) => {
    setSelectedEmoji(emoji);
    const metadata = getEmojiMetadata(emoji);
    setColorGroup(metadata.defaultColorGroup);
  };

  const handleSubmit = () => {
    if (!name.trim() || !selectedEmoji) return;

    startTransition(async () => {
      const result = await addCustomFoodItem({
        name: name.trim(),
        emoji: selectedEmoji,
        category,
        color_group: colorGroup,
        portion_description: portionDescription.trim() || "80g",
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

  const isValid = name.trim().length >= 1 && name.trim().length <= 50 && selectedEmoji;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
        <SheetHeader>
          <SheetTitle>Add Food Item</SheetTitle>
          <SheetDescription>Add a fruit, vegetable, or legume that&apos;s missing from the list.</SheetDescription>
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
              placeholder="e.g. Dragon fruit"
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
                  onClick={() => setCategory(cat.value)}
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
              placeholder="e.g. 80g"
              maxLength={50}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Color group dropdown */}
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
