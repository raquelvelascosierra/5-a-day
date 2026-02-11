"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { getCategoryColor } from "@/lib/utils/colors";
import type { CategoryBreakdown } from "@/types/analysis";

interface CategoryPieChartProps {
  data: CategoryBreakdown[];
}

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm border h-full flex flex-col">
      <h3 className="text-sm font-semibold mb-3">Category Breakdown</h3>
      {total === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No data for this period.
        </p>
      ) : (
        <div className="flex-1 flex items-center gap-4 min-h-0">
          <div className="flex-1 min-h-[180px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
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
                      fill={getCategoryColor(entry.category)}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [
                    `${value} portions`,
                    String(name).charAt(0).toUpperCase() + String(name).slice(1),
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2 shrink-0">
            {data.map((entry) => (
              <div key={entry.category} className="flex items-center gap-2 text-xs">
                <div
                  className="h-3 w-3 rounded-sm shrink-0"
                  style={{ backgroundColor: getCategoryColor(entry.category) }}
                />
                <span className="text-muted-foreground capitalize">{entry.category}</span>
                <span className="font-medium">{entry.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
