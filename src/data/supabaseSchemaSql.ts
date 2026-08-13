export const SUPABASE_SQL_SCHEMA = `-- ==============================================================================
-- KWÊXA GROUP | کوێخا گرووپ
-- Supabase PostgreSQL Database Schema & Initial Seed Data
-- ==============================================================================

-- 1. Create site_settings table
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_name VARCHAR(255) NOT NULL DEFAULT 'KWÊXA GROUP',
  site_name_ku VARCHAR(255) NOT NULL DEFAULT 'كوێخا گرووپ',
  established_year INT NOT NULL DEFAULT 2021,
  phone VARCHAR(50) NOT NULL DEFAULT '+9647504215555',
  email VARCHAR(100) NOT NULL DEFAULT 'kwexa.group@gmail.com',
  address_ku TEXT NOT NULL DEFAULT 'شەقامی گوڵان ١٢١ بەختیاری، هەولێر، عێراق',
  address_en TEXT NOT NULL DEFAULT 'Gulan St. 121 Bakhtyari, Erbil, Iraq',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Create statistics table
CREATE TABLE IF NOT EXISTS public.statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  value VARCHAR(50) NOT NULL,
  label_ku VARCHAR(100) NOT NULL,
  label_en VARCHAR(100) NOT NULL,
  sublabel_ku VARCHAR(255),
  sublabel_en VARCHAR(255),
  icon VARCHAR(50) NOT NULL,
  order_index INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 3. Create company_divisions table (8 Divisions)
CREATE TABLE IF NOT EXISTS public.company_divisions (
  id INT PRIMARY KEY,
  number INT NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name_ku VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  subtitle_ku VARCHAR(255) NOT NULL,
  subtitle_en VARCHAR(255) NOT NULL,
  description_ku TEXT NOT NULL,
  description_en TEXT NOT NULL,
  icon_name VARCHAR(100) NOT NULL,
  image_url TEXT,
  order_index INT NOT NULL DEFAULT 0
);

-- 4. Create departments table (4 Key Internal Depts)
CREATE TABLE IF NOT EXISTS public.departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(100) NOT NULL UNIQUE,
  title_ku VARCHAR(255) NOT NULL,
  title_en VARCHAR(255) NOT NULL,
  subtitle_ku VARCHAR(255),
  subtitle_en VARCHAR(255),
  description_ku TEXT NOT NULL,
  description_en TEXT NOT NULL,
  responsibilities_ku TEXT[] DEFAULT '{}',
  responsibilities_en TEXT[] DEFAULT '{}',
  icon VARCHAR(50) NOT NULL,
  order_index INT NOT NULL DEFAULT 0
);

-- 5. Create leadership table
CREATE TABLE IF NOT EXISTS public.leadership (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ku VARCHAR(255) NOT NULL DEFAULT 'هاوكار كوێخا حەسەن ڕەسوڵ',
  name_en VARCHAR(255) NOT NULL DEFAULT 'Hawkar H. K. Rasul',
  title_ku VARCHAR(255) NOT NULL DEFAULT 'سەرۆكی گشتی گرووپی كۆمپانیاكانی كوێخا',
  title_en VARCHAR(255) NOT NULL DEFAULT 'CEO & President',
  company_ku VARCHAR(255) NOT NULL DEFAULT 'کوێخا گروپ',
  company_en VARCHAR(255) NOT NULL DEFAULT 'KWÊXA GROUP',
  signature_text VARCHAR(255) NOT NULL DEFAULT 'Hawkar H. K. Rasul',
  image_url TEXT
);

-- 6. Create contact_inquiries table
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL,
  division_interest VARCHAR(100),
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leadership ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public Read Settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public Read Statistics" ON public.statistics FOR SELECT USING (true);
CREATE POLICY "Public Read Divisions" ON public.company_divisions FOR SELECT USING (true);
CREATE POLICY "Public Read Departments" ON public.departments FOR SELECT USING (true);
CREATE POLICY "Public Read Leadership" ON public.leadership FOR SELECT USING (true);

-- Public Insert for Inquiries
CREATE POLICY "Public Insert Inquiries" ON public.contact_inquiries FOR INSERT WITH CHECK (true);

-- Storage bucket setup
INSERT INTO storage.buckets (id, name, public) 
VALUES ('site-assets', 'site-assets', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Read Assets" ON storage.objects FOR SELECT USING (bucket_id = 'site-assets');
`;
