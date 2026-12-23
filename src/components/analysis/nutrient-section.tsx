"use client";

import { CalendarDays, ChartColumn, TrendingUp } from "lucide-react";
import { FoodIcon } from "@/components/food-icon";
import { CategoryPieChart } from "./category-pie-chart";
import { DailyLineChart } from "./daily-line-chart";
import { InsightCard } from "./insights-panel";
import { YearlyHeatmap } from "./yearly-heatmap";
import { WeekdayBarChart } from "./weekday-bar-chart";
import type { TargetRange } from "@/lib/utils/constants";
import type { HeatmapScale } from "@/lib/utils/colors";
import type { DailyValue, NutrientAnalysis, NutrientSource } from "@/types/analysis";

interface NutrientSectionProps {
  /** "Fiber" or "Protein". */
  name: string;
  color: string;
  analysis: NutrientAnalysis;
  /** Every day with data in the past 12 months, whatever range is picked. */
  pastYear: DailyValue[];
  heatmapScale: HeatmapScale;
  range: TargetRange;
  /** Says what the numbers do and don't include. */
  note?: string;
  emptyMessage: string;
}

export function NutrientSection({
  name,
  color,
  analysis,
  pastYear,
  heatmapScale,
  range,
  note,
  emptyMessage,
}: NutrientSectionProps) {
  const { daily, average, highest, weekdays, sources, groups } = analysis;

  const empty = (
    <div className="rounded-2xl bg-white px-6 py-12 text-center lg:col-span-2">
      <p className="mx-auto max-w-xs text-sm text-muted-foreground">{emptyMessage}</p>
    </div>
  );
  if (pastYear.length === 0) return empty;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:row-span-4 lg:self-start">
        <YearlyHeatmap
          valuesByDate={new Map(pastYear.map((d) => [d.date, d.value]))}
          loggedDays={new Set(pastYear.map((d) => d.date))}
          scale={heatmapScale}
          formatValue={(grams) => `About ${Math.round(grams)} g`}
          emptyLabel="No data"
        />
      </div>
      {daily.length === 0 ? (
        empty
      ) : (
        <>
          <div className="rounded-2xl bg-white p-4 lg:col-span-2">
            <div className="grid grid-cols-3 gap-3">
              <InsightCard icon={CalendarDays} label="Days" value={String(daily.length)} />
              <InsightCard icon={ChartColumn} label="Average" value={`${Math.round(average)} g`} />
              <InsightCard icon={TrendingUp} label="Highest" value={`${Math.round(highest)} g`} />
            </div>
            {note && <p className="mt-3 text-xs text-muted-foreground">{note}</p>}
          </div>
          <div className="h-64 lg:h-80">
            <DailyLineChart title={`Daily ${name}`} data={daily} unit="g" color={color} range={range} />
          </div>
          <CategoryPieChart data={groups} unit="g" />
          <SourcesCard name={name} color={color} sources={sources} />
          <div className="h-64 lg:h-auto">
            <WeekdayBarChart data={weekdays} unit="g" color={color} range={range} />
          </div>
        </>
      )}
    </div>
  );
}

function SourcesCard({
  name,
  color,
  sources,
}: {
  name: string;
  color: string;
  sources: NutrientSource[];
}) {
  const most = sources[0]?.grams ?? 0;

  return (
    <div className="rounded-2xl bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold">Where Your {name} Came From</h3>
      {sources.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">No data for this period.</p>
      ) : (
        <ul className="space-y-2.5">
          {sources.map((food) => (
            <li key={food.name} className="flex items-center gap-2 text-xs">
              <FoodIcon emoji={food.emoji} name={food.name} className="size-5 text-base" />
              <span className="w-28 shrink-0 truncate">{food.name}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${(food.grams / most) * 100}%`, backgroundColor: color }}
                />
              </span>
              <span className="w-10 text-right font-medium tabular-nums">
                {Math.round(food.grams)} g
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
