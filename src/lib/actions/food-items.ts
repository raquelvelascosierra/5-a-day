"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { FoodCategory, FoodItem } from "@/types/database";

interface AddCustomFoodInput {
  name: string;
  emoji: string;
  category: FoodCategory;
  color_group: string;
  portion_description: string;
  fiber_g?: number;
  protein_g?: number;
}

export async function addCustomFoodItem(
  input: AddCustomFoodInput
): Promise<{ data?: FoodItem; error?: string }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Not authenticated" };
  }

  // Validate name
  const name = input.name.trim();
  if (name.length < 1 || name.length > 50) {
    return { error: "Name must be between 1 and 50 characters" };
  }

  if (!input.emoji) {
    return { error: "Please select an icon" };
  }

  for (const grams of [input.fiber_g, input.protein_g]) {
    if (grams !== undefined && !(grams >= 0 && grams <= 100)) {
      return { error: "Grams must be between 0 and 100" };
    }
  }

  // Check for duplicates (same name + category for this user or globally)
  const { data: existing } = await supabase
    .from("food_items")
    .select("id")
    .ilike("name", name)
    .eq("category", input.category)
    .limit(1)
    .single();

  if (existing) {
    return { error: `"${name}" already exists in this category` };
  }

  // Get the max display_order to place new item at the end
  const { data: maxOrder } = await supabase
    .from("food_items")
    .select("display_order")
    .eq("category", input.category)
    .order("display_order", { ascending: false })
    .limit(1)
    .single();

  const displayOrder = (maxOrder?.display_order ?? 0) + 1;

  const { data, error } = await supabase
    .from("food_items")
    .insert({
      name,
      emoji: input.emoji,
      category: input.category,
      color_group: input.color_group,
      portion_description: input.portion_description,
      display_order: displayOrder,
      fiber_g: input.fiber_g,
      protein_g: input.protein_g,
      user_id: user.id,
      is_custom: true,
    })
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/log");
  return { data: data as FoodItem };
}
