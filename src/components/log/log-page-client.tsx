"use client";

import { useState, useOptimistic, useTransition, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { toggleFoodLog, toggleDayLogged, updateFoodLogPortions } from "@/lib/actions/food-log";
import { today } from "@/lib/utils/dates";
import { Button } from "@/components/ui/button";
import { FoodIcon } from "@/components/food-icon";
import { DateHeader } from "./date-header";
import { ProgressRing } from "./progress-ring";
import { CommonRecentSection } from "./common-recent-section";
import { FoodCategoryTabs } from "./food-category-tabs";
import { ServingWeight } from "./serving-weight";
import { MiniCalendar } from "./mini-calendar";
import { FoodSearchInput } from "./food-search-input";
import { AddFoodSheet } from "./add-food-sheet";
import { LEGUME_DAILY_MAX } from "@/lib/utils/constants";
import { countsAsPortion, sumNutrients } from "@/lib/utils/nutrition";
import type { FoodCategory, FoodItem, FoodLogWithItem } from "@/types/database";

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

interface LogPageClientProps {
  initialDate: string;
  foodItems: FoodItem[];
  initialLogs: FoodLogWithItem[];
  recentFoods: RecentFood[];
  initialOtherFoodCounts: Record<string, number>;
  initialDayLogged: boolean;
}

const PORTION_OPTIONS = [
  { value: 0.25, label: "¼" },
  { value: 0.5, label: "½" },
  { value: 0.75, label: "¾" },
  { value: 1, label: "1" },
];

const SERVING_OPTIONS = [
  { value: 0.5, label: "½" },
  { value: 1, label: "1" },
  { value: 1.5, label: "1½" },
  { value: 2, label: "2" },
];

function toastIcon(food?: FoodItem) {
  return food && <FoodIcon emoji={food.emoji} name={food.name} className="size-5 text-base" />;
}

export function LogPageClient({
  initialDate,
  foodItems,
  initialLogs,
  recentFoods,
  initialOtherFoodCounts,
  initialDayLogged,
}: LogPageClientProps) {
  const [date, setDate] = useState(initialDate);
  const [allFoodItems, setAllFoodItems] = useState(foodItems);
  // Kept from the first load, so cards don't move around while you're tapping
  const [otherFoodCounts] = useState(initialOtherFoodCounts);
  const [logs, setLogs] = useState(initialLogs);
  const [dayLogged, setDayLogged] = useState(initialDayLogged);
  const [searchQuery, setSearchQuery] = useState("");
  const [addSheetOpen, setAddSheetOpen] = useState(false);
  const [addSheetCategory, setAddSheetCategory] = useState<FoodCategory>("fruit");
  const [portionPickerItem, setPortionPickerItem] = useState<string | null>(null);
  const [optimisticLogs, addOptimistic] = useOptimistic(
    logs,
    (state: FoodLogWithItem[], foodItemId: string) => {
      const exists = state.find((l) => l.food_item_id === foodItemId);
      if (exists) {
        return state.filter((l) => l.food_item_id !== foodItemId);
      }
      const foodItem = allFoodItems.find((f) => f.id === foodItemId);
      if (!foodItem) return state;
      return [
        ...state,
        {
          id: `optimistic-${foodItemId}`,
          user_id: "",
          food_item_id: foodItemId,
          log_date: date,
          portions: 1,
          food_items: foodItem,
        },
      ];
    }
  );
  const [isPending, startTransition] = useTransition();
  const [optimisticIds, setOptimisticIds] = useState<Set<string>>(new Set());

  // Fetch logs when date changes
  const fetchLogs = useCallback(async (dateStr: string) => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const [logsResult, dayResult] = await Promise.all([
      supabase
        .from("food_logs")
        .select("*, food_items(*)")
        .eq("user_id", user.id)
        .eq("log_date", dateStr),
      supabase
        .from("logged_days")
        .select("id")
        .eq("user_id", user.id)
        .eq("log_date", dateStr)
        .single(),
    ]);

    setLogs((logsResult.data as FoodLogWithItem[]) || []);
    setDayLogged(!!dayResult.data);
  }, []);

  // Correct server timezone mismatch on mount
  useEffect(() => {
    const clientToday = today();
    if (initialDate !== clientToday && date === initialDate) {
      setDate(clientToday);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (date !== initialDate) {
      fetchLogs(date);
    }
  }, [date, initialDate, fetchLogs]);

  const handleDateChange = (newDate: string) => {
    setDate(newDate);
  };

  const isPortionFood = (foodItemId: string) => {
    const foodItem = allFoodItems.find((f) => f.id === foodItemId);
    return !foodItem || countsAsPortion(foodItem);
  };

  const handleToggle = (foodItemId: string) => {
    setOptimisticIds((prev) => new Set([...prev, foodItemId]));

    startTransition(async () => {
      addOptimistic(foodItemId);
      const result = await toggleFoodLog(foodItemId, date, isPortionFood(foodItemId));

      if (result.error) {
        toast.error(result.error);
      } else {
        const foodItem = allFoodItems.find((f) => f.id === foodItemId);
        if (result.action === "added") {
          toast.success(`Added ${foodItem?.name}`, { icon: toastIcon(foodItem) });
        } else {
          toast.success(`Removed ${foodItem?.name}`, { icon: toastIcon(foodItem) });
        }
      }

      // Refresh logs after mutation
      await fetchLogs(date);
      setOptimisticIds((prev) => {
        const next = new Set(prev);
        next.delete(foodItemId);
        return next;
      });
    });
  };

  const handleToggleDayLogged = () => {
    startTransition(async () => {
      const result = await toggleDayLogged(date);
      if (result.error) {
        toast.error(result.error);
      } else if (result.action === "marked") {
        setDayLogged(true);
        toast.success("Day marked as logged (0 portions)");
      } else {
        setDayLogged(false);
        toast.success("Day unmarked");
      }
    });
  };

  const handleLongPress = (foodItemId: string) => {
    setPortionPickerItem(foodItemId);
  };

  const handleUpdatePortions = (foodItemId: string, portions: number) => {
    setPortionPickerItem(null);
    startTransition(async () => {
      const result = await updateFoodLogPortions(
        foodItemId,
        date,
        portions,
        isPortionFood(foodItemId)
      );
      if (result.error) {
        toast.error(result.error);
      } else {
        const foodItem = allFoodItems.find((f) => f.id === foodItemId);
        const unit = isPortionFood(foodItemId) ? "portion" : "serving";
        const label = `${portions} ${unit}${portions > 1 ? "s" : ""}`;
        toast.success(`${foodItem?.name} → ${label}`, { icon: toastIcon(foodItem) });
      }
      await fetchLogs(date);
    });
  };

  const handleAddClick = (category: FoodCategory) => {
    setAddSheetCategory(category);
    setAddSheetOpen(true);
  };

  const handleFoodAdded = (item: FoodItem) => {
    setAllFoodItems((prev) => [...prev, item]);
  };

  // Build loggedItems map: food_item_id -> portions
  const loggedItems = new Map<string, number>();
  for (const l of optimisticLogs) {
    loggedItems.set(l.food_item_id, l.portions);
  }

  // Calculate portions, counting legumes only up to the daily maximum
  const portionLogs = optimisticLogs.filter((l) => countsAsPortion(l.food_items));
  const totalPortions = portionLogs.reduce((sum, l) => sum + l.portions, 0);
  const legumePortions = portionLogs
    .filter((l) => l.food_items.category === "legume")
    .reduce((sum, l) => sum + l.portions, 0);
  const nonLegumePortions = totalPortions - legumePortions;
  const cappedLegume = Math.min(legumePortions, LEGUME_DAILY_MAX);
  const effectivePortions = nonLegumePortions + cappedLegume;

  const nutrients = sumNutrients(optimisticLogs);

  const zeroPortionButton = totalPortions === 0 && (
    <Button
      variant={dayLogged ? "secondary" : "outline"}
      size="sm"
      className="w-full"
      onClick={handleToggleDayLogged}
    >
      {dayLogged ? "Day logged as 0 portions (tap to undo)" : "Log this day as 0 portions"}
    </Button>
  );

  // Portion picker item info
  const pickerFoodItem = portionPickerItem
    ? allFoodItems.find((f) => f.id === portionPickerItem)
    : null;
  const pickerIsPortion = !pickerFoodItem || countsAsPortion(pickerFoodItem);
  const pickerCurrentPortions = portionPickerItem
    ? loggedItems.get(portionPickerItem) ?? 1
    : 1;

  return (
    <>
      {/* Mobile layout */}
      <div className="space-y-4 lg:hidden">
        <DateHeader date={date} onDateChange={handleDateChange} />
        <ProgressRing portions={totalPortions} legumeCapped={effectivePortions} nutrients={nutrients} />
        {zeroPortionButton}
        <CommonRecentSection
          recentFoods={recentFoods}
          loggedItems={loggedItems}
          onToggle={handleToggle}
          onLongPress={handleLongPress}
        />
        <FoodCategoryTabs
          foodItems={allFoodItems}
          loggedItems={loggedItems}
          optimisticIds={optimisticIds}
          otherFoodCounts={otherFoodCounts}
          onToggle={handleToggle}
          onLongPress={handleLongPress}
          onAddClick={handleAddClick}
        />
        <MiniCalendar selectedDate={date} onDateSelect={handleDateChange} />
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:flex lg:gap-6" style={{ height: "calc(100vh - 5rem)" }}>
        {/* Left sidebar */}
        <div className="w-72 shrink-0 flex flex-col gap-4">
          <DateHeader date={date} onDateChange={handleDateChange} />
          <ProgressRing portions={totalPortions} legumeCapped={effectivePortions} nutrients={nutrients} />
          {zeroPortionButton}
          <MiniCalendar selectedDate={date} onDateSelect={handleDateChange} />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 overflow-y-auto">
          <CommonRecentSection
            recentFoods={recentFoods}
            loggedItems={loggedItems}
            onToggle={handleToggle}
            onLongPress={handleLongPress}
          />
          <FoodSearchInput value={searchQuery} onChange={setSearchQuery} />
          <FoodCategoryTabs
            foodItems={allFoodItems}
            loggedItems={loggedItems}
            optimisticIds={optimisticIds}
            otherFoodCounts={otherFoodCounts}
            onToggle={handleToggle}
            onLongPress={handleLongPress}
            onAddClick={handleAddClick}
            searchQuery={searchQuery}
          />
        </div>
      </div>

      {/* Portion Picker Overlay */}
      {portionPickerItem && pickerFoodItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-green-800/40"
          onClick={() => setPortionPickerItem(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl p-5 w-64 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <FoodIcon
                emoji={pickerFoodItem.emoji}
                name={pickerFoodItem.name}
                className="mx-auto size-14 text-4xl"
              />
              <p className="text-sm font-medium mt-1">{pickerFoodItem.name}</p>
              <p className="text-xs text-muted-foreground">
                {pickerIsPortion
                  ? "Adjust portion size"
                  : `How many servings? (${pickerFoodItem.portion_description})`}
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {(pickerIsPortion ? PORTION_OPTIONS : SERVING_OPTIONS).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleUpdatePortions(portionPickerItem, opt.value)}
                  className={`rounded-xl py-2.5 text-sm font-semibold border-2 transition-all ${
                    pickerCurrentPortions === opt.value
                      ? "border-green-500 bg-green-100 text-green-800"
                      : "border-gray-200 bg-white text-gray-700 hover:border-green-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <ServingWeight item={pickerFoodItem} />
            <button
              onClick={() => setPortionPickerItem(null)}
              className="w-full text-xs text-muted-foreground hover:text-gray-600 pt-1"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Add Food Sheet */}
      <AddFoodSheet
        open={addSheetOpen}
        onOpenChange={setAddSheetOpen}
        defaultCategory={addSheetCategory}
        onFoodAdded={handleFoodAdded}
      />
    </>
  );
}
