-- Deli Meat gets its own card. Approximate USDA and Health Canada values.
INSERT INTO food_items (name, emoji, category, color_group, portion_description, display_order, fiber_g, protein_g, weight)
SELECT 'Deli Meat', '🥪', 'other', 'red', '4 thin slices', 243, 0, 10, '56 g'
WHERE NOT EXISTS (
  SELECT 1 FROM food_items WHERE name = 'Deli Meat' AND category = 'other' AND user_id IS NULL
);

INSERT INTO food_items (name, emoji, category, color_group, portion_description, display_order, fiber_g, protein_g, weight, parent_id)
SELECT v.name, p.emoji, 'other', p.color_group, '4 thin slices', v.display_order, 0, v.protein, v.weight, p.id
FROM (VALUES
  ('Deli Turkey', 244, 10, '56 g'),
  ('Deli Chicken', 245, 10, '56 g'),
  ('Deli Ham', 246, 10, '56 g'),
  ('Deli Roast Beef', 247, 11, '56 g'),
  ('Salami', 248, 7, '30 g')
) AS v(name, display_order, protein, weight)
JOIN food_items p ON p.name = 'Deli Meat' AND p.category = 'other' AND p.user_id IS NULL
WHERE NOT EXISTS (
  SELECT 1 FROM food_items f WHERE f.name = v.name AND f.parent_id = p.id
);
