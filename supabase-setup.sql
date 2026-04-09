-- Amani Consulting — Full Supabase Schema
-- Run this entire file in your Supabase SQL Editor

-- 1. Consultation Bookings
create table if not exists bookings (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  email text not null,
  phone text not null,
  business_name text,
  business_stage text,
  challenge text,
  referral text,
  status text default 'pending',
  notes text,
  created_at timestamptz default now()
);

-- 2. Contact Messages
create table if not exists messages (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  email text not null,
  subject text,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- 3. Lead Magnet Downloads
create table if not exists leads (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  email text not null,
  source text default 'blueprint',
  created_at timestamptz default now()
);

-- 4. Blog Posts
create table if not exists blog_posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image text,
  category text default 'Business Growth',
  read_time integer default 5,
  is_published boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. Testimonials
create table if not exists testimonials (
  id uuid default gen_random_uuid() primary key,
  client_name text not null,
  business text,
  quote text not null,
  rating integer default 5,
  image_url text,
  is_featured boolean default false,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 6. Case Studies / Results
create table if not exists case_studies (
  id uuid default gen_random_uuid() primary key,
  client_name text not null,
  industry text,
  challenge text,
  solution text,
  result_revenue text,
  result_growth text,
  result_time text,
  quote text,
  is_featured boolean default false,
  created_at timestamptz default now()
);

-- 7. Site Settings
create table if not exists settings (
  id uuid default gen_random_uuid() primary key,
  key text unique not null,
  value text,
  updated_at timestamptz default now()
);

-- 8. Digital Products (NEW)
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  description text,
  long_description text,
  price integer not null,        -- price in TZS (no decimals)
  currency text default 'TZS',
  type text default 'digital',   -- 'digital', 'course', 'book', 'template', 'coaching'
  cover_image text,
  file_url text,                 -- for digital downloads
  external_url text,             -- for redirecting to external payment/platform
  whatsapp_order boolean default true,  -- enable WhatsApp purchase flow
  is_published boolean default false,
  is_featured boolean default false,
  features text[],               -- bullet points of what's included
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 9. Product Orders
create table if not exists product_orders (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references products(id),
  product_title text,
  buyer_name text not null,
  buyer_email text not null,
  buyer_phone text,
  amount integer,
  payment_method text default 'whatsapp',
  status text default 'pending',  -- pending, paid, fulfilled, refunded
  notes text,
  created_at timestamptz default now()
);

-- Default settings
insert into settings (key, value) values
  ('coach_name', 'Dr. Amani Mwangi'),
  ('coach_title', 'Business Growth Coach & Strategist'),
  ('phone', '+255 712 345 678'),
  ('email', 'hello@amaniconsulting.co.tz'),
  ('whatsapp', '255712345678'),
  ('instagram', 'amaniconsulting'),
  ('linkedin', 'amaniconsulting'),
  ('twitter', 'amaniconsulting'),
  ('blueprint_url', '/downloads/business-growth-blueprint.pdf'),
  ('clients_count', '200+'),
  ('years_experience', '12+'),
  ('revenue_generated', 'TZS 2.5B+'),
  ('success_rate', '94%')
on conflict (key) do nothing;

-- RLS (Row Level Security)
alter table bookings enable row level security;
alter table messages enable row level security;
alter table leads enable row level security;
alter table blog_posts enable row level security;
alter table testimonials enable row level security;
alter table case_studies enable row level security;
alter table settings enable row level security;
alter table products enable row level security;
alter table product_orders enable row level security;

-- Public read for published content
create policy "Public read published posts" on blog_posts for select using (is_published = true);
create policy "Public read active testimonials" on testimonials for select using (is_active = true);
create policy "Public read case studies" on case_studies for select using (true);
create policy "Public read settings" on settings for select using (true);
create policy "Public read published products" on products for select using (is_published = true);

-- Public insert for form submissions
create policy "Public insert bookings" on bookings for insert with check (true);
create policy "Public insert messages" on messages for insert with check (true);
create policy "Public insert leads" on leads for insert with check (true);
create policy "Public insert orders" on product_orders for insert with check (true);

-- Service role has full access (admin panel uses service role key)
