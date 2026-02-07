"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { DAILY_TARGET } from "@/lib/utils/constants";
import type { WeekdayAverage } from "@/types/analysis";

interface WeekdayBarChartProps {
  data: WeekdayAverage[];
}

export function WeekdayBarChart({ data }: WeekdayBarChartProps) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm border h-full flex flex-col">
      <h3 className="text-sm font-semibold mb-3">Average by Day of Week</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No data for this period.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height="100%" minHeight={150}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} domain={[0, "auto"]} />
            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(1)} avg portions`,
                "Average",
              ]}
            />
            <ReferenceLine
              y={DAILY_TARGET}
              stroke="#22c55e"
              strokeDasharray="5 5"
            />
            <Bar dataKey="average" fill="#86efac" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
