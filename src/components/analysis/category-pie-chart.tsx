"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { CategoryBreakdown } from "@/types/analysis";

interface CategoryPieChartProps {
  data: CategoryBreakdown[];
  /** What the counts are, such as "portions" or "g". */
  unit: string;
}

export function CategoryPieChart({ data, unit }: CategoryPieChartProps) {
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="rounded-2xl bg-white p-4 lg:h-full flex flex-col">
      <h3 className="text-sm font-semibold mb-3">Category Breakdown</h3>
      {total === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No data for this period.
        </p>
      ) : (
        <div className="flex items-center gap-4">
          <div className="w-[160px] h-[160px] shrink-0">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius="55%"
                  outerRadius="80%"
                  paddingAngle={3}
                  dataKey="count"
                  nameKey="category"
                >
                  {data.map((entry) => (
                    <Cell
                      key={entry.category}
                      fill={entry.fill}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [
                    `${value} ${unit}`,
                    name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-1.5 shrink-0 lg:gap-1">
            {data.map((entry) => (
              <div key={entry.category} className="flex items-center gap-2 text-xs">
                <div
                  className="h-3 w-3 rounded-sm shrink-0"
                  style={{ backgroundColor: entry.fill }}
                />
                <span className="text-muted-foreground">{entry.category}</span>
                <span className="font-medium">
                  {entry.count}
                  {unit === "g" && " g"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
