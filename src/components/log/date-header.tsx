"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDisplayDate, isFutureDate, getNextDay, getPreviousDay } from "@/lib/utils/dates";

interface DateHeaderProps {
  date: string;
  onDateChange: (date: string) => void;
}

export function DateHeader({ date, onDateChange }: DateHeaderProps) {
  const nextDay = getNextDay(date);
  const canGoForward = !isFutureDate(nextDay);

  return (
    <div className="flex items-center justify-between py-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDateChange(getPreviousDay(date))}
        className="h-10 w-10"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <h2 className="text-lg font-semibold">{formatDisplayDate(date)}</h2>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDateChange(nextDay)}
        disabled={!canGoForward}
        className="h-10 w-10"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
