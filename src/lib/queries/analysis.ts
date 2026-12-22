import { createClient } from "@/lib/supabase/server";
import type { FoodLogWithItem } from "@/types/database";

const PAGE_SIZE = 1000;

export async function getLogsForRange(
  startDate: string,
  endDate: string
): Promise<FoodLogWithItem[]> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  // Supabase caps each response at 1,000 rows by default, so fetch in pages.
  // Sorting by id as well keeps the order stable between pages.
  const logs: FoodLogWithItem[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("food_logs")
      .select("*, food_items(*)")
      .eq("user_id", user.id)
      .gte("log_date", startDate)
      .lte("log_date", endDate)
      .order("log_date")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);

    if (error) throw error;
    logs.push(...(data as FoodLogWithItem[]));
    if (data.length < PAGE_SIZE) return logs;
  }
}

export async function getLogsForYear(): Promise<FoodLogWithItem[]> {
  const year = new Date().getFullYear();
  const startDate = `${year}-01-01`;
  const endDate = `${year}-12-31`;
  return getLogsForRange(startDate, endDate);
}

export async function getLoggedDaysForYear(): Promise<Set<string>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Set();

  const year = new Date().getFullYear();
  const { data, error } = await supabase
    .from("logged_days")
    .select("log_date")
    .eq("user_id", user.id)
    .gte("log_date", `${year}-01-01`)
    .lte("log_date", `${year}-12-31`);

  if (error) throw error;
  return new Set((data || []).map((d) => d.log_date));
}
