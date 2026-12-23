"use client";

import { useState, useMemo } from "react";
import { DateRangeFilter } from "./date-range-filter";
import { YearlyHeatmap } from "./yearly-heatmap";
import { DailyLineChart } from "./daily-line-chart";
import { FoodPairs } from "./food-pairs";
import { NutrientSection } from "./nutrient-section";
import { WeekdayBarChart } from "./weekday-bar-chart";
import { CategoryPieChart } from "./category-pie-chart";
import { ColorPieChart } from "./color-pie-chart";
import { InsightsPanel } from "./insights-panel";
import { getDateRangeStart, today } from "@/lib/utils/dates";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { analyzeNutrient, averageByWeekday, findFoodPairs } from "@/lib/utils/analysis";
import { FIBER_HEATMAP, FOOD_GROUPS, PORTIONS_HEATMAP, PROTEIN_HEATMAP } from "@/lib/utils/colors";
import {
  COLOR_MAP,
  FIBER_COLOR,
  FIBER_RANGE,
  FOOD_DATA_START,
  PORTIONS_COLOR,
  PORTIONS_RANGE,
  PROTEIN_COLOR,
  PROTEIN_RANGE,
  TARGET_MIN,
} from "@/lib/utils/constants";
import { countsAsPortion } from "@/lib/utils/nutrition";
import type { FoodCategory, FoodLogWithItem } from "@/types/database";
import type {
  DateRange,
  DailyValue,
  CategoryBreakdown,
  ColorBreakdown,
  Insights,
} from "@/types/analysis";

const SECTIONS = [
  { id: "portions", label: "Portions", color: PORTIONS_COLOR },
  { id: "fiber", label: "Fiber", color: FIBER_COLOR },
  { id: "protein", label: "Protein", color: PROTEIN_COLOR },
];

const formatDay = (date: string) =>
  new Date(date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });

interface AnalysisPageClientProps {
  allLogs: FoodLogWithItem[];
  loggedDays: string[];
}

export function AnalysisPageClient({ allLogs, loggedDays }: AnalysisPageClientProps) {
  const [range, setRange] = useState<DateRange>("4w");
  const todayStr = today();
  const rangeStart = getDateRangeStart(range);

  // Everything logged in the selected range, including foods that aren't portions
  const rangeLogs = useMemo(
    () => allLogs.filter((l) => l.log_date >= rangeStart && l.log_date <= todayStr),
    [allLogs, rangeStart, todayStr]
  );

  // The charts are about portions, so they leave out the Other tab
  const filteredLogs = useMemo(
    () => rangeLogs.filter((l) => countsAsPortion(l.food_items)),
    [rangeLogs]
  );

  // Heatmap: portions by date + logged days set
  const portionsByDate = useMemo(() => {
    const dayMap = new Map<string, number>();
    for (const log of allLogs) {
      if (!countsAsPortion(log.food_items)) continue;
      dayMap.set(log.log_date, (dayMap.get(log.log_date) || 0) + log.portions);
    }
    return dayMap;
  }, [allLogs]);

  const loggedDaysSet = useMemo(() => new Set(loggedDays), [loggedDays]);

  // Daily portions for line chart
  const dailyPortions = useMemo<DailyValue[]>(() => {
    const dayMap = new Map<string, number>();
    for (const log of filteredLogs) {
      dayMap.set(log.log_date, (dayMap.get(log.log_date) || 0) + log.portions);
    }
    return Array.from(dayMap.entries())
      .map(([date, value]) => ({ date, value }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredLogs]);

  const weekdayAverages = useMemo(() => averageByWeekday(dailyPortions), [dailyPortions]);

  // Category breakdown
  const categoryBreakdown = useMemo<CategoryBreakdown[]>(() => {
    const categories = new Map<FoodCategory, number>();
    for (const log of filteredLogs) {
      const cat = log.food_items.category;
      categories.set(cat, (categories.get(cat) || 0) + log.portions);
    }
    return Array.from(categories.entries())
      .map(([category, count]) => ({
        category: FOOD_GROUPS[category].label,
        count,
        fill: FOOD_GROUPS[category].color,
      }))
      .sort((a, b) => b.count - a.count);
  }, [filteredLogs]);

  // Color breakdown
  const colorBreakdown = useMemo<ColorBreakdown[]>(() => {
    const colors = new Map<string, number>();
    for (const log of filteredLogs) {
      const color = log.food_items.color_group;
      colors.set(color, (colors.get(color) || 0) + log.portions);
    }
    return Array.from(colors.entries())
      .map(([color, count]) => ({
        color,
        count,
        fill: COLOR_MAP[color] || "#7a8a81",
      }))
      .sort((a, b) => b.count - a.count);
  }, [filteredLogs]);

  // Insights
  const insights = useMemo<Insights>(() => {
    const dayMap = new Map<string, number>();
    for (const log of filteredLogs) {
      dayMap.set(log.log_date, (dayMap.get(log.log_date) || 0) + log.portions);
    }

    const totalDaysLogged = dayMap.size;
    const totalPortions = filteredLogs.reduce((s, l) => s + l.portions, 0);
    const averagePerDay = totalDaysLogged > 0 ? totalPortions / totalDaysLogged : 0;
    const daysOnTarget = Array.from(dayMap.values()).filter(
      (v) => v >= TARGET_MIN
    ).length;

    // Favorite foods
    const foodCounts = new Map<string, { name: string; emoji: string; count: number }>();
    for (const log of filteredLogs) {
      const key = log.food_item_id;
      const existing = foodCounts.get(key);
      if (existing) {
        existing.count += log.portions;
      } else {
        foodCounts.set(key, {
          name: log.food_items.name,
          emoji: log.food_items.emoji,
          count: log.portions,
        });
      }
    }
    const favoriteFoods = Array.from(foodCounts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Best day
    let bestDay = "";
    let bestDayCount = 0;
    for (const [date, count] of dayMap) {
      if (count > bestDayCount) {
        bestDayCount = count;
        bestDay = date;
      }
    }

    return {
      totalDaysLogged,
      totalPortions,
      averagePerDay,
      daysOnTarget,
      favoriteFoods,
      bestDay,
    };
  }, [filteredLogs]);

  // The first day anything from the Other tab was logged. Protein starts here,
  // since the days before only have what's in fruit, veg and legumes.
  const firstOtherDay = useMemo(
    () =>
      allLogs
        .filter((l) => !countsAsPortion(l.food_items))
        .reduce((first, l) => (!first || l.log_date < first ? l.log_date : first), ""),
    [allLogs]
  );

  const foodPairs = useMemo(
    () =>
      findFoodPairs(
        allLogs.filter((l) => l.log_date >= FOOD_DATA_START && l.log_date <= todayStr),
        loggedDays.filter((date) => date >= FOOD_DATA_START && date <= todayStr),
        firstOtherDay
      ),
    [allLogs, loggedDays, firstOtherDay, todayStr]
  );

  const fiberStart = rangeStart > FOOD_DATA_START ? rangeStart : FOOD_DATA_START;
  const { fiber, protein, fiberPastYear, proteinPastYear } = useMemo(() => {
    const analyzeFrom = (start: string, nutrient: "fiber" | "protein") =>
      analyzeNutrient(
        allLogs.filter((l) => l.log_date >= start && l.log_date <= todayStr),
        loggedDays.filter((date) => date >= start && date <= todayStr),
        nutrient
      );
    // With nothing in the Other tab yet, there are no protein days to show
    const proteinStart = firstOtherDay || "9999-12-31";
    return {
      fiber: analyzeFrom(fiberStart, "fiber"),
      protein: analyzeFrom(proteinStart > fiberStart ? proteinStart : fiberStart, "protein"),
      fiberPastYear: analyzeFrom(FOOD_DATA_START, "fiber").daily,
      proteinPastYear: analyzeFrom(proteinStart, "protein").daily,
    };
  }, [allLogs, loggedDays, fiberStart, firstOtherDay, todayStr]);

  let fiberNote: string | undefined;
  if (!firstOtherDay) {
    fiberNote = "This only counts fruit, veg and legumes until you log something in the Other tab.";
  } else if (firstOtherDay > fiberStart) {
    fiberNote = `Before ${formatDay(firstOtherDay)}, this only counts fruit, veg and legumes.`;
  }
  const proteinNote =
    firstOtherDay > fiberStart
      ? `Starts on ${formatDay(firstOtherDay)}, the first day you logged something in the Other tab.`
      : undefined;

  return (
    <div className="px-4">
      {/* Header with filter */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Analysis</h2>
        <DateRangeFilter selected={range} onChange={setRange} />
      </div>

      <Tabs defaultValue="portions" className="gap-4">
        <TabsList className="w-full lg:w-96">
          {SECTIONS.map((section) => (
            <TabsTrigger key={section.id} value={section.id}>
              <span className="size-2 rounded-full" style={{ backgroundColor: section.color }} />
              {section.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="portions">
          {/* Mobile: stacked layout */}
          <div className="lg:hidden space-y-4">
            <YearlyHeatmap
              valuesByDate={portionsByDate}
              loggedDays={loggedDaysSet}
              scale={PORTIONS_HEATMAP}
              formatValue={(n) => `${n} portion${n !== 1 ? "s" : ""}`}
            />
            <InsightsPanel insights={insights} />
            <FoodPairs pairs={foodPairs} />
            <DailyLineChart title="Daily Portions" data={dailyPortions} unit="portions" color={PORTIONS_COLOR} range={PORTIONS_RANGE} />
            <WeekdayBarChart data={weekdayAverages} unit="portions" color="#a5c4ae" range={PORTIONS_RANGE} />
            <CategoryPieChart data={categoryBreakdown} unit="portions" />
            <ColorPieChart data={colorBreakdown} />
          </div>

          {/* Desktop: 3-col x 7-row grid filling the viewport */}
          <div
            className="hidden lg:grid lg:gap-4"
            style={{
              height: "calc(100vh - 11.25rem)",
              gridTemplateColumns: "1fr 1fr 1fr",
              gridTemplateRows: "1fr 3fr 3fr",
            }}
          >
            {/* Heatmap: col 1, all rows */}
            <div style={{ gridColumn: "1", gridRow: "1 / 4" }}>
              <YearlyHeatmap
                valuesByDate={portionsByDate}
                loggedDays={loggedDaysSet}
                scale={PORTIONS_HEATMAP}
                formatValue={(n) => `${n} portion${n !== 1 ? "s" : ""}`}
              />
            </div>

            {/* Insights: cols 2-3, top row */}
            <div style={{ gridColumn: "2 / 4", gridRow: "1" }}>
              <InsightsPanel insights={insights} />
            </div>

            {/* Daily Portions: col 2, middle row */}
            <div style={{ gridColumn: "2", gridRow: "2" }} className="min-h-0">
              <DailyLineChart title="Daily Portions" data={dailyPortions} unit="portions" color={PORTIONS_COLOR} range={PORTIONS_RANGE} />
            </div>

            {/* Category Breakdown: col 3, middle row */}
            <div style={{ gridColumn: "3", gridRow: "2" }} className="min-h-0">
              <CategoryPieChart data={categoryBreakdown} unit="portions" />
            </div>

            {/* Avg by Weekday: col 2, bottom row */}
            <div style={{ gridColumn: "2", gridRow: "3" }} className="min-h-0">
              <WeekdayBarChart data={weekdayAverages} unit="portions" color="#a5c4ae" range={PORTIONS_RANGE} />
            </div>

            {/* Color Breakdown: col 3, bottom row */}
            <div style={{ gridColumn: "3", gridRow: "3" }} className="min-h-0">
              <ColorPieChart data={colorBreakdown} />
            </div>
          </div>
          <div className="mt-4 hidden lg:block">
            <FoodPairs pairs={foodPairs} />
          </div>
        </TabsContent>
        <TabsContent value="fiber">
          <NutrientSection
            name="Fiber"
            color={FIBER_COLOR}
            analysis={fiber}
            pastYear={fiberPastYear}
            heatmapScale={FIBER_HEATMAP}
            range={FIBER_RANGE}
            note={fiberNote}
            emptyMessage="No data for this period."
          />
        </TabsContent>
        <TabsContent value="protein">
          <NutrientSection
            name="Protein"
            color={PROTEIN_COLOR}
            analysis={protein}
            pastYear={proteinPastYear}
            heatmapScale={PROTEIN_HEATMAP}
            range={PROTEIN_RANGE}
            note={proteinNote}
            emptyMessage={
              firstOtherDay
                ? "No data for this period."
                : "Your protein will show up here once you log something in the Other tab, like eggs, fish or yogurt."
            }
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
