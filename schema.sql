-- BizBoost SA™ Supabase Schema
-- Run this in the Supabase SQL editor to set up the database

-- Business Listings
CREATE TABLE IF NOT EXISTS business_listings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  business_name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  city TEXT,
  province TEXT,
  category TEXT,
  website TEXT,
  description TEXT,
  facebook_url TEXT,
  whatsapp_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected'))
);

-- Partner Applications
CREATE TABLE IF NOT EXISTS partner_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  province TEXT,
  current_business TEXT,
  motivation TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected'))
);

-- Enquiries / Contact Form
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new','read','replied'))
);

-- RLS: Enable Row Level Security
ALTER TABLE business_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Public INSERT (anyone can submit a form)
CREATE POLICY "Public can insert business listings" ON business_listings FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Public can insert partner applications" ON partner_applications FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Public can insert enquiries" ON enquiries FOR INSERT TO anon WITH CHECK (true);

-- Authenticated users (admins) can read and update
CREATE POLICY "Admins can read business listings" ON business_listings FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can update business listings" ON business_listings FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Admins can read partner applications" ON partner_applications FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can update partner applications" ON partner_applications FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Admins can read enquiries" ON enquiries FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can update enquiries" ON enquiries FOR UPDATE TO authenticated USING (true);
