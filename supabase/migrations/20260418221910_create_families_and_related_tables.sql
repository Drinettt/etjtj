/*
  # Create families, country_visits, and visit_photos tables

  1. New Tables
    - `families`
      - `id` (uuid, primary key)
      - `name` (text)
      - `animal` (text)
      - `color` (text)
      - `members` (text[])
      - `visited_countries` (text[])
      - `created_at` (timestamp)
    - `country_visits`
      - `id` (uuid, primary key)
      - `family_id` (uuid, foreign key)
      - `country_code` (text)
      - `year` (integer, nullable)
      - `created_at` (timestamp)
    - `visit_photos`
      - `id` (uuid, primary key)
      - `visit_id` (uuid, foreign key)
      - `photo_url` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Allow anon read/update for families
    - Allow anon read/insert/delete for country_visits and visit_photos

  3. Data
    - Seed 4 families: Sea Turtle, Elephant, Raccoon, Dog
*/

CREATE TABLE IF NOT EXISTS families (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  animal text NOT NULL,
  color text NOT NULL DEFAULT '#ffffff',
  members text[] NOT NULL DEFAULT '{}',
  visited_countries text[] NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE families ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'families' AND policyname = 'Anyone can read families') THEN
    CREATE POLICY "Anyone can read families"
      ON families FOR SELECT
      TO anon
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'families' AND policyname = 'Anyone can update families') THEN
    CREATE POLICY "Anyone can update families"
      ON families FOR UPDATE
      TO anon
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS country_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id uuid REFERENCES families(id) ON DELETE CASCADE,
  country_code text NOT NULL,
  year integer,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE country_visits ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'country_visits' AND policyname = 'Anyone can read country_visits') THEN
    CREATE POLICY "Anyone can read country_visits"
      ON country_visits FOR SELECT
      TO anon
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'country_visits' AND policyname = 'Anyone can insert country_visits') THEN
    CREATE POLICY "Anyone can insert country_visits"
      ON country_visits FOR INSERT
      TO anon
      WITH CHECK (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'country_visits' AND policyname = 'Anyone can delete country_visits') THEN
    CREATE POLICY "Anyone can delete country_visits"
      ON country_visits FOR DELETE
      TO anon
      USING (true);
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS visit_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_id uuid REFERENCES country_visits(id) ON DELETE CASCADE,
  photo_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE visit_photos ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'visit_photos' AND policyname = 'Anyone can read visit_photos') THEN
    CREATE POLICY "Anyone can read visit_photos"
      ON visit_photos FOR SELECT
      TO anon
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'visit_photos' AND policyname = 'Anyone can insert visit_photos') THEN
    CREATE POLICY "Anyone can insert visit_photos"
      ON visit_photos FOR INSERT
      TO anon
      WITH CHECK (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'visit_photos' AND policyname = 'Anyone can delete visit_photos') THEN
    CREATE POLICY "Anyone can delete visit_photos"
      ON visit_photos FOR DELETE
      TO anon
      USING (true);
  END IF;
END $$;

INSERT INTO families (name, animal, color, members, visited_countries)
VALUES
  ('Sea Turtle', 'sea_turtle', '#2dd4bf', ARRAY['Daiva', 'Marius', 'Ieva', 'Ema'], '{}'),
  ('Elephant', 'elephant', '#f97316', ARRAY['Jūratė', 'Markas', 'Titas', 'Deividas'], '{}'),
  ('Raccoon', 'raccoon', '#38bdf8', ARRAY['Auksė', 'Linas', 'Ugnė', 'Saulė', 'Benas'], '{}'),
  ('Dog', 'dog', '#f43f5e', ARRAY['Aušra'], '{}')
ON CONFLICT DO NOTHING;
