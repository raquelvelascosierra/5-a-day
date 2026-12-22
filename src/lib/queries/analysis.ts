import { addDays, startOfMonth, subMonths } from "date-fns";
import { createClient } from "@/lib/supabase/server";
import { toDateString } from "@/lib/utils/dates";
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

// Starts on the 1st of this month last year, which covers both the 12 month
// overview and the "1Y" range. Ends tomorrow, since the server runs on UTC and
// it can already be the next day where the user is.
function getPastYearRange() {
  const now = new Date();
  return {
    startDate: toDateString(startOfMonth(subMonths(now, 12))),
    endDate: toDateString(addDays(now, 1)),
  };
}

export async function getLogsForPastYear(): Promise<FoodLogWithItem[]> {
  const { startDate, endDate } = getPastYearRange();
  return getLogsForRange(startDate, endDate);
}

export async function getLoggedDaysForPastYear(): Promise<Set<string>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Set();

  const { startDate, endDate } = getPastYearRange();
  const { data, error } = await supabase
    .from("logged_days")
    .select("log_date")
    .eq("user_id", user.id)
    .gte("log_date", startDate)
    .lte("log_date", endDate);

  if (error) throw error;
  return new Set((data || []).map((d) => d.log_date));
}
