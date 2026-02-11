"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { FoodItem } from "@/types/database";

interface AddCustomFoodInput {
  name: string;
  emoji: string;
  category: "fruit" | "vegetable" | "legume";
  color_group: string;
  portion_description: string;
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
    return { error: "Please select an emoji" };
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
