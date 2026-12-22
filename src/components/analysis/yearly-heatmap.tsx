"use client";

import { useMemo, useState } from "react";
import { getHeatmapColor, getHeatmapScale, HEATMAP_UNLOGGED } from "@/lib/utils/colors";

interface YearlyHeatmapProps {
  portionsByDate: Map<string, number>;
  loggedDays: Set<string>;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

/** The 12 months ending with the one that contains `todayStr`, oldest first. */
function getPastMonths(todayStr: string): { year: number; month: number }[] {
  const [year, month] = todayStr.split("-").map(Number);
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(year, month - 12 + i, 1);
    return { year: d.getFullYear(), month: d.getMonth() + 1 };
  });
}

interface TooltipData {
  date: string;
  portions: number | null;
  x: number;
  y: number;
}

export function YearlyHeatmap({ portionsByDate, loggedDays }: YearlyHeatmapProps) {
  const todayStr = new Date().toISOString().split("T")[0];
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

  const months = useMemo(() => getPastMonths(todayStr), [todayStr]);

  const grid = useMemo(() => {
    const rows: { day: number; cells: { date: string; portions: number | null; isFuture: boolean }[] }[] = [];

    for (let day = 1; day <= 31; day++) {
      const cells: { date: string; portions: number | null; isFuture: boolean }[] = [];
      for (const { year, month } of months) {
        const maxDays = daysInMonth(year, month);
        if (day > maxDays) {
          cells.push({ date: "", portions: null, isFuture: false });
          continue;
        }
        const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const isFuture = dateStr > todayStr;
        const isLogged = loggedDays.has(dateStr);
        const portions = isLogged ? (portionsByDate.get(dateStr) ?? 0) : null;
        cells.push({ date: dateStr, portions, isFuture });
      }
      rows.push({ day, cells });
    }

    return rows;
  }, [portionsByDate, loggedDays, months, todayStr]);

  const scale = getHeatmapScale();

  return (
    <div className="rounded-2xl bg-white p-4 h-full flex flex-col relative">
      <h3 className="text-sm font-semibold mb-3">Past 12 Months</h3>

      <div className="overflow-x-auto -mx-1 flex-1 flex items-center">
        <table className="mx-auto border-separate" style={{ borderSpacing: "2px" }}>
          <thead>
            <tr>
              <th className="w-6" />
              {months.map(({ month }) => (
                <th key={month} className="text-[10px] font-normal text-muted-foreground px-0.5 pb-1">
                  {MONTHS[month - 1]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.map((row) => (
              <tr key={row.day}>
                <td className="text-[10px] text-muted-foreground text-right pr-1 leading-none">
                  {row.day}
                </td>
                {row.cells.map((cell, monthIdx) => {
                  if (!cell.date) {
                    return (
                      <td key={monthIdx}>
                        <div className="h-3 w-3" />
                      </td>
                    );
                  }

                  if (cell.isFuture) {
                    return (
                      <td key={monthIdx}>
                        <div
                          className="h-3 w-3 rounded-[2px]"
                          style={{ backgroundColor: "#f3f6f3" }}
                        />
                      </td>
                    );
                  }

                  const isLogged = cell.portions !== null;
                  const color = isLogged
                    ? getHeatmapColor(cell.portions!)
                    : HEATMAP_UNLOGGED;

                  return (
                    <td key={monthIdx}>
                      <div
                        className="h-3 w-3 rounded-[2px] transition-colors cursor-pointer"
                        style={{ backgroundColor: color }}
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const parent = e.currentTarget.closest(".relative")!.getBoundingClientRect();
                          setTooltip({
                            date: cell.date,
                            portions: cell.portions,
                            x: rect.left - parent.left + rect.width / 2,
                            y: rect.top - parent.top - 4,
                          });
                        }}
                        onMouseLeave={() => setTooltip(null)}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute z-50 pointer-events-none bg-gray-900 text-white text-xs rounded-md px-2.5 py-1.5 shadow-lg -translate-x-1/2 -translate-y-full"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <p className="font-medium">{formatDate(tooltip.date)}</p>
          <p className="text-gray-300">
            {tooltip.portions !== null
              ? `${tooltip.portions} portion${tooltip.portions !== 1 ? "s" : ""}`
              : "Not logged"}
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-center gap-3 mt-3 text-[10px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded-[2px]" style={{ backgroundColor: HEATMAP_UNLOGGED }} />
          <span>Not logged</span>
        </div>
        <div className="flex items-center gap-0.5">
          {scale.map((c, i) => (
            <div
              key={i}
              className="h-3 w-3 rounded-[2px]"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="flex items-center gap-1">
          <span>0</span>
          <span>-</span>
          <span>7+</span>
        </div>
      </div>
    </div>
  );
}
