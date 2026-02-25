-- Change portions column from int to numeric to support partial portions (0.25, 0.5, 0.75)
ALTER TABLE food_logs ALTER COLUMN portions TYPE numeric USING portions::numeric;
