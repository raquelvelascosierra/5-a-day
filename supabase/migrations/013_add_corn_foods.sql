-- Approximate USDA values. A fist is about 1 cup of cooked grits.
INSERT INTO food_items (name, emoji, category, color_group, portion_description, display_order, fiber_g, protein_g, weight, uncooked_weight)
SELECT v.name, v.emoji, 'other', v.color_group, v.portion, v.display_order, v.fiber, v.protein, v.weight, v.uncooked
FROM (VALUES
  ('Tortilla Chips', '🫓', 'beige', '10 chips', 250, 1.5, 2, '28 g', NULL),
  ('Grits/Polenta', '🥣', 'yellow', '1 fist, cooked', 251, 2, 4, '240 g', '40 g'),
  ('Arepa', '🫓', 'beige', '1 medium', 252, 2.5, 5, '100 g', NULL)
) AS v(name, emoji, color_group, portion, display_order, fiber, protein, weight, uncooked)
WHERE NOT EXISTS (
  SELECT 1 FROM food_items f WHERE f.name = v.name AND f.category = 'other' AND f.user_id IS NULL
);
