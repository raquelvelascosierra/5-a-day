"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FoodItemGrid } from "./food-item-grid";
import { LEGUME_DAILY_MAX } from "@/lib/utils/constants";
import type { FoodItem } from "@/types/database";

interface FoodCategoryTabsProps {
  foodItems: FoodItem[];
  loggedItems: Map<string, number>;
  optimisticIds: Set<string>;
  onToggle: (itemId: string) => void;
  onLongPress?: (itemId: string) => void;
  onAddClick?: (category: "fruit" | "vegetable" | "legume") => void;
  searchQuery?: string;
}

export function FoodCategoryTabs({
  foodItems,
  loggedItems,
  optimisticIds,
  onToggle,
  onLongPress,
  onAddClick,
  searchQuery,
}: FoodCategoryTabsProps) {
  const query = searchQuery?.toLowerCase().trim() ?? "";

  const filtered = query
    ? foodItems.filter((i) => i.name.toLowerCase().includes(query))
    : foodItems;

  const fruits = filtered.filter((i) => i.category === "fruit").sort((a, b) => a.name.localeCompare(b.name));
  const vegetables = filtered.filter((i) => i.category === "vegetable").sort((a, b) => a.name.localeCompare(b.name));
  const legumes = filtered.filter((i) => i.category === "legume").sort((a, b) => a.name.localeCompare(b.name));

  return (
    <Tabs defaultValue="fruit" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="fruit">
          Fruit <span className="ml-1 text-xs text-muted-foreground">({fruits.length})</span>
        </TabsTrigger>
        <TabsTrigger value="vegetable">
          Veg <span className="ml-1 text-xs text-muted-foreground">({vegetables.length})</span>
        </TabsTrigger>
        <TabsTrigger value="legume" className="relative">
          Legumes <span className="ml-1 text-xs text-muted-foreground">({legumes.length})</span>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="fruit" className="mt-3">
        {query && fruits.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-4">No results for &ldquo;{searchQuery}&rdquo;</p>
        )}
        <FoodItemGrid
          items={fruits}
          loggedItems={loggedItems}
          optimisticIds={optimisticIds}
          onToggle={onToggle}
          onLongPress={onLongPress}
          onAddClick={onAddClick ? () => onAddClick("fruit") : undefined}
        />
      </TabsContent>
      <TabsContent value="vegetable" className="mt-3">
        {query && vegetables.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-4">No results for &ldquo;{searchQuery}&rdquo;</p>
        )}
        <FoodItemGrid
          items={vegetables}
          loggedItems={loggedItems}
          optimisticIds={optimisticIds}
          onToggle={onToggle}
          onLongPress={onLongPress}
          onAddClick={onAddClick ? () => onAddClick("vegetable") : undefined}
        />
      </TabsContent>
      <TabsContent value="legume" className="mt-3">
        <div className="mb-3 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2">
          <p className="text-xs text-amber-800">
            Legumes count for up to {LEGUME_DAILY_MAX} portions a day, no matter how many you eat.
          </p>
        </div>
        {query && legumes.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-4">No results for &ldquo;{searchQuery}&rdquo;</p>
        )}
        <FoodItemGrid
          items={legumes}
          loggedItems={loggedItems}
          optimisticIds={optimisticIds}
          onToggle={onToggle}
          onLongPress={onLongPress}
          onAddClick={onAddClick ? () => onAddClick("legume") : undefined}
        />
      </TabsContent>
    </Tabs>
  );
}
