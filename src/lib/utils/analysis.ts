import { getWeekdayName } from "@/lib/utils/dates";
import { FOOD_GROUPS } from "@/lib/utils/colors";
import { countsAsPortion, getFoodGroup, getNutrients, type FoodGroup, type Nutrients } from "@/lib/utils/nutrition";
import type {
  DailyValue,
  FoodPair,
  NutrientAnalysis,
  NutrientSource,
  PairedFood,
  WeekdayAverage,
} from "@/types/analysis";
import type { FoodLogWithItem } from "@/types/database";

const MAX_SOURCES = 8;
const MAX_PAIRS = 8;
/** Fewer shared days than this could easily be a coincidence. */
const MIN_DAYS_TOGETHER = 6;

/** Averages the days on each weekday, Monday first. */
export function averageByWeekday(daily: DailyValue[]): WeekdayAverage[] {
  const totals = [0, 0, 0, 0, 0, 0, 0];
  const counts = [0, 0, 0, 0, 0, 0, 0];
  for (const { date, value } of daily) {
    const day = new Date(date + "T00:00:00").getDay();
    totals[day] += value;
    counts[day]++;
  }

  return [1, 2, 3, 4, 5, 6, 0].map((day) => ({
    day: getWeekdayName(day),
    average: counts[day] > 0 ? totals[day] / counts[day] : 0,
  }));
}

/**
 * Works out one nutrient for a set of logs. Days in loggedDays with no food
 * count as 0 g; days that aren't logged at all are left out.
 */
export function analyzeNutrient(
  logs: FoodLogWithItem[],
  loggedDays: string[],
  nutrient: keyof Nutrients
): NutrientAnalysis {
  const days = new Map<string, number>(loggedDays.map((date) => [date, 0]));
  const foods = new Map<string, NutrientSource>();
  const groups = new Map<FoodGroup, number>();

  for (const log of logs) {
    const grams = log.portions * getNutrients(log.food_items)[nutrient];
    days.set(log.log_date, (days.get(log.log_date) ?? 0) + grams);

    const food = foods.get(log.food_item_id) ?? {
      name: log.food_items.name,
      emoji: log.food_items.emoji,
      grams: 0,
    };
    food.grams += grams;
    foods.set(log.food_item_id, food);

    const group = getFoodGroup(log.food_items);
    groups.set(group, (groups.get(group) ?? 0) + grams);
  }

  const daily = Array.from(days, ([date, value]) => ({ date, value })).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  return {
    daily,
    average: daily.length > 0 ? daily.reduce((sum, d) => sum + d.value, 0) / daily.length : 0,
    highest: Math.max(0, ...daily.map((d) => d.value)),
    weekdays: averageByWeekday(daily),
    sources: Array.from(foods.values())
      .filter((food) => food.grams >= 0.5)
      .sort((a, b) => b.grams - a.grams)
      .slice(0, MAX_SOURCES),
    groups: Array.from(groups, ([group, grams]) => ({
      category: FOOD_GROUPS[group].label,
      count: Math.round(grams),
      fill: FOOD_GROUPS[group].color,
    }))
      .filter(({ count }) => count > 0)
      .sort((a, b) => b.count - a.count),
  };
}

/**
 * Finds foods logged on the same day more often than their popularity alone
 * would predict, strongest pairs first. Foods from the Other tab could only be
 * logged from firstOtherDay, so their pairs are compared over the days since.
 */
export function findFoodPairs(
  logs: FoodLogWithItem[],
  loggedDays: string[],
  firstOtherDay: string
): FoodPair[] {
  const foods = new Map<string, PairedFood & { isOther: boolean }>();
  const foodsByDay = new Map<string, Set<string>>(loggedDays.map((date) => [date, new Set()]));
  for (const { log_date, food_items: item } of logs) {
    foods.set(item.id, {
      id: item.id,
      name: item.name,
      emoji: item.emoji,
      isOther: !countsAsPortion(item),
    });
    const day = foodsByDay.get(log_date) ?? new Set();
    foodsByDay.set(log_date, day.add(item.id));
  }

  const count = (since: string) => {
    const single = new Map<string, number>();
    const together = new Map<string, number>();
    let days = 0;
    for (const [date, ids] of foodsByDay) {
      if (date < since) continue;
      days++;
      const sorted = Array.from(ids).sort();
      sorted.forEach((a, i) => {
        single.set(a, (single.get(a) ?? 0) + 1);
        for (const b of sorted.slice(i + 1)) {
          together.set(`${a} ${b}`, (together.get(`${a} ${b}`) ?? 0) + 1);
        }
      });
    }
    return { single, together, days };
  };
  const allDays = count("");
  const otherDays = count(firstOtherDay);

  const pairs: (FoodPair & { timesExpected: number })[] = [];
  for (const key of allDays.together.keys()) {
    const [a, b] = key.split(" ").map((id) => foods.get(id)!);
    const { single, together, days } = a.isOther || b.isOther ? otherDays : allDays;
    const shared = together.get(key) ?? 0;
    if (shared < MIN_DAYS_TOGETHER) continue;

    const timesExpected = (shared * days) / (single.get(a.id)! * single.get(b.id)!);
    if (timesExpected > 1) pairs.push({ foods: [a, b], days: shared, timesExpected });
  }

  return pairs
    .sort((a, b) => b.timesExpected - a.timesExpected || b.days - a.days)
    .slice(0, MAX_PAIRS);
}
