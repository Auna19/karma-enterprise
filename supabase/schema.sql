-- ============================================================
-- KARMA ENTERPRISE — SUPABASE DATABASE SCHEMA & SEED DATA
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Enquiries Table
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  event_type TEXT NOT NULL,
  event_package TEXT DEFAULT '',
  event_date DATE,
  event_location TEXT,
  guest_count INTEGER,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in-progress', 'completed')),
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Services Table
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  icon TEXT DEFAULT '✦',
  image_url TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Portfolio Table
CREATE TABLE IF NOT EXISTS public.portfolio (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT 'Grand Events',
  event_date DATE,
  location TEXT DEFAULT '',
  cover_url TEXT DEFAULT '',
  video_url TEXT DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Portfolio Media Table (additional images/videos per project)
CREATE TABLE IF NOT EXISTS public.portfolio_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  portfolio_id UUID NOT NULL REFERENCES public.portfolio(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  caption TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Homepage Content Table (singleton)
CREATE TABLE IF NOT EXISTS public.homepage_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hero_headline TEXT NOT NULL DEFAULT 'Every Moment Deserves to Be Extraordinary.',
  hero_description TEXT NOT NULL DEFAULT 'From intimate celebrations to grand occasions, Karma Enterprise brings your vision to life with thoughtful planning, beautiful details, and unforgettable experiences.',
  hero_image_url TEXT DEFAULT '/assets/images/event-hero-1.jpeg',
  hero_video_url TEXT DEFAULT '',
  hero_btn1_label TEXT DEFAULT 'Explore Our Work',
  hero_btn2_label TEXT DEFAULT 'Plan Your Event',
  about_headline TEXT DEFAULT 'Where Vision Meets Unforgettable Reality',
  about_description TEXT DEFAULT '',
  show_about BOOLEAN NOT NULL DEFAULT true,
  show_services BOOLEAN NOT NULL DEFAULT true,
  show_portfolio BOOLEAN NOT NULL DEFAULT true,
  show_ceo BOOLEAN NOT NULL DEFAULT true,
  show_testimonials BOOLEAN NOT NULL DEFAULT true,
  show_why_choose BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. CEO Profile Table (singleton)
CREATE TABLE IF NOT EXISTS public.ceo_profile (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT DEFAULT '',
  title TEXT DEFAULT 'Founder & CEO',
  bio TEXT DEFAULT '',
  message TEXT DEFAULT 'Every event is a canvas, and I believe that with the right vision, passion, and attention to detail, we can create something truly remarkable — a moment that lives on in the hearts of everyone present.',
  photo_url TEXT DEFAULT '/assets/ceo/ceo-main.jpg',
  secondary_photo_url TEXT DEFAULT '/assets/ceo/ceo-seated.jpg',
  visible BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Testimonials Table (only genuine client testimonials)
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_name TEXT NOT NULL,
  event_type TEXT DEFAULT '',
  testimonial TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  photo_url TEXT DEFAULT '',
  published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Site Settings Table (singleton)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_name TEXT NOT NULL DEFAULT 'Karma Enterprise',
  tagline TEXT DEFAULT 'Event Planning, Decoration, Catering Services and More',
  email TEXT NOT NULL DEFAULT 'Karmaabubakar00@gmail.com',
  phone TEXT NOT NULL DEFAULT '+234 816 847 1875',
  phone_alt TEXT DEFAULT '',
  whatsapp TEXT DEFAULT 'https://wa.me/2348168471875',
  instagram TEXT DEFAULT 'https://www.instagram.com/karmaa_enterprise?jplx=NDZvajRyNGl5czNv',
  facebook TEXT DEFAULT 'https://www.facebook.com/share/1EywyzXEQH/',
  address TEXT DEFAULT '',
  logo_url TEXT DEFAULT '/assets/logo.jpeg',
  seo_title TEXT DEFAULT 'Karma Enterprise | Event Planning, Decoration, Catering Services and More',
  seo_description TEXT DEFAULT 'Premium event planning and management in Nigeria. Weddings, corporate events, birthday celebrations and more.',
  footer_copyright TEXT DEFAULT '© 2026 Karma Enterprise. All rights reserved.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Media Library Table
CREATE TABLE IF NOT EXISTS public.media_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filename TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL DEFAULT 0,
  folder TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- Note: Disable public signups in Supabase Auth Dashboard so
-- only invited/created admin accounts exist in auth.users.
-- ============================================================

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ceo_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_library ENABLE ROW LEVEL SECURITY;

-- Enquiries: public can INSERT, only authenticated admin can SELECT/UPDATE/DELETE
CREATE POLICY "Public can submit enquiries" ON public.enquiries
  FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Admin can view enquiries" ON public.enquiries
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admin can update enquiries" ON public.enquiries
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin can delete enquiries" ON public.enquiries
  FOR DELETE TO authenticated USING (true);

-- Services: public reads published, admin manages all
CREATE POLICY "Public reads published services" ON public.services
  FOR SELECT TO anon USING (published = true);

CREATE POLICY "Admin reads all services" ON public.services
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admin inserts services" ON public.services
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Admin updates services" ON public.services
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin deletes services" ON public.services
  FOR DELETE TO authenticated USING (true);

-- Portfolio: public reads published, admin manages all
CREATE POLICY "Public reads published portfolio" ON public.portfolio
  FOR SELECT TO anon USING (published = true);

CREATE POLICY "Admin reads all portfolio" ON public.portfolio
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admin inserts portfolio" ON public.portfolio
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Admin updates portfolio" ON public.portfolio
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin deletes portfolio" ON public.portfolio
  FOR DELETE TO authenticated USING (true);

-- Portfolio Media: public reads media of published portfolio items
CREATE POLICY "Public reads published portfolio media" ON public.portfolio_media
  FOR SELECT TO anon USING (
    EXISTS (
      SELECT 1 FROM public.portfolio p
      WHERE p.id = portfolio_id AND p.published = true
    )
  );

CREATE POLICY "Admin manages portfolio media" ON public.portfolio_media
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Homepage Content: public reads, admin manages
CREATE POLICY "Public reads homepage content" ON public.homepage_content
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Admin manages homepage content" ON public.homepage_content
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- CEO Profile: public reads, admin manages
CREATE POLICY "Public reads ceo profile" ON public.ceo_profile
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Admin manages ceo profile" ON public.ceo_profile
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Testimonials: public reads published only, admin manages all
CREATE POLICY "Public reads published testimonials" ON public.testimonials
  FOR SELECT TO anon USING (published = true);

CREATE POLICY "Admin reads all testimonials" ON public.testimonials
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admin manages testimonials" ON public.testimonials
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Site Settings: public reads, admin manages
CREATE POLICY "Public reads site settings" ON public.site_settings
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Admin manages site settings" ON public.site_settings
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Media Library: admin only
CREATE POLICY "Admin manages media library" ON public.media_library
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- STORAGE BUCKET & POLICIES
-- ============================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view media" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'media');

CREATE POLICY "Admin can upload media" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');

CREATE POLICY "Admin can update media" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'media') WITH CHECK (bucket_id = 'media');

CREATE POLICY "Admin can delete media" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'media');

-- ============================================================
-- INITIAL SEED DATA
-- ============================================================

INSERT INTO public.site_settings (business_name, tagline, email, phone, phone_alt, whatsapp, instagram, facebook)
SELECT 'Karma Enterprise', 'Event Planning, Decoration, Catering Services and More', 'Karmaabubakar00@gmail.com', '+234 816 847 1875', '', 'https://wa.me/2348168471875', 'https://www.instagram.com/karmaa_enterprise?jplx=NDZvajRyNGl5czNv', 'https://www.facebook.com/share/1EywyzXEQH/'
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

INSERT INTO public.homepage_content (hero_headline, hero_description)
SELECT 'Every Moment Deserves to Be Extraordinary.', 'From intimate celebrations to grand occasions, Karma Enterprise brings your vision to life with thoughtful planning, beautiful details, and unforgettable experiences.'
WHERE NOT EXISTS (SELECT 1 FROM public.homepage_content);

INSERT INTO public.ceo_profile (photo_url, secondary_photo_url, visible)
SELECT '/assets/ceo/ceo-main.jpg', '/assets/ceo/ceo-seated.jpg', true
WHERE NOT EXISTS (SELECT 1 FROM public.ceo_profile);

INSERT INTO public.services (title, description, icon, sort_order, published)
SELECT * FROM (VALUES
  ('Wedding Planning', 'Your wedding day deserves every detail to be perfect. We plan and coordinate every element — from the first bloom to the final farewell — ensuring a seamlessly beautiful celebration of your love.', '💍', 1, true),
  ('Corporate Events', 'Elevate your brand with professionally executed corporate events. We handle conferences, product launches, award ceremonies, and company celebrations with precision and style.', '🏢', 2, true),
  ('Birthday Celebrations', 'Mark every milestone in extraordinary fashion. From intimate gatherings to grand birthday galas, we craft personalized celebrations that reflect your unique personality.', '🎂', 3, true),
  ('Engagement Ceremonies', 'Begin your forever story with a ceremony that captures the magic of the moment. We design and execute engagement celebrations that you and your guests will treasure for a lifetime.', '💎', 4, true),
  ('Event Decoration & Styling', 'Transforming spaces into extraordinary environments is our art. We curate stunning decorative themes — from lush florals to dramatic lighting — creating immersive visual experiences.', '✨', 5, true),
  ('Souvenir & Gift Curation', 'Every guest deserves to leave with something beautiful. We design and curate bespoke souvenirs and gifts that reflect your event''s theme and leave a lasting impression.', '🎁', 6, true),
  ('Private Parties', 'Whether an intimate dinner or a lavish private gathering, we create exclusive experiences tailored to your vision, managing every detail so you can be fully present.', '🥂', 7, true),
  ('Venue Coordination', 'Finding and preparing the perfect venue is our expertise. We scout, negotiate, and transform venues into spectacular event spaces aligned with your vision and budget.', '🏛️', 8, true)
) AS v(title, description, icon, sort_order, published)
WHERE NOT EXISTS (SELECT 1 FROM public.services);
