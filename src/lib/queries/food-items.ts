import { createClient } from "@/lib/supabase/server";
import type { FoodItem } from "@/types/database";

export async function getFoodItems(): Promise<FoodItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("food_items")
    .select("*")
    .order("display_order");

  if (error) throw error;
  return data as FoodItem[];
}

export async function getFoodItemsByCategory(
  category: string
): Promise<FoodItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("food_items")
    .select("*")
    .eq("category", category)
    .order("display_order");

  if (error) throw error;
  return data as FoodItem[];
}
