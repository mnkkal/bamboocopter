-- Bamboo Copter Storage Configuration Migration
-- Migration: 20261113000001_storage_setup.sql

-- Insert storage bucket 'product-media' if it does not exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-media',
  'product-media',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf'];

-- Storage RLS Policies:
-- 1. Public can read/download files from the 'product-media' bucket
CREATE POLICY "Public Read Product Media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-media');

-- 2. Only authenticated administrators can upload product media
CREATE POLICY "Admin Upload Product Media"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'product-media'
    AND public.is_admin()
  );

-- 3. Only authenticated administrators can update product media
CREATE POLICY "Admin Update Product Media"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'product-media'
    AND public.is_admin()
  );

-- 4. Only authenticated administrators can delete product media
CREATE POLICY "Admin Delete Product Media"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'product-media'
    AND public.is_admin()
  );
