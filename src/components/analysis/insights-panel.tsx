"use client";

import { CalendarDays, ChartColumn, Egg, Salad, Target, Wheat, type LucideIcon } from "lucide-react";
import { FoodIcon } from "@/components/food-icon";
import { TARGET_MIN } from "@/lib/utils/constants";
import type { Insights } from "@/types/analysis";

interface InsightsPanelProps {
  insights: Insights;
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <div className="rounded-2xl bg-white p-4 h-full">
      <h3 className="text-sm font-semibold mb-3">Insights</h3>
      <div className="grid grid-cols-2 lg:grid-cols-none lg:grid-flow-col lg:auto-cols-fr gap-3">
        <InsightCard
          icon={CalendarDays}
          label="Days Logged"
          value={String(insights.totalDaysLogged)}
        />
        <InsightCard
          icon={Salad}
          label="Total Portions"
          value={String(insights.totalPortions)}
        />
        <InsightCard
          icon={ChartColumn}
          label="Daily Average"
          value={insights.averagePerDay.toFixed(1)}
        />
        <InsightCard
          icon={Target}
          label={`Days With ${TARGET_MIN}+`}
          value={String(insights.daysOnTarget)}
        />
        <InsightCard
          icon={Wheat}
          label="Fiber a Day"
          value={`About ${Math.round(insights.fiberPerDay)} g`}
        />
        {insights.proteinPerDay !== null && (
          <InsightCard
            icon={Egg}
            label="Protein a Day"
            value={`About ${Math.round(insights.proteinPerDay)} g`}
          />
        )}
      </div>
      {insights.favoriteFoods.length > 0 && (
        <div className="mt-4">
          <h4 className="text-xs font-medium text-muted-foreground mb-2">
            Most Logged
          </h4>
          <div className="flex flex-wrap gap-2">
            {insights.favoriteFoods.slice(0, 5).map((food) => (
              <div
                key={food.name}
                className="flex items-center gap-1 rounded-full bg-gray-50 px-2.5 py-1 text-xs"
              >
                <FoodIcon emoji={food.emoji} name={food.name} className="size-5 text-base" />
                <span>{food.name}</span>
                <span className="text-muted-foreground">({food.count})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function InsightCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg bg-gray-50 p-2.5">
      <div className="flex items-center gap-1.5">
        <Icon className="size-4 text-green-600" aria-hidden="true" />
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className="text-lg font-semibold mt-0.5">{value}</p>
    </div>
  );
}
