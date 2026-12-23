"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FoodItemGrid } from "./food-item-grid";
import { LEGUME_DAILY_MAX } from "@/lib/utils/constants";
import { getOtherFoodGroup, type Nutrients, type OtherFoodGroup } from "@/lib/utils/nutrition";
import type { FoodCategory, FoodItem } from "@/types/database";

interface FoodCategoryTabsProps {
  foodItems: FoodItem[];
  loggedItems: Map<string, number>;
  optimisticIds: Set<string>;
  /** Estimated totals for everything logged on the selected day. */
  nutrients: Nutrients;
  onToggle: (itemId: string) => void;
  onLongPress?: (itemId: string) => void;
  onAddClick?: (category: FoodCategory) => void;
  searchQuery?: string;
}

// Four tabs only just fit on a phone, so they sit closer together there.
const TAB_CLASS = "basis-auto gap-1 px-1 sm:gap-1.5 sm:px-2";

const OTHER_GROUPS: {
  id: OtherFoodGroup;
  title: string;
  sortBy: "fiber_g" | "protein_g";
}[] = [
  { id: "fiber", title: "Good for fiber", sortBy: "fiber_g" },
  { id: "protein", title: "Good for protein", sortBy: "protein_g" },
  { id: "lowFiber", title: "Lower in fiber", sortBy: "fiber_g" },
];

export function FoodCategoryTabs({
  foodItems,
  loggedItems,
  optimisticIds,
  nutrients,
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
  const others = filtered.filter((i) => i.category === "other");
  const otherGroups = OTHER_GROUPS.map((group) => ({
    ...group,
    items: others
      .filter((i) => getOtherFoodGroup(i) === group.id)
      .sort((a, b) => (b[group.sortBy] ?? 0) - (a[group.sortBy] ?? 0) || a.name.localeCompare(b.name)),
  })).filter((group) => group.items.length > 0);

  // Scale the bars to every food in the tab, so searching doesn't change them
  const allOthers = foodItems.filter((i) => i.category === "other");
  const nutrientMax = {
    fiber: Math.max(0, ...allOthers.map((i) => i.fiber_g ?? 0)),
    protein: Math.max(0, ...allOthers.map((i) => i.protein_g ?? 0)),
  };

  return (
    <Tabs defaultValue="fruit" className="w-full">
      <TabsList className="flex w-full">
        <TabsTrigger value="fruit" className={TAB_CLASS}>
          Fruit <span className="text-xs text-muted-foreground">({fruits.length})</span>
        </TabsTrigger>
        <TabsTrigger value="vegetable" className={TAB_CLASS}>
          Veg <span className="text-xs text-muted-foreground">({vegetables.length})</span>
        </TabsTrigger>
        <TabsTrigger value="legume" className={TAB_CLASS}>
          Legumes <span className="text-xs text-muted-foreground">({legumes.length})</span>
        </TabsTrigger>
        <TabsTrigger value="other" className={TAB_CLASS}>
          Other <span className="text-xs text-muted-foreground">({others.length})</span>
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
      <TabsContent value="other" className="mt-3 space-y-4">
        <div className="rounded-2xl bg-white px-4 py-3">
          <p className="text-sm font-medium text-gray-900">
            About {Math.round(nutrients.fiber)} g fiber and {Math.round(nutrients.protein)} g protein
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            A rough estimate from everything logged this day. The foods below don&apos;t count toward your portions. Palms, fists and thumbs are the size of your own.
          </p>
        </div>
        {query && others.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-4">No results for &ldquo;{searchQuery}&rdquo;</p>
        )}
        {otherGroups.map((group) => (
          <section key={group.id} className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">{group.title}</h3>
            <FoodItemGrid
              items={group.items}
              loggedItems={loggedItems}
              optimisticIds={optimisticIds}
              onToggle={onToggle}
              onLongPress={onLongPress}
              nutrientMax={nutrientMax}
            />
          </section>
        ))}
        {onAddClick && (
          <FoodItemGrid
            items={[]}
            loggedItems={loggedItems}
            optimisticIds={optimisticIds}
            onToggle={onToggle}
            onAddClick={() => onAddClick("other")}
          />
        )}
      </TabsContent>
    </Tabs>
  );
}
