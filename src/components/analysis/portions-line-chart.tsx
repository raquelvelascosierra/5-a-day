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
import { TARGET_MAX, TARGET_MIN } from "@/lib/utils/constants";
import type { DailyPortions } from "@/types/analysis";

interface PortionsLineChartProps {
  data: DailyPortions[];
}

export function PortionsLineChart({ data }: PortionsLineChartProps) {
  return (
    <div className="rounded-2xl bg-white p-4 h-full flex flex-col">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold">Daily Portions</h3>
        <span className="text-xs text-muted-foreground">
          Shaded: {TARGET_MIN} to {TARGET_MAX}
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
              formatter={(value) => [`${value} portions`, "Portions"]}
            />
            <ReferenceArea
              y1={TARGET_MIN}
              y2={TARGET_MAX}
              fill="#d6e5da"
              fillOpacity={0.6}
              ifOverflow="extendDomain"
            />
            <Line
              type="monotone"
              dataKey="portions"
              stroke="#5f8a70"
              strokeWidth={2}
              dot={{ r: 3, fill: "#5f8a70" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
