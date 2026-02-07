"use client";

import { cn } from "@/lib/utils";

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
  loggedItemIds: Set<string>;
  onToggle: (itemId: string) => void;
}

export function CommonRecentSection({
  recentFoods,
  loggedItemIds,
  onToggle,
}: CommonRecentSectionProps) {
  if (recentFoods.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground">Recent</h3>
      <div className="overflow-x-auto pb-2 -mx-1 px-1">
        <div className="grid grid-rows-2 grid-flow-col gap-2 w-max">
          {recentFoods.map((item) => {
            const isLogged = loggedItemIds.has(item.food_item_id);
            return (
              <button
                key={item.food_item_id}
                onClick={() => onToggle(item.food_item_id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm border transition-all active:scale-95",
                  isLogged
                    ? "bg-green-50 border-green-300 text-green-800"
                    : "bg-white border-gray-200 text-gray-700"
                )}
              >
                <span>{item.food_items.emoji}</span>
                <span className="whitespace-nowrap">{item.food_items.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
