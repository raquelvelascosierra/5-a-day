-- One medium fruit now counts as a portion, and melon is measured in cups.
UPDATE food_items SET portion_description = '1 kiwi' WHERE name = 'Kiwi' AND user_id IS NULL;
UPDATE food_items SET portion_description = '1 clementine' WHERE name = 'Clementine' AND user_id IS NULL;
UPDATE food_items SET portion_description = '1 tangerine' WHERE name = 'Tangerine' AND user_id IS NULL;
UPDATE food_items SET portion_description = '1 plum' WHERE name = 'Plum' AND user_id IS NULL;
UPDATE food_items SET portion_description = '1 cup, cubed' WHERE name IN ('Watermelon', 'Melon') AND user_id IS NULL;
