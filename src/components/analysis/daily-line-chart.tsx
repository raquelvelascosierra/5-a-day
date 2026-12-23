"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
} from "recharts";
import type { TargetRange } from "@/lib/utils/constants";
import type { DailyValue } from "@/types/analysis";

interface DailyLineChartProps {
  title: string;
  data: DailyValue[];
  /** What the values count, such as "portions" or "g". */
  unit: string;
  color: string;
  /** Shades this range of values. */
  range: TargetRange;
}

export function DailyLineChart({ title, data, unit, color, range }: DailyLineChartProps) {
  return (
    <div className="rounded-2xl bg-white p-4 h-full flex flex-col">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="text-xs text-muted-foreground">
          Shaded: {range.min} to {range.max}
          {unit === "g" && " g"}
        </span>
      </div>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No data for this period.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height="100%" minHeight={150}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9efea" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10 }}
              tickFormatter={(v) => {
                const d = new Date(v + "T00:00:00");
                return `${d.getDate()}/${d.getMonth() + 1}`;
              }}
              interval="preserveStartEnd"
            />
            <YAxis tick={{ fontSize: 10 }} domain={[0, "auto"]} />
            <Tooltip
              labelFormatter={(v) => {
                const d = new Date(v + "T00:00:00");
                return d.toLocaleDateString("en-GB", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                });
              }}
              formatter={(value) => [`${Math.round(Number(value) * 100) / 100} ${unit}`, title]}
            />
            <ReferenceArea
              y1={range.min}
              y2={range.max}
              fill={color}
              fillOpacity={0.22}
              ifOverflow="extendDomain"
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={{ r: 3, fill: color }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
