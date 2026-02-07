"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { DateRange } from "@/types/analysis";

const ranges: { value: DateRange; label: string }[] = [
  { value: "1w", label: "1W" },
  { value: "2w", label: "2W" },
  { value: "4w", label: "4W" },
  { value: "3m", label: "3M" },
  { value: "6m", label: "6M" },
  { value: "1y", label: "1Y" },
];

interface DateRangeFilterProps {
  selected: DateRange;
  onChange: (range: DateRange) => void;
}

export function DateRangeFilter({ selected, onChange }: DateRangeFilterProps) {
  return (
    <div className="flex gap-1">
      {ranges.map((r) => (
        <Button
          key={r.value}
          variant="ghost"
          size="sm"
          onClick={() => onChange(r.value)}
          className={cn(
            "h-7 px-2.5 text-xs",
            selected === r.value && "bg-green-100 text-green-800 font-medium"
          )}
        >
          {r.label}
        </Button>
      ))}
    </div>
  );
}
