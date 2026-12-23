-- Kinds of a food, such as chicken breast under Chicken. The app keeps them off
-- the grid and offers them when the parent food is held down.
ALTER TABLE food_items ADD COLUMN IF NOT EXISTS parent_id uuid REFERENCES food_items(id);

UPDATE food_items
SET portion_description = '8 large shrimp'
WHERE name = 'Shrimp' AND category = 'other' AND user_id IS NULL;

-- Approximate USDA and Health Canada values times a typical serving weight.
INSERT INTO food_items (name, emoji, category, color_group, portion_description, display_order, fiber_g, protein_g, weight, uncooked_weight, parent_id)
SELECT v.name, p.emoji, 'other', p.color_group, v.portion, v.display_order, 0, v.protein, v.weight, v.uncooked, p.id
FROM (VALUES
  ('Chicken', 'Chicken Breast', '1 palm, cooked', 231, 26, '85 g', '115 g'),
  ('Chicken', 'Chicken Thigh', '1 palm, cooked', 232, 21, '85 g', '115 g'),
  ('Chicken', 'Chicken Tenders', '2 tenders', 233, 15, '90 g', NULL),
  ('Chicken', 'Ground Chicken', '1 palm, cooked', 234, 18, '85 g', '115 g'),
  ('Beef', 'Ground Beef', '1 palm, cooked', 235, 22, '85 g', '115 g'),
  ('Beef', 'Steak', '1 palm, cooked', 236, 24, '85 g', '115 g'),
  ('Beef', 'Stew Beef', '1 palm, cooked', 237, 28, '85 g', '130 g'),
  ('Pork', 'Pork Chop', '1 palm, cooked', 238, 24, '85 g', '115 g'),
  ('Pork', 'Pulled Pork', '1 palm, cooked', 239, 20, '85 g', '140 g'),
  ('Pork', 'Pork Sausage', '1 large link', 240, 14, '75 g', '100 g'),
  ('Pork', 'Bacon', '2 slices', 241, 6, '16 g', '55 g'),
  ('Pork', 'Ham', '2 slices', 242, 10, '56 g', NULL)
) AS v(parent, name, portion, display_order, protein, weight, uncooked)
JOIN food_items p ON p.name = v.parent AND p.category = 'other' AND p.user_id IS NULL
WHERE NOT EXISTS (
  SELECT 1 FROM food_items f WHERE f.name = v.name AND f.parent_id = p.id
);
