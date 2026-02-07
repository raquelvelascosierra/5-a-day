"use client";

import type { Insights } from "@/types/analysis";

interface InsightsPanelProps {
  insights: Insights;
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm border h-full">
      <h3 className="text-sm font-semibold mb-3">Insights</h3>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <InsightCard
          emoji="📅"
          label="Days Logged"
          value={String(insights.totalDaysLogged)}
        />
        <InsightCard
          emoji="🥗"
          label="Total Portions"
          value={String(insights.totalPortions)}
        />
        <InsightCard
          emoji="📊"
          label="Daily Average"
          value={insights.averagePerDay.toFixed(1)}
        />
        <InsightCard
          emoji="🎯"
          label="Days Hit 5-a-Day"
          value={String(insights.daysHitTarget)}
        />
        <InsightCard
          emoji="🔥"
          label="Current Streak"
          value={`${insights.currentStreak} days`}
        />
        <InsightCard
          emoji="🏆"
          label="Longest Streak"
          value={`${insights.longestStreak} days`}
        />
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
                <span>{food.emoji}</span>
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
  emoji,
  label,
  value,
}: {
  emoji: string;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg bg-gray-50 p-2.5">
      <div className="flex items-center gap-1.5">
        <span className="text-sm">{emoji}</span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className="text-lg font-semibold mt-0.5">{value}</p>
    </div>
  );
}
