"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

async function markDayAsLogged(userId: string, logDate: string) {
  const supabase = await createClient();
  await supabase
    .from("logged_days")
    .upsert({ user_id: userId, log_date: logDate }, { onConflict: "user_id,log_date" });
}

// Foods from the Other tab don't mark the day as logged. Otherwise a day with
// only breakfast eggs on it would be recorded as a day with 0 portions.
export async function toggleFoodLog(
  foodItemId: string,
  logDate: string,
  marksDay = true
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  // Check if a log exists for this food item on this date
  const { data: existing } = await supabase
    .from("food_logs")
    .select("id")
    .eq("user_id", user.id)
    .eq("food_item_id", foodItemId)
    .eq("log_date", logDate)
    .single();

  if (existing) {
    // Delete the log
    const { error } = await supabase
      .from("food_logs")
      .delete()
      .eq("id", existing.id);

    if (error) return { error: error.message };
    revalidatePath("/log");
    return { action: "removed" as const };
  } else {
    // Insert a new log
    const { error } = await supabase.from("food_logs").insert({
      user_id: user.id,
      food_item_id: foodItemId,
      log_date: logDate,
      portions: 1,
    });

    if (error) return { error: error.message };

    if (marksDay) await markDayAsLogged(user.id, logDate);

    revalidatePath("/log");
    return { action: "added" as const };
  }
}

export async function updateFoodLogPortions(
  foodItemId: string,
  logDate: string,
  portions: number,
  marksDay = true
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  // Upsert: updates if exists, inserts if not
  const { error } = await supabase
    .from("food_logs")
    .upsert(
      { user_id: user.id, food_item_id: foodItemId, log_date: logDate, portions },
      { onConflict: "user_id,food_item_id,log_date" }
    );

  if (error) return { error: error.message };

  if (marksDay) await markDayAsLogged(user.id, logDate);

  revalidatePath("/log");
  return { success: true };
}

export async function toggleDayLogged(logDate: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  // Check if day is already marked as logged
  const { data: existing } = await supabase
    .from("logged_days")
    .select("id")
    .eq("user_id", user.id)
    .eq("log_date", logDate)
    .single();

  if (existing) {
    // Remove the day marker (only if no portions are logged for that day)
    const { data: foodLogs } = await supabase
      .from("food_logs")
      .select("id, food_items!inner(category)")
      .eq("user_id", user.id)
      .eq("log_date", logDate)
      .neq("food_items.category", "other")
      .limit(1);

    if (foodLogs && foodLogs.length > 0) {
      return { error: "Remove food items first before unmarking this day" };
    }

    await supabase.from("logged_days").delete().eq("id", existing.id);
    revalidatePath("/log");
    return { action: "unmarked" as const };
  } else {
    await markDayAsLogged(user.id, logDate);
    revalidatePath("/log");
    return { action: "marked" as const };
  }
}
