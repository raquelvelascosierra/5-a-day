export interface HeatmapValue {
  date: string;
  count: number;
}

export interface DailyPortions {
  date: string;
  portions: number;
}

export interface WeekdayAverage {
  day: string;
  average: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
}

export interface ColorBreakdown {
  color: string;
  count: number;
  fill: string;
}

export interface Insights {
  totalDaysLogged: number;
  totalPortions: number;
  averagePerDay: number;
  daysOnTarget: number;
  favoriteFoods: { name: string; emoji: string; count: number }[];
  bestDay: string;
  /** Estimated grams on an average day with food logged. */
  fiberPerDay: number;
  /** Null until something from the Other tab is logged, since fruit and veg have little. */
  proteinPerDay: number | null;
}

export type DateRange = "1w" | "2w" | "4w" | "3m" | "6m" | "1y";
