/** "other" foods add fiber and protein but don't count as portions. */
export type FoodCategory = "fruit" | "vegetable" | "legume" | "other";

export interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  category: FoodCategory;
  color_group: string;
  portion_description: string;
  display_order: number;
  /** Estimated grams in one portion. Null means use the category average. */
  fiber_g?: number | null;
  protein_g?: number | null;
  /** Rough weight of one serving as eaten, such as "85 g". */
  weight?: string | null;
  /** The same serving before cooking, for foods where the weight changes. */
  uncooked_weight?: string | null;
  /** Set on a kind of another food, such as chicken breast under Chicken. */
  parent_id?: string | null;
  user_id?: string | null;
  is_custom?: boolean;
}

export interface FoodLog {
  id: string;
  user_id: string;
  food_item_id: string;
  log_date: string;
  portions: number;
}

export interface FoodLogWithItem extends FoodLog {
  food_items: FoodItem;
}
