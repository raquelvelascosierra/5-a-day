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

/** Estimated fiber and protein in one portion. */
export function getNutrients(item: NutrientSource): Nutrients {
  const average = CATEGORY_AVERAGE[item.category];
  return {
    fiber: item.fiber_g ?? average.fiber,
    protein: item.protein_g ?? average.protein,
  };
}

/** Adds up the estimated fiber and protein in a set of logs. */
export function sumNutrients(
  logs: { portions: number; food_items: NutrientSource }[]
): Nutrients {
  const total = { fiber: 0, protein: 0 };
  for (const { portions, food_items } of logs) {
    const { fiber, protein } = getNutrients(food_items);
    total.fiber += portions * fiber;
    total.protein += portions * protein;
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

export type FoodGroup =
  | "fruit"
  | "vegetable"
  | "legume"
  | "starch"
  | "nut"
  | "meat"
  | "fish"
  | "egg"
  | "dairy"
  | "other";

/** Words that place a food from the Other tab in a group. The first match wins. */
const FOOD_GROUP_WORDS: [FoodGroup, RegExp][] = [
  ["nut", /\b(nuts?|\w+nuts?|almonds?|pistachios?|cashews?|pecans?|seeds?|chia|flax|tahini)\b/i],
  [
    "starch",
    /\b(bread|toast|bagels?|pitas?|naan|wraps?|tortillas?|arepas?|crackers?|cereal|granola|muesli|oats?|oatmeal|porridge|pasta|spaghetti|noodles?|rice|quinoa|couscous|bulgur|barley|farro|polenta|grits|popcorn|pancakes?|waffles?|potato(es)?|gnocchi)\b/i,
  ],
  ["egg", /\b(eggs?|omelette|omelet|frittata)\b/i],
  ["dairy", /\b(yogurt|yoghurt|skyr|kefir|milk|cheese|cheddar|mozzarella|feta|parmesan|ricotta|halloumi|whey)\b/i],
  [
    "fish",
    /\b(fish|tuna|salmon|cod|trout|sardines?|mackerel|anchov(y|ies)|shrimps?|prawns?|crab|lobster|scallops?|mussels?|clams?|squid|octopus)\b/i,
  ],
  [
    "meat",
    /\b(meat|meatballs?|chicken|turkey|duck|beef|steak|burgers?|pork|ham|bacon|sausages?|lamb|veal|prosciutto|salami|chorizo)\b/i,
  ],
];

/** Sorts a food by what it is, splitting up the foods in the Other tab. */
export function getFoodGroup(item: Pick<FoodItem, "category" | "name">): FoodGroup {
  if (item.category !== "other") return item.category;
  return FOOD_GROUP_WORDS.find(([, words]) => words.test(item.name))?.[0] ?? "other";
}
