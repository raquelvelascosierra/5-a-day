-- Create food_items reference table
CREATE TABLE IF NOT EXISTS food_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  emoji text NOT NULL,
  category text NOT NULL CHECK (category IN ('fruit', 'vegetable', 'legume')),
  color_group text NOT NULL,
  portion_description text NOT NULL,
  display_order int NOT NULL DEFAULT 0
);

-- RLS: all authenticated users can read
ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read food_items"
  ON food_items FOR SELECT
  TO authenticated
  USING (true);
