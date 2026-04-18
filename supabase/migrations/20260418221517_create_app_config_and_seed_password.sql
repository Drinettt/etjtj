/*
  # Create app_config table and seed password

  1. New Tables
    - `app_config`
      - `key` (text, primary key)
      - `value` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS
    - Allow anon and public read access

  3. Data
    - Insert default password 'Slaptazodis'
*/

CREATE TABLE IF NOT EXISTS app_config (
  key text PRIMARY KEY,
  value text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE app_config ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'app_config' AND policyname = 'Anyone can read app_config'
  ) THEN
    CREATE POLICY "Anyone can read app_config"
      ON app_config FOR SELECT
      TO anon
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'app_config' AND policyname = 'Allow public read access to app_config'
  ) THEN
    CREATE POLICY "Allow public read access to app_config"
      ON app_config FOR SELECT
      USING (true);
  END IF;
END $$;

INSERT INTO app_config (key, value)
VALUES ('password', 'Slaptazodis')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
