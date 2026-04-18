/*
  # Storage policies for country-photos bucket

  Allows anyone (anon + authenticated) to upload, view, and delete photos
  since this app uses a password gate instead of Supabase auth.

  1. SELECT (download) - public read
  2. INSERT (upload) - allow all
  3. DELETE - allow all
*/

DROP POLICY IF EXISTS "Public read country photos" ON storage.objects;
DROP POLICY IF EXISTS "Allow upload country photos" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete country photos" ON storage.objects;

CREATE POLICY "Public read country photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'country-photos');

CREATE POLICY "Allow upload country photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'country-photos');

CREATE POLICY "Allow delete country photos"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'country-photos');
