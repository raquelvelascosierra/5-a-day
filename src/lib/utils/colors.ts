import type { FoodGroup } from "./nutrition";

export interface HeatmapScale {
  /** The color for nothing, then light to dark. */
  colors: string[];
  /** The lowest amount for each color after the first. */
  steps: number[];
  unit: string;
}

export const PORTIONS_HEATMAP: HeatmapScale = {
  colors: ["#e6cba6", "#c6dbcc", "#adcab5", "#94b89f", "#76a286", "#5a8a6e", "#427058", "#2c5442"],
  steps: [1, 2, 3, 4, 5, 6, 7],
  unit: "",
};

// Fiber steps are closer together at the low end, where most days are. The
// darkest color starts where the fiber circle is full.
export const FIBER_HEATMAP: HeatmapScale = {
  colors: ["#e6cba6", "#d9e0ee", "#bccae3", "#9fb1d5", "#8298c5", "#677fb1", "#4d6496", "#364974"],
  steps: [0.5, 4, 8, 12, 16, 22, 28],
  unit: " g",
};

// Full days often go past the 50 g circle, so the colors keep going to 80 g.
export const PROTEIN_HEATMAP: HeatmapScale = {
  colors: ["#c9d3df", "#f7e8cf", "#f0d5aa", "#e7bf82", "#dba65e", "#c08940", "#9a6a2b", "#714919"],
  steps: [0.5, 10, 20, 35, 50, 65, 80],
  unit: " g",
};

export const HEATMAP_UNLOGGED = "#e4e7e4"; // pale grey

export function getHeatmapColor(value: number, { colors, steps }: HeatmapScale): string {
  return colors[steps.filter((step) => value >= step).length];
}

/** How each kind of food looks in the category breakdowns. */
export const FOOD_GROUPS: Record<FoodGroup, { label: string; color: string }> = {
  fruit: { label: "Fruit", color: "#e3a05c" },
  vegetable: { label: "Vegetables", color: "#5f8a70" },
  legume: { label: "Legumes", color: "#7a5c48" },
  starch: { label: "Starches", color: "#e0cd9c" },
  nut: { label: "Nuts & Seeds", color: "#a9bd72" },
  meat: { label: "Meat", color: "#c4675c" },
  fish: { label: "Fish & Seafood", color: "#5f9ea6" },
  egg: { label: "Eggs", color: "#e8bf3f" },
  dairy: { label: "Dairy", color: "#8fa6d0" },
  other: { label: "Other", color: "#a9b0ab" },
};
