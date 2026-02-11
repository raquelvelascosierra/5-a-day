export interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  category: "fruit" | "vegetable" | "legume";
  color_group: string;
  portion_description: string;
  display_order: number;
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
