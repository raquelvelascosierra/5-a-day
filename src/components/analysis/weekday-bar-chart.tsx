"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
} from "recharts";
import type { TargetRange } from "@/lib/utils/constants";
import type { WeekdayAverage } from "@/types/analysis";

interface WeekdayBarChartProps {
  data: WeekdayAverage[];
  /** What the values count, such as "portions" or "g". */
  unit: string;
  color: string;
  /** Shades this range of values. */
  range: TargetRange;
}

export function WeekdayBarChart({ data, unit, color, range }: WeekdayBarChartProps) {
  return (
    <div className="rounded-2xl bg-white p-4 h-full flex flex-col">
      <h3 className="text-sm font-semibold mb-3">Average by Day of Week</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No data for this period.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height="100%" minHeight={150}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9efea" />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} domain={[0, "auto"]} />
            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(1)} avg ${unit}`,
                "Average",
              ]}
            />
            <ReferenceArea
              y1={range.min}
              y2={range.max}
              fill={color}
              fillOpacity={0.22}
              ifOverflow="extendDomain"
            />
            <Bar dataKey="average" fill={color} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
