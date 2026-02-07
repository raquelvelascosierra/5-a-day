"use client";

import { useState, useMemo } from "react";
import { DateRangeFilter } from "./date-range-filter";
import { YearlyHeatmap } from "./yearly-heatmap";
import { PortionsLineChart } from "./portions-line-chart";
import { WeekdayBarChart } from "./weekday-bar-chart";
import { CategoryPieChart } from "./category-pie-chart";
import { ColorPieChart } from "./color-pie-chart";
import { InsightsPanel } from "./insights-panel";
import { getDateRangeStart, today, getWeekdayName } from "@/lib/utils/dates";
import { COLOR_MAP, DAILY_TARGET } from "@/lib/utils/constants";
import type { FoodLogWithItem } from "@/types/database";
import type {
  DateRange,
  DailyPortions,
  WeekdayAverage,
  CategoryBreakdown,
  ColorBreakdown,
  Insights,
} from "@/types/analysis";

interface AnalysisPageClientProps {
  allLogs: FoodLogWithItem[];
  loggedDays: string[];
}

export function AnalysisPageClient({ allLogs, loggedDays }: AnalysisPageClientProps) {
  const [range, setRange] = useState<DateRange>("4w");
  const todayStr = today();
  const rangeStart = getDateRangeStart(range);

  // Filter logs for selected range
  const filteredLogs = useMemo(
    () => allLogs.filter((l) => l.log_date >= rangeStart && l.log_date <= todayStr),
    [allLogs, rangeStart, todayStr]
  );

  const currentYear = new Date().getFullYear();

  // Heatmap: portions by date + logged days set
  const portionsByDate = useMemo(() => {
    const dayMap = new Map<string, number>();
    for (const log of allLogs) {
      dayMap.set(log.log_date, (dayMap.get(log.log_date) || 0) + log.portions);
    }
    return dayMap;
  }, [allLogs]);

  const loggedDaysSet = useMemo(() => new Set(loggedDays), [loggedDays]);

  // Daily portions for line chart
  const dailyPortions = useMemo<DailyPortions[]>(() => {
    const dayMap = new Map<string, number>();
    for (const log of filteredLogs) {
      dayMap.set(log.log_date, (dayMap.get(log.log_date) || 0) + log.portions);
    }
    return Array.from(dayMap.entries())
      .map(([date, portions]) => ({ date, portions }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredLogs]);

  // Weekday averages
  const weekdayAverages = useMemo<WeekdayAverage[]>(() => {
    const weekdayTotals: number[] = [0, 0, 0, 0, 0, 0, 0];
    const weekdayCounts: number[] = [0, 0, 0, 0, 0, 0, 0];

    const dayMap = new Map<string, number>();
    for (const log of filteredLogs) {
      dayMap.set(log.log_date, (dayMap.get(log.log_date) || 0) + log.portions);
    }

    for (const [date, portions] of dayMap) {
      const dayIndex = new Date(date + "T00:00:00").getDay();
      weekdayTotals[dayIndex] += portions;
      weekdayCounts[dayIndex]++;
    }

    // Start from Monday (index 1)
    const result: WeekdayAverage[] = [];
    for (let i = 1; i <= 7; i++) {
      const idx = i % 7;
      result.push({
        day: getWeekdayName(idx),
        average:
          weekdayCounts[idx] > 0
            ? weekdayTotals[idx] / weekdayCounts[idx]
            : 0,
      });
    }
    return result;
  }, [filteredLogs]);

  // Category breakdown
  const categoryBreakdown = useMemo<CategoryBreakdown[]>(() => {
    const categories = new Map<string, number>();
    for (const log of filteredLogs) {
      const cat = log.food_items.category;
      categories.set(cat, (categories.get(cat) || 0) + log.portions);
    }
    return Array.from(categories.entries())
      .map(([category, count]) => ({ category, count }))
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
        fill: COLOR_MAP[color] || "#6b7280",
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
    const daysHitTarget = Array.from(dayMap.values()).filter(
      (v) => v >= DAILY_TARGET
    ).length;

    // Streaks (working backwards from today)
    const sortedDates = Array.from(dayMap.keys()).sort().reverse();
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    // Current streak: consecutive days ending today/yesterday
    const allSortedDates = Array.from(dayMap.keys())
      .filter((d) => dayMap.get(d)! >= DAILY_TARGET)
      .sort()
      .reverse();

    for (let i = 0; i < allSortedDates.length; i++) {
      const d = new Date(allSortedDates[i] + "T00:00:00");
      const expected = new Date(todayStr + "T00:00:00");
      expected.setDate(expected.getDate() - i);
      if (d.toISOString().split("T")[0] === expected.toISOString().split("T")[0]) {
        currentStreak++;
      } else {
        break;
      }
    }

    // Longest streak
    const forwardSorted = allSortedDates.slice().reverse();
    for (let i = 0; i < forwardSorted.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const prev = new Date(forwardSorted[i - 1] + "T00:00:00");
        const curr = new Date(forwardSorted[i] + "T00:00:00");
        const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
        tempStreak = diff === 1 ? tempStreak + 1 : 1;
      }
      longestStreak = Math.max(longestStreak, tempStreak);
    }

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
      daysHitTarget,
      currentStreak,
      longestStreak,
      favoriteFoods,
      bestDay,
    };
  }, [filteredLogs, todayStr]);

  return (
    <div className="px-4">
      {/* Header with filter */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Analysis</h2>
        <DateRangeFilter selected={range} onChange={setRange} />
      </div>

      {/* Mobile: stacked layout */}
      <div className="lg:hidden space-y-4">
        <YearlyHeatmap
          portionsByDate={portionsByDate}
          loggedDays={loggedDaysSet}
          year={currentYear}
        />
        <InsightsPanel insights={insights} />
        <PortionsLineChart data={dailyPortions} />
        <WeekdayBarChart data={weekdayAverages} />
        <CategoryPieChart data={categoryBreakdown} />
        <ColorPieChart data={colorBreakdown} />
      </div>

      {/* Desktop: 3-col x 7-row grid filling the viewport */}
      <div
        className="hidden lg:grid lg:gap-4"
        style={{
          height: "calc(100vh - 8rem)",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "1fr 3fr 3fr",
        }}
      >
        {/* Heatmap: col 1, all rows */}
        <div style={{ gridColumn: "1", gridRow: "1 / 4" }}>
          <YearlyHeatmap
            portionsByDate={portionsByDate}
            loggedDays={loggedDaysSet}
            year={currentYear}
          />
        </div>

        {/* Insights: cols 2-3, top row */}
        <div style={{ gridColumn: "2 / 4", gridRow: "1" }}>
          <InsightsPanel insights={insights} />
        </div>

        {/* Daily Portions: col 2, middle row */}
        <div style={{ gridColumn: "2", gridRow: "2" }} className="min-h-0">
          <PortionsLineChart data={dailyPortions} />
        </div>

        {/* Category Breakdown: col 3, middle row */}
        <div style={{ gridColumn: "3", gridRow: "2" }} className="min-h-0">
          <CategoryPieChart data={categoryBreakdown} />
        </div>

        {/* Avg by Weekday: col 2, bottom row */}
        <div style={{ gridColumn: "2", gridRow: "3" }} className="min-h-0">
          <WeekdayBarChart data={weekdayAverages} />
        </div>

        {/* Color Breakdown: col 3, bottom row */}
        <div style={{ gridColumn: "3", gridRow: "3" }} className="min-h-0">
          <ColorPieChart data={colorBreakdown} />
        </div>
      </div>
    </div>
  );
}
