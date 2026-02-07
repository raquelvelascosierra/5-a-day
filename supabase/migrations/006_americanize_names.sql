-- Rename British food names to American equivalents

UPDATE food_items SET name = 'Zucchini', portion_description = '½ large zucchini' WHERE name = 'Courgette';
UPDATE food_items SET name = 'Eggplant', portion_description = '⅓ eggplant' WHERE name = 'Aubergine';
UPDATE food_items SET name = 'Corn', portion_description = '3 heaped tbsp' WHERE name = 'Sweetcorn';
UPDATE food_items SET name = 'Arugula', portion_description = '1 bowl' WHERE name = 'Rocket';
UPDATE food_items SET name = 'Bok Choy', portion_description = '2 handfuls' WHERE name = 'Pak Choi';
UPDATE food_items SET name = 'Scallion', portion_description = '8 scallions' WHERE name = 'Spring Onion';
UPDATE food_items SET name = 'Beet', portion_description = '3 baby beets' WHERE name = 'Beetroot';
UPDATE food_items SET name = 'Fava Beans' WHERE name = 'Broad Beans';
UPDATE food_items SET name = 'Navy Beans' WHERE name = 'Haricot Beans';
UPDATE food_items SET name = 'Lima Beans' WHERE name = 'Butter Beans';
UPDATE food_items SET name = 'Black-eyed Peas' WHERE name = 'Black-eyed Beans';
