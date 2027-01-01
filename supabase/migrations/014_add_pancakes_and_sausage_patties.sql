-- Approximate USDA values. A sausage patty is about 27 g cooked, a 4-inch pancake 38 g.
INSERT INTO food_items (name, emoji, category, color_group, portion_description, display_order, fiber_g, protein_g, weight)
SELECT 'Pancakes', '🥞', 'other', 'beige', '2 pancakes', 254, 1, 5, '76 g'
WHERE NOT EXISTS (
  SELECT 1 FROM food_items WHERE name = 'Pancakes' AND category = 'other' AND user_id IS NULL
);

INSERT INTO food_items (name, emoji, category, color_group, portion_description, display_order, fiber_g, protein_g, weight, uncooked_weight, parent_id)
SELECT 'Sausage Patties', p.emoji, 'other', p.color_group, '2 patties', 241, 0, 10, '55 g', '80 g', p.id
FROM food_items p
WHERE p.name = 'Pork' AND p.category = 'other' AND p.user_id IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM food_items f WHERE f.name = 'Sausage Patties' AND f.parent_id = p.id
  );

-- Keeps the patties next to the sausage links in the list of kinds
UPDATE food_items f SET display_order = v.display_order
FROM (VALUES ('Bacon', 242), ('Ham', 243)) AS v(name, display_order), food_items p
WHERE f.name = v.name AND f.parent_id = p.id
  AND p.name = 'Pork' AND p.category = 'other' AND p.user_id IS NULL;
