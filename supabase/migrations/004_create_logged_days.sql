-- Track which days a user has explicitly logged (even if 0 portions)
CREATE TABLE IF NOT EXISTS logged_days (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  log_date date NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE (user_id, log_date)
);

CREATE INDEX idx_logged_days_user_date ON logged_days(user_id, log_date);

ALTER TABLE logged_days ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own logged_days"
  ON logged_days FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own logged_days"
  ON logged_days FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own logged_days"
  ON logged_days FOR DELETE TO authenticated
  USING (auth.uid() = user_id);
