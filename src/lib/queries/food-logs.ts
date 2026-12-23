import { createClient } from "@/lib/supabase/server";
import { subDays, toDateString } from "@/lib/utils/dates";
import type { FoodLogWithItem } from "@/types/database";

export async function getLogsForDate(date: string): Promise<FoodLogWithItem[]> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("food_logs")
    .select("*, food_items(*)")
    .eq("user_id", user.id)
    .eq("log_date", date);

  if (error) throw error;
  return data as FoodLogWithItem[];
}

export async function getRecentFoods(): Promise<
  { food_item_id: string; count: number; food_items: { id: string; name: string; emoji: string; category: string; portion_description: string } }[]
> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  // Get most frequently logged foods in the last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const dateStr = thirtyDaysAgo.toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("food_logs")
    .select("food_item_id, food_items!inner(id, name, emoji, category, portion_description)")
    .eq("user_id", user.id)
    .gte("log_date", dateStr)
    .neq("food_items.category", "other");

  if (error) throw error;

  // Count occurrences and sort
  const counts = new Map<string, { food_item_id: string; count: number; food_items: { id: string; name: string; emoji: string; category: string; portion_description: string } }>();
  for (const log of data || []) {
    const existing = counts.get(log.food_item_id);
    if (existing) {
      existing.count++;
    } else {
      counts.set(log.food_item_id, {
        food_item_id: log.food_item_id,
        count: 1,
        food_items: log.food_items as unknown as { id: string; name: string; emoji: string; category: string; portion_description: string },
      });
    }
  }

  return Array.from(counts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}

/** How many of the last 90 days each food in the Other tab was logged on. */
export async function getOtherFoodCounts(): Promise<Record<string, number>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return {};

  const { data, error } = await supabase
    .from("food_logs")
    .select("food_item_id, food_items!inner(category)")
    .eq("user_id", user.id)
    .gte("log_date", toDateString(subDays(new Date(), 90)))
    .eq("food_items.category", "other");

  if (error) throw error;

  const counts: Record<string, number> = {};
  for (const { food_item_id } of data || []) {
    counts[food_item_id] = (counts[food_item_id] ?? 0) + 1;
  }
  return counts;
}

export async function isDayLogged(date: string): Promise<boolean> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;

  const { data } = await supabase
    .from("logged_days")
    .select("id")
    .eq("user_id", user.id)
    .eq("log_date", date)
    .single();

  return !!data;
}

export async function getLoggedDatesForMonth(
  year: number,
  month: number
): Promise<{ date: string; count: number }[]> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
  const endMonth = month === 12 ? 1 : month + 1;
  const endYear = month === 12 ? year + 1 : year;
  const endDate = `${endYear}-${String(endMonth).padStart(2, "0")}-01`;

  const { data, error } = await supabase
    .from("food_logs")
    .select("log_date, portions, food_items!inner(category)")
    .eq("user_id", user.id)
    .gte("log_date", startDate)
    .lt("log_date", endDate)
    .neq("food_items.category", "other");

  if (error) throw error;

  const dateCounts = new Map<string, number>();
  for (const log of data || []) {
    dateCounts.set(
      log.log_date,
      (dateCounts.get(log.log_date) || 0) + log.portions
    );
  }

  return Array.from(dateCounts.entries()).map(([date, count]) => ({
    date,
    count,
  }));
}
