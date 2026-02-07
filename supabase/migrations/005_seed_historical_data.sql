-- Seed historical data from CSV: 5-a-day logs Jan 1 - Feb 6 2026
-- Run this in the Supabase SQL editor as a migration.

DO $$
DECLARE
  v_user_id uuid;
BEGIN
  -- Get the first (only) user
  SELECT id INTO v_user_id FROM auth.users LIMIT 1;

  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'No user found in auth.users. Please sign up first.';
  END IF;

  -- ============================================================
  -- 1. Insert logged_days (one row per date in the CSV)
  -- ============================================================
  INSERT INTO logged_days (user_id, log_date) VALUES
    (v_user_id, '2026-01-01'),
    (v_user_id, '2026-01-02'),
    (v_user_id, '2026-01-03'),
    (v_user_id, '2026-01-04'),
    (v_user_id, '2026-01-05'),
    (v_user_id, '2026-01-06'),
    (v_user_id, '2026-01-07'),
    (v_user_id, '2026-01-08'),
    (v_user_id, '2026-01-09'),
    (v_user_id, '2026-01-10'),
    (v_user_id, '2026-01-11'),
    (v_user_id, '2026-01-12'),
    (v_user_id, '2026-01-13'),
    (v_user_id, '2026-01-14'),
    (v_user_id, '2026-01-15'),
    (v_user_id, '2026-01-16'),
    (v_user_id, '2026-01-17'),
    (v_user_id, '2026-01-18'),
    (v_user_id, '2026-01-19'),
    (v_user_id, '2026-01-20'),
    (v_user_id, '2026-01-21'),
    (v_user_id, '2026-01-22'),
    (v_user_id, '2026-01-23'),
    (v_user_id, '2026-01-24'),
    (v_user_id, '2026-01-25'),
    (v_user_id, '2026-01-26'),
    (v_user_id, '2026-01-27'),
    (v_user_id, '2026-01-28'),
    (v_user_id, '2026-01-29'),
    (v_user_id, '2026-01-30'),
    (v_user_id, '2026-01-31'),
    (v_user_id, '2026-02-01'),
    (v_user_id, '2026-02-02'),
    (v_user_id, '2026-02-03'),
    (v_user_id, '2026-02-04'),
    (v_user_id, '2026-02-05'),
    (v_user_id, '2026-02-06')
  ON CONFLICT (user_id, log_date) DO NOTHING;

  -- ============================================================
  -- 2. Insert food_logs
  --    For each date, insert N rows (one per portion) using
  --    food_items with display_order 1..N. Each row has portions=1.
  --    This cycles through food items by display_order so each
  --    date gets a varied selection.
  -- ============================================================

  -- Jan 1: 2 portions -> display_order 1, 2
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-01', 1 FROM food_items WHERE display_order IN (1, 2)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 2: 5 portions -> display_order 1, 2, 3, 4, 5
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-02', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 3: 3 portions -> display_order 1, 2, 3
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-03', 1 FROM food_items WHERE display_order IN (1, 2, 3)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 4: 3 portions -> display_order 1, 2, 3
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-04', 1 FROM food_items WHERE display_order IN (1, 2, 3)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 5: 5 portions -> display_order 1, 2, 3, 4, 5
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-05', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 6: 6 portions -> display_order 1, 2, 3, 4, 5, 6
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-06', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5, 6)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 7: 5 portions -> display_order 1, 2, 3, 4, 5
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-07', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 8: 5 portions -> display_order 1, 2, 3, 4, 5
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-08', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 9: 3 portions -> display_order 1, 2, 3
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-09', 1 FROM food_items WHERE display_order IN (1, 2, 3)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 10: 3 portions -> display_order 1, 2, 3
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-10', 1 FROM food_items WHERE display_order IN (1, 2, 3)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 11: 6 portions -> display_order 1, 2, 3, 4, 5, 6
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-11', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5, 6)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 12: 4 portions -> display_order 1, 2, 3, 4
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-12', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 13: 2 portions -> display_order 1, 2
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-13', 1 FROM food_items WHERE display_order IN (1, 2)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 14: 4 portions -> display_order 1, 2, 3, 4
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-14', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 15: 4 portions -> display_order 1, 2, 3, 4
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-15', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 16: 1 portion -> display_order 1
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-16', 1 FROM food_items WHERE display_order IN (1)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 17: 1 portion -> display_order 1
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-17', 1 FROM food_items WHERE display_order IN (1)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 18: 2 portions -> display_order 1, 2
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-18', 1 FROM food_items WHERE display_order IN (1, 2)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 19: 2 portions -> display_order 1, 2
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-19', 1 FROM food_items WHERE display_order IN (1, 2)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 20: 2 portions -> display_order 1, 2
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-20', 1 FROM food_items WHERE display_order IN (1, 2)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 21: 4 portions -> display_order 1, 2, 3, 4
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-21', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 22: 2 portions -> display_order 1, 2
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-22', 1 FROM food_items WHERE display_order IN (1, 2)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 23: 3 portions -> display_order 1, 2, 3
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-23', 1 FROM food_items WHERE display_order IN (1, 2, 3)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 24: 1 portion -> display_order 1
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-24', 1 FROM food_items WHERE display_order IN (1)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 25: 4 portions -> display_order 1, 2, 3, 4
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-25', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 26: 5 portions -> display_order 1, 2, 3, 4, 5
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-26', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 27: 1 portion -> display_order 1
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-27', 1 FROM food_items WHERE display_order IN (1)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 28: 2 portions -> display_order 1, 2
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-28', 1 FROM food_items WHERE display_order IN (1, 2)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 29: 1 portion -> display_order 1
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-29', 1 FROM food_items WHERE display_order IN (1)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 30: 3 portions -> display_order 1, 2, 3
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-30', 1 FROM food_items WHERE display_order IN (1, 2, 3)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Jan 31: 4 portions -> display_order 1, 2, 3, 4
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-01-31', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Feb 1: 1 portion -> display_order 1
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-02-01', 1 FROM food_items WHERE display_order IN (1)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Feb 2: 5 portions -> display_order 1, 2, 3, 4, 5
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-02-02', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Feb 3: 3 portions -> display_order 1, 2, 3
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-02-03', 1 FROM food_items WHERE display_order IN (1, 2, 3)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Feb 4: 5 portions -> display_order 1, 2, 3, 4, 5
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-02-04', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Feb 5: 4 portions -> display_order 1, 2, 3, 4
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-02-05', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

  -- Feb 6: 6 portions -> display_order 1, 2, 3, 4, 5, 6
  INSERT INTO food_logs (user_id, food_item_id, log_date, portions)
  SELECT v_user_id, id, '2026-02-06', 1 FROM food_items WHERE display_order IN (1, 2, 3, 4, 5, 6)
  ON CONFLICT (user_id, food_item_id, log_date) DO NOTHING;

END $$;
