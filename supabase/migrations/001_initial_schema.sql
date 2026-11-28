-- RE9 Real Estate (RE9 Tres Ríos Real Estate, Culiacán, Sinaloa)
-- Initial Database Schema, RLS Policies & Storage Bucket Setup

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Properties Table
CREATE TABLE IF NOT EXISTS public.properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  operation text NOT NULL CHECK (operation IN ('Venta', 'Renta')),
  property_type text NOT NULL CHECK (property_type IN ('Casa', 'Departamento', 'Terreno', 'Local Comercial')),
  price numeric NOT NULL CHECK (price >= 0),
  currency text NOT NULL DEFAULT 'MXN' CHECK (currency IN ('MXN', 'USD')),
  city text NOT NULL DEFAULT 'Culiacán',
  zone text NOT NULL,
  bedrooms integer NOT NULL DEFAULT 0 CHECK (bedrooms >= 0),
  bathrooms numeric NOT NULL DEFAULT 0 CHECK (bathrooms >= 0),
  half_bathrooms integer NOT NULL DEFAULT 0 CHECK (half_bathrooms >= 0),
  land_area numeric NOT NULL DEFAULT 0 CHECK (land_area >= 0),
  construction_area numeric NOT NULL DEFAULT 0 CHECK (construction_area >= 0),
  parking_spaces integer NOT NULL DEFAULT 0 CHECK (parking_spaces >= 0),
  amenities text[] NOT NULL DEFAULT '{}',
  images text[] NOT NULL DEFAULT '{}',
  cover_image text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'activa' CHECK (status IN ('activa', 'pausada', 'vendida')),
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes for fast public filtering and admin inventory queries
CREATE INDEX IF NOT EXISTS idx_properties_status ON public.properties (status);
CREATE INDEX IF NOT EXISTS idx_properties_operation ON public.properties (operation);
CREATE INDEX IF NOT EXISTS idx_properties_zone ON public.properties (zone);
CREATE INDEX IF NOT EXISTS idx_properties_created_at ON public.properties (created_at DESC);

-- 3. Leads Table (Seller / Owner Property Listing Inquiries)
CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  property_type text NOT NULL,
  zone text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- 5. RLS Policies for public.properties
DROP POLICY IF EXISTS "Public can view active properties" ON public.properties;
CREATE POLICY "Public can view active properties"
  ON public.properties
  FOR SELECT
  USING (status = 'activa');

DROP POLICY IF EXISTS "Authenticated admins have full access to properties" ON public.properties;
CREATE POLICY "Authenticated admins have full access to properties"
  ON public.properties
  FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- 6. RLS Policies for public.leads
DROP POLICY IF EXISTS "Public can submit leads" ON public.leads;
CREATE POLICY "Public can submit leads"
  ON public.leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated admins can view leads" ON public.leads;
CREATE POLICY "Authenticated admins can view leads"
  ON public.leads
  FOR SELECT
  TO authenticated
  USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated admins can delete leads" ON public.leads;
CREATE POLICY "Authenticated admins can delete leads"
  ON public.leads
  FOR DELETE
  TO authenticated
  USING (auth.role() = 'authenticated');

-- 7. Public Storage Bucket for Property Photography
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-images', 'property-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies for property-images bucket
DROP POLICY IF EXISTS "Public can view property images" ON storage.objects;
CREATE POLICY "Public can view property images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'property-images');

DROP POLICY IF EXISTS "Authenticated admins can upload property images" ON storage.objects;
CREATE POLICY "Authenticated admins can upload property images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'property-images' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated admins can update property images" ON storage.objects;
CREATE POLICY "Authenticated admins can update property images"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'property-images' AND auth.role() = 'authenticated')
  WITH CHECK (bucket_id = 'property-images' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated admins can delete property images" ON storage.objects;
CREATE POLICY "Authenticated admins can delete property images"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'property-images' AND auth.role() = 'authenticated');
