"use client";

import { DAILY_TARGET, getProgressMessage } from "@/lib/utils/constants";

interface ProgressRingProps {
  portions: number;
  legumeCapped: number;
}

export function ProgressRing({ portions, legumeCapped }: ProgressRingProps) {
  const effectivePortions = Math.min(legumeCapped, DAILY_TARGET);
  const percentage = Math.min((effectivePortions / DAILY_TARGET) * 100, 100);
  const message = getProgressMessage(effectivePortions);
  const isComplete = effectivePortions >= DAILY_TARGET;

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm border">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 flex-shrink-0">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="6"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke={isComplete ? "#22c55e" : "#86efac"}
              strokeWidth="6"
              strokeDasharray={`${(percentage / 100) * 175.9} 175.9`}
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold">
              {effectivePortions}/{DAILY_TARGET}
            </span>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">{message}</p>
          {portions !== legumeCapped && (
            <p className="text-xs text-muted-foreground mt-1">
              {portions} total logged (legumes capped at 1)
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
