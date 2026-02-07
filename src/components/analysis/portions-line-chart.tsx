"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { DAILY_TARGET } from "@/lib/utils/constants";
import type { DailyPortions } from "@/types/analysis";

interface PortionsLineChartProps {
  data: DailyPortions[];
}

export function PortionsLineChart({ data }: PortionsLineChartProps) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm border h-full flex flex-col">
      <h3 className="text-sm font-semibold mb-3">Daily Portions</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No data for this period.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height="100%" minHeight={150}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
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
            <ReferenceLine
              y={DAILY_TARGET}
              stroke="#22c55e"
              strokeDasharray="5 5"
              label={{ value: "Target", fontSize: 10, fill: "#22c55e" }}
            />
            <Line
              type="monotone"
              dataKey="portions"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ r: 3, fill: "#22c55e" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
