"use client";

import {
  FIBER_COLOR,
  FIBER_DAILY_VALUE,
  LEGUME_DAILY_MAX,
  PROTEIN_COLOR,
  PROTEIN_DAILY_VALUE,
  TARGET_MAX,
  TARGET_MIN,
  getProgressMessage,
} from "@/lib/utils/constants";
import type { Nutrients } from "@/lib/utils/nutrition";

const RADIUS = 28;
const RING_LENGTH = 2 * Math.PI * RADIUS;

interface RingProps {
  label: string;
  value: string;
  /** How much of the ring is filled, from 0 to 1. */
  fraction: number;
  color: string;
  /** Tints the ring from this fraction to the end, to mark a target range. */
  bandFrom?: number;
}

function Ring({ label, value, fraction, color, bandFrom }: RingProps) {
  const filled = Math.min(fraction, 1);

  return (
    <div className="flex flex-1 flex-col items-center gap-1.5">
      <div className="relative h-16 w-16">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r={RADIUS} fill="none" stroke="#e3ebe4" strokeWidth="6" />
          {bandFrom !== undefined && (
            <circle
              cx="32"
              cy="32"
              r={RADIUS}
              fill="none"
              stroke="#c3d8c9"
              strokeWidth="6"
              strokeDasharray={`${(1 - bandFrom) * RING_LENGTH} ${RING_LENGTH}`}
              strokeDashoffset={-bandFrom * RING_LENGTH}
            />
          )}
          <circle
            cx="32"
            cy="32"
            r={RADIUS}
            fill="none"
            opacity={filled > 0 ? 1 : 0}
            stroke={color}
            strokeWidth="6"
            strokeDasharray={`${filled * RING_LENGTH} ${RING_LENGTH}`}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-base font-bold">{value}</span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

interface ProgressRingProps {
  portions: number;
  legumeCapped: number;
  nutrients: Nutrients;
}

export function ProgressRing({ portions, legumeCapped, nutrients }: ProgressRingProps) {
  return (
    <div className="rounded-2xl bg-white p-4">
      <div className="flex">
        <Ring
          label="Portions"
          value={String(legumeCapped)}
          fraction={legumeCapped / TARGET_MAX}
          color={legumeCapped >= TARGET_MIN ? "#47705b" : "#7fa58d"}
          bandFrom={TARGET_MIN / TARGET_MAX}
        />
        <Ring
          label="Fiber"
          value={`${Math.round(nutrients.fiber)} g`}
          fraction={nutrients.fiber / FIBER_DAILY_VALUE}
          color={FIBER_COLOR}
        />
        <Ring
          label="Protein"
          value={`${Math.round(nutrients.protein)} g`}
          fraction={nutrients.protein / PROTEIN_DAILY_VALUE}
          color={PROTEIN_COLOR}
        />
      </div>
      <div className="mt-3 text-center">
        <p className="text-sm font-medium text-gray-900">{getProgressMessage(legumeCapped)}</p>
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
  );
}
