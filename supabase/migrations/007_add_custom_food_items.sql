-- Add support for user-created custom food items
-- Items with user_id = NULL are global/shared; non-null means user-created

ALTER TABLE food_items ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE food_items ADD COLUMN is_custom boolean DEFAULT false;

-- Drop the existing SELECT policy and replace with one that includes user's custom items
DROP POLICY IF EXISTS "Authenticated users can read food_items" ON food_items;

CREATE POLICY "Users can read global and own food_items"
  ON food_items FOR SELECT
  TO authenticated
  USING (user_id IS NULL OR user_id = auth.uid());

-- Allow users to insert their own custom food items
CREATE POLICY "Users can insert own custom food_items"
  ON food_items FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid() AND is_custom = true);

-- Allow users to update their own custom food items
CREATE POLICY "Users can update own custom food_items"
  ON food_items FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid() AND is_custom = true);

-- Allow users to delete their own custom food items
CREATE POLICY "Users can delete own custom food_items"
  ON food_items FOR DELETE
  TO authenticated
  USING (user_id = auth.uid() AND is_custom = true);
