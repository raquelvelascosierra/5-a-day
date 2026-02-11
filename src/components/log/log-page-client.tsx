"use client";

import { useState, useOptimistic, useTransition, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { toggleFoodLog, toggleDayLogged } from "@/lib/actions/food-log";
import { today } from "@/lib/utils/dates";
import { Button } from "@/components/ui/button";
import { DateHeader } from "./date-header";
import { ProgressRing } from "./progress-ring";
import { CommonRecentSection } from "./common-recent-section";
import { FoodCategoryTabs } from "./food-category-tabs";
import { MiniCalendar } from "./mini-calendar";
import { FoodSearchInput } from "./food-search-input";
import { AddFoodSheet } from "./add-food-sheet";
import type { FoodItem, FoodLogWithItem } from "@/types/database";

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
  initialDayLogged: boolean;
}

export function LogPageClient({
  initialDate,
  foodItems,
  initialLogs,
  recentFoods,
  initialDayLogged,
}: LogPageClientProps) {
  const [date, setDate] = useState(initialDate);
  const [allFoodItems, setAllFoodItems] = useState(foodItems);
  const [logs, setLogs] = useState(initialLogs);
  const [dayLogged, setDayLogged] = useState(initialDayLogged);
  const [searchQuery, setSearchQuery] = useState("");
  const [addSheetOpen, setAddSheetOpen] = useState(false);
  const [addSheetCategory, setAddSheetCategory] = useState<"fruit" | "vegetable" | "legume">("fruit");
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

  useEffect(() => {
    if (date !== initialDate) {
      fetchLogs(date);
    }
  }, [date, initialDate, fetchLogs]);

  const handleDateChange = (newDate: string) => {
    setDate(newDate);
  };

  const handleToggle = (foodItemId: string) => {
    setOptimisticIds((prev) => new Set([...prev, foodItemId]));

    startTransition(async () => {
      addOptimistic(foodItemId);
      const result = await toggleFoodLog(foodItemId, date);

      if (result.error) {
        toast.error(result.error);
      } else {
        const foodItem = allFoodItems.find((f) => f.id === foodItemId);
        if (result.action === "added") {
          toast.success(`Added ${foodItem?.emoji} ${foodItem?.name}`);
        } else {
          toast.success(`Removed ${foodItem?.emoji} ${foodItem?.name}`);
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

  const handleAddClick = (category: "fruit" | "vegetable" | "legume") => {
    setAddSheetCategory(category);
    setAddSheetOpen(true);
  };

  const handleFoodAdded = (item: FoodItem) => {
    setAllFoodItems((prev) => [...prev, item]);
  };

  // Calculate portions with NHS legume rule
  const loggedItemIds = new Set(optimisticLogs.map((l) => l.food_item_id));
  const totalPortions = optimisticLogs.reduce((sum, l) => sum + l.portions, 0);
  const legumePortions = optimisticLogs
    .filter((l) => l.food_items.category === "legume")
    .reduce((sum, l) => sum + l.portions, 0);
  const nonLegumePortions = totalPortions - legumePortions;
  const cappedLegume = Math.min(legumePortions, 1);
  const effectivePortions = nonLegumePortions + cappedLegume;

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

  return (
    <>
      {/* Mobile layout */}
      <div className="space-y-4 lg:hidden">
        <DateHeader date={date} onDateChange={handleDateChange} />
        <ProgressRing portions={totalPortions} legumeCapped={effectivePortions} />
        {zeroPortionButton}
        <CommonRecentSection
          recentFoods={recentFoods}
          loggedItemIds={loggedItemIds}
          onToggle={handleToggle}
        />
        <FoodCategoryTabs
          foodItems={allFoodItems}
          loggedItemIds={loggedItemIds}
          optimisticIds={optimisticIds}
          onToggle={handleToggle}
          onAddClick={handleAddClick}
        />
        <MiniCalendar selectedDate={date} onDateSelect={handleDateChange} />
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:flex lg:gap-6" style={{ height: "calc(100vh - 5rem)" }}>
        {/* Left sidebar */}
        <div className="w-72 shrink-0 flex flex-col gap-4">
          <DateHeader date={date} onDateChange={handleDateChange} />
          <ProgressRing portions={totalPortions} legumeCapped={effectivePortions} />
          {zeroPortionButton}
          <MiniCalendar selectedDate={date} onDateSelect={handleDateChange} />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col gap-4 min-w-0 overflow-y-auto">
          <CommonRecentSection
            recentFoods={recentFoods}
            loggedItemIds={loggedItemIds}
            onToggle={handleToggle}
          />
          <FoodSearchInput value={searchQuery} onChange={setSearchQuery} />
          <FoodCategoryTabs
            foodItems={allFoodItems}
            loggedItemIds={loggedItemIds}
            optimisticIds={optimisticIds}
            onToggle={handleToggle}
            onAddClick={handleAddClick}
            searchQuery={searchQuery}
          />
        </div>
      </div>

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
