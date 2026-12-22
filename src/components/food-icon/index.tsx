import { cn } from "@/lib/utils";
import { getFoodIcon } from "./icon-data";

interface FoodIconProps {
  emoji: string;
  /** Food name, so foods that share an emoji still get their own drawing. */
  name?: string;
  className?: string;
}

/** Draws the food's icon, or its emoji when there's no drawing for it. */
export function FoodIcon({ emoji, name, className }: FoodIconProps) {
  const layers = getFoodIcon(emoji, name);

  if (!layers) {
    return (
      <span
        aria-hidden="true"
        className={cn("inline-flex size-7 items-center justify-center text-2xl leading-none", className)}
      >
        {emoji}
      </span>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("size-7 shrink-0", className)}>
      {layers.map((layer, i) => (
        <path
          key={i}
          d={layer.d}
          fill={layer.fill ?? "none"}
          stroke={layer.stroke}
          strokeWidth={layer.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
