export interface HeatmapValue {
  date: string;
  count: number;
}

export interface DailyValue {
  date: string;
  value: number;
}

export interface WeekdayAverage {
  day: string;
  average: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  fill: string;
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
}

export interface NutrientSource {
  name: string;
  emoji: string;
  grams: number;
}

/** Two foods often logged on the same day. */
export interface FoodPair {
  foods: [PairedFood, PairedFood];
  days: number;
}

export interface PairedFood {
  id: string;
  name: string;
  emoji: string;
}

/** Estimated grams of one nutrient over a range of days. */
export interface NutrientAnalysis {
  /** One entry per logged day, including days logged with nothing. */
  daily: DailyValue[];
  average: number;
  highest: number;
  weekdays: WeekdayAverage[];
  /** The foods that added the most, highest first. */
  sources: NutrientSource[];
  /** Grams from each kind of food, highest first. */
  groups: CategoryBreakdown[];
}

export type DateRange = "1w" | "2w" | "4w" | "3m" | "6m" | "1y";
