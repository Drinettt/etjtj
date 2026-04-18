
/*
  # Fix storage policies for country-photos bucket

  1. Creates permissive storage policies for the country-photos bucket
     so that photos can be uploaded, read, and deleted by anyone
     (this is a family-private app protected by password gate)
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM storage.buckets WHERE id = 'country-photos'
  ) THEN
    INSERT INTO storage.buckets (id, name, public) VALUES ('country-photos', 'country-photos', true);
  END IF;
END $$;

DROP POLICY IF EXISTS "Allow public read" ON storage.objects;
DROP POLICY IF EXISTS "Allow public upload" ON storage.objects;
DROP POLICY IF EXISTS "Allow public delete" ON storage.objects;

CREATE POLICY "country_photos_select"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'country-photos');

CREATE POLICY "country_photos_insert"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'country-photos');

CREATE POLICY "country_photos_delete"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'country-photos');
