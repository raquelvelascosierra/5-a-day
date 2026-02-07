"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FoodItemGrid } from "./food-item-grid";
import type { FoodItem } from "@/types/database";

interface FoodCategoryTabsProps {
  foodItems: FoodItem[];
  loggedItemIds: Set<string>;
  optimisticIds: Set<string>;
  onToggle: (itemId: string) => void;
}

export function FoodCategoryTabs({
  foodItems,
  loggedItemIds,
  optimisticIds,
  onToggle,
}: FoodCategoryTabsProps) {
  const fruits = foodItems.filter((i) => i.category === "fruit").sort((a, b) => a.name.localeCompare(b.name));
  const vegetables = foodItems.filter((i) => i.category === "vegetable").sort((a, b) => a.name.localeCompare(b.name));
  const legumes = foodItems.filter((i) => i.category === "legume").sort((a, b) => a.name.localeCompare(b.name));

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
        <FoodItemGrid
          items={fruits}
          loggedItemIds={loggedItemIds}
          optimisticIds={optimisticIds}
          onToggle={onToggle}
        />
      </TabsContent>
      <TabsContent value="vegetable" className="mt-3">
        <FoodItemGrid
          items={vegetables}
          loggedItemIds={loggedItemIds}
          optimisticIds={optimisticIds}
          onToggle={onToggle}
        />
      </TabsContent>
      <TabsContent value="legume" className="mt-3">
        <div className="mb-3 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2">
          <p className="text-xs text-amber-800">
            <strong>NHS guideline:</strong> Beans and pulses count as a maximum of 1 of your 5-a-day, no matter how many portions you eat.
          </p>
        </div>
        <FoodItemGrid
          items={legumes}
          loggedItemIds={loggedItemIds}
          optimisticIds={optimisticIds}
          onToggle={onToggle}
        />
      </TabsContent>
    </Tabs>
  );
}
