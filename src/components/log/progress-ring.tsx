"use client";

import { LEGUME_DAILY_MAX, TARGET_MAX, TARGET_MIN, getProgressMessage } from "@/lib/utils/constants";

const RING_LENGTH = 2 * Math.PI * 28;

interface ProgressRingProps {
  portions: number;
  legumeCapped: number;
}

export function ProgressRing({ portions, legumeCapped }: ProgressRingProps) {
  const percentage = Math.min((legumeCapped / TARGET_MAX) * 100, 100);
  const message = getProgressMessage(legumeCapped);
  const isOnTarget = legumeCapped >= TARGET_MIN;

  return (
    <div className="rounded-2xl bg-white p-4">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 flex-shrink-0">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#e3ebe4"
              strokeWidth="6"
            />
            {/* The 3 to 5 stretch of the ring */}
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#c3d8c9"
              strokeWidth="6"
              strokeDasharray={`${(1 - TARGET_MIN / TARGET_MAX) * RING_LENGTH} ${RING_LENGTH}`}
              strokeDashoffset={-(TARGET_MIN / TARGET_MAX) * RING_LENGTH}
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              opacity={percentage > 0 ? 1 : 0}
              stroke={isOnTarget ? "#47705b" : "#7fa58d"}
              strokeWidth="6"
              strokeDasharray={`${(percentage / 100) * RING_LENGTH} ${RING_LENGTH}`}
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold">
              {legumeCapped}
            </span>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">{message}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Aim for {TARGET_MIN} to {TARGET_MAX} portions
          </p>
          {portions !== legumeCapped && (
            <p className="text-xs text-muted-foreground mt-1">
              {portions} total logged (legumes capped at {LEGUME_DAILY_MAX})
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
