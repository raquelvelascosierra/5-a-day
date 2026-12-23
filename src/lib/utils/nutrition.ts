import type { FoodCategory, FoodItem } from "@/types/database";

/** Foods in the Other tab are logged for fiber and protein, never as portions. */
export function countsAsPortion(item: { category: string }): boolean {
  return item.category !== "other";
}

export interface Nutrients {
  fiber: number;
  protein: number;
}

/** Typical grams per portion, for foods that don't have their own estimate. */
const CATEGORY_AVERAGE: Record<FoodCategory, Nutrients> = {
  fruit: { fiber: 2, protein: 0.8 },
  vegetable: { fiber: 2, protein: 1.5 },
  legume: { fiber: 5, protein: 6.5 },
  other: { fiber: 0, protein: 0 },
};

type NutrientSource = Pick<FoodItem, "category" | "fiber_g" | "protein_g">;

/** Adds up the estimated fiber and protein in a set of logs. */
export function sumNutrients(
  logs: { portions: number; food_items: NutrientSource }[]
): Nutrients {
  const total = { fiber: 0, protein: 0 };
  for (const { portions, food_items: item } of logs) {
    const average = CATEGORY_AVERAGE[item.category];
    total.fiber += portions * (item.fiber_g ?? average.fiber);
    total.protein += portions * (item.protein_g ?? average.protein);
  }
  return total;
}

/** Grams in one portion that make a fruit, veg or legume stand out. */
const GOOD_SOURCE: Nutrients = { fiber: 2.5, protein: 5 };

export function isGoodSource(item: NutrientSource): { fiber: boolean; protein: boolean } {
  return {
    fiber: (item.fiber_g ?? 0) >= GOOD_SOURCE.fiber,
    protein: (item.protein_g ?? 0) >= GOOD_SOURCE.protein,
  };
}

export type OtherFoodGroup = "fiber" | "protein" | "lowFiber";

/** Sorts foods in the Other tab into groups by their estimates. */
export function getOtherFoodGroup(item: NutrientSource): OtherFoodGroup {
  const fiber = item.fiber_g ?? 0;
  const protein = item.protein_g ?? 0;
  if (fiber >= 3) return "fiber";
  // Pasta has some protein too, so a food with a little fiber needs more of it
  if (protein >= 10 || (protein >= 6 && fiber < 2)) return "protein";
  return "lowFiber";
}
