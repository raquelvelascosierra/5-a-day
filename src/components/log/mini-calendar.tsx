"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { TARGET_MIN } from "@/lib/utils/constants";

interface MiniCalendarProps {
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

interface DayData {
  date: string;
  count: number;
}

export function MiniCalendar({ selectedDate, onDateSelect }: MiniCalendarProps) {
  const [viewDate, setViewDate] = useState(() => {
    const d = new Date(selectedDate + "T00:00:00");
    return { year: d.getFullYear(), month: d.getMonth() + 1 };
  });
  const [dayData, setDayData] = useState<Map<string, number>>(new Map());

  const fetchMonthData = useCallback(async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const startDate = `${viewDate.year}-${String(viewDate.month).padStart(2, "0")}-01`;
    const endMonth = viewDate.month === 12 ? 1 : viewDate.month + 1;
    const endYear = viewDate.month === 12 ? viewDate.year + 1 : viewDate.year;
    const endDate = `${endYear}-${String(endMonth).padStart(2, "0")}-01`;

    const { data } = await supabase
      .from("food_logs")
      .select("log_date, portions, food_items!inner(category)")
      .eq("user_id", user.id)
      .gte("log_date", startDate)
      .lt("log_date", endDate)
      .neq("food_items.category", "other");

    const counts = new Map<string, number>();
    for (const log of data || []) {
      counts.set(log.log_date, (counts.get(log.log_date) || 0) + log.portions);
    }
    setDayData(counts);
  }, [viewDate]);

  useEffect(() => {
    fetchMonthData();
  }, [fetchMonthData]);

  const daysInMonth = new Date(viewDate.year, viewDate.month, 0).getDate();
  const firstDayOfWeek = new Date(viewDate.year, viewDate.month - 1, 1).getDay();
  // Adjust to Monday start
  const startOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

  const today = new Date().toISOString().split("T")[0];
  const monthName = new Date(viewDate.year, viewDate.month - 1).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const prevMonth = () => {
    setViewDate((v) =>
      v.month === 1
        ? { year: v.year - 1, month: 12 }
        : { year: v.year, month: v.month - 1 }
    );
  };

  const nextMonth = () => {
    setViewDate((v) =>
      v.month === 12
        ? { year: v.year + 1, month: 1 }
        : { year: v.year, month: v.month + 1 }
    );
  };

  return (
    <div className="rounded-2xl bg-white p-3">
      <div className="flex items-center justify-between mb-2">
        <button onClick={prevMonth} className="p-1 text-muted-foreground hover:text-foreground">
          &lsaquo;
        </button>
        <span className="text-sm font-medium">{monthName}</span>
        <button onClick={nextMonth} className="p-1 text-muted-foreground hover:text-foreground">
          &rsaquo;
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <div key={i} className="text-[10px] text-muted-foreground py-0.5">
            {d}
          </div>
        ))}
        {Array.from({ length: startOffset }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dateStr = `${viewDate.year}-${String(viewDate.month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const count = dayData.get(dateStr) || 0;
          const isSelected = dateStr === selectedDate;
          const isToday = dateStr === today;
          const isFuture = dateStr > today;

          return (
            <button
              key={day}
              onClick={() => !isFuture && onDateSelect(dateStr)}
              disabled={isFuture}
              className={cn(
                "relative flex h-7 w-7 items-center justify-center rounded-full text-xs mx-auto transition-colors",
                isSelected && "ring-2 ring-green-500",
                isToday && !isSelected && "font-bold",
                isFuture && "opacity-30"
              )}
            >
              {day}
              {count > 0 && (
                <span
                  className={cn(
                    "absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full",
                    count >= TARGET_MIN ? "bg-green-500" : "bg-amber-400"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
