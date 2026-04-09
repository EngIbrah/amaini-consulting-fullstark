# Amani Consulting — Complete Platform

A full-stack business coaching website with client acquisition engine, digital products store, and custom admin dashboard. Built for the Tanzanian market.

---

## 🚀 Quick Setup (5 Steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a free project
2. Go to **SQL Editor** and paste the entire contents of `supabase-setup.sql`
3. Click **Run** — all 9 tables are created in seconds

### 3. Set Environment Variables
```bash
cp .env.local.example .env.local
```
Open `.env.local` and fill in your values:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...
ADMIN_PASSWORD=AmaniAdmin2024!
```
Find your keys in Supabase → Settings → API

### 4. Run Development Server
```bash
npm run dev
```
- Public site: http://localhost:3000
- Admin panel: http://localhost:3000/admin
- Admin password: `AmaniAdmin2024!`

### 5. Deploy to Vercel
```bash
npx vercel --prod
```
Add the same environment variables in Vercel dashboard → Project → Settings → Environment Variables.

---

## 📁 Project Structure

```
amani-consulting/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── about/page.tsx              # About page
│   ├── services/page.tsx           # Services & pricing
│   ├── results/page.tsx            # Case studies
│   ├── blog/
│   │   ├── page.tsx                # Blog listing
│   │   └── [slug]/page.tsx         # Blog post
│   ├── store/
│   │   ├── page.tsx                # Product store
│   │   └── [slug]/page.tsx         # Product detail + purchase
│   ├── contact/page.tsx            # Contact page
│   ├── book/page.tsx               # Booking page
│   ├── admin/
│   │   ├── layout.tsx              # Admin sidebar layout
│   │   ├── page.tsx                # Dashboard overview
│   │   ├── login/page.tsx          # Admin login
│   │   ├── bookings/page.tsx       # Consultation bookings
│   │   ├── leads/page.tsx          # Email leads + CSV export
│   │   ├── messages/page.tsx       # Contact messages
│   │   ├── products/               # Digital products CRUD
│   │   ├── orders/page.tsx         # Product orders
│   │   ├── blog/                   # Blog post editor
│   │   ├── testimonials/page.tsx   # Testimonials CRUD
│   │   ├── results/page.tsx        # Case studies CRUD
│   │   └── settings/page.tsx       # Site settings
│   └── api/                        # API routes
├── components/
│   ├── layout/                     # Navbar, Footer, WhatsApp
│   └── sections/                   # All homepage sections
├── lib/supabase.ts                  # All DB functions + types
├── middleware.ts                    # Admin auth protection
├── supabase-setup.sql              # Full database schema
└── .env.local.example              # Environment template
```

---

## 🛍️ Digital Products Store

The store allows the coach to sell digital products directly through the website.

### Product Types
| Type | Description | Example |
|------|-------------|---------|
| `book` | Downloadable PDF/eBook | Business Growth Blueprint |
| `course` | Online video course | Pricing Mastery Course |
| `template` | Document/spreadsheet pack | Business Plan Template |
| `bundle` | Multiple products grouped | Startup Founder Bundle |
| `coaching` | Packaged coaching sessions | VIP Strategy Day |

### Purchase Flow (WhatsApp-based)
1. Customer clicks **Buy via WhatsApp** on product page
2. Enters their name, email, and phone
3. Order saved to `product_orders` table
4. Redirected to WhatsApp with pre-filled message including their details and product name
5. Coach receives WhatsApp order, sends M-Pesa/bank details
6. Customer pays → coach marks order as **Paid** in admin
7. Coach delivers product (email PDF or sends course link)

### Adding Products in Admin
1. Go to `/admin/products` → **New Product**
2. Fill in title, type, price (in TZS), description, and features
3. Toggle **Published** to make it visible in the store
4. Toggle **Featured** for it to appear in the Featured section

---

## 📧 Lead Magnet System

Visitors enter their name and email to download the Business Growth Blueprint PDF. Their contact is saved to `leads` table automatically.

**To set up:**
1. Create your PDF and place it at `public/downloads/business-growth-blueprint.pdf`
2. OR upload to Google Drive/Dropbox and update the URL in Admin → Settings → Blueprint PDF URL

**To use leads:**
1. Go to `/admin/leads`
2. Click **Export CSV** to download all leads
3. Use the CSV to send WhatsApp or email follow-ups

---

## 🗄️ Database Tables

| Table | Purpose |
|-------|---------|
| `bookings` | Consultation booking requests |
| `messages` | Contact form submissions |
| `leads` | Blueprint download emails |
| `blog_posts` | Blog articles |
| `testimonials` | Client testimonials |
| `case_studies` | Client results / case studies |
| `settings` | All site settings (coach name, phone, etc.) |
| `products` | Digital products for sale |
| `product_orders` | Customer orders from the store |

---

## 🔐 Admin Panel

![Admin Dashboard](public/admin-dashboard.png)

**URL:** `/admin`  
**Default Password:** `AmaniAdmin2024!`  
**Change password:** Update `ADMIN_PASSWORD` in `.env.local`

### Admin Sections
- **Dashboard** — Live stats: pending bookings, unread messages, leads, revenue
- **Bookings** — All consultation requests with WhatsApp reply buttons
- **Messages** — Contact form messages with email/WhatsApp reply
- **Leads** — Blueprint downloads with CSV export
- **Products** — Create, edit, publish/unpublish digital products
- **Orders** — All product orders with status tracking
- **Blog** — Markdown editor with live preview, publish/draft toggle
- **Testimonials** — Add, edit, feature, or hide testimonials
- **Case Studies** — Document client results with before/after stats
- **Settings** — Update coach name, phone, email, social links, stats

---

## 🎨 Design System

| Element | Value |
|---------|-------|
| Primary Color | `#0D1B2A` (Deep Navy) |
| Accent Color | `#C9973A` (Warm Gold) |
| Background | `#F8F5F0` (Warm Cream) |
| Display Font | Cormorant Garamond (headings) |
| Body Font | Plus Jakarta Sans |
| Data Font | DM Mono (stats, labels) |

---

## 🌐 Deployment Checklist

- [ ] Run `supabase-setup.sql` in Supabase SQL editor
- [ ] Set all environment variables in Vercel
- [ ] Add PDF to `public/downloads/business-growth-blueprint.pdf`
- [ ] Replace placeholder images with real coach photos
- [ ] Buy domain `amaniconsulting.co.tz` and point to Vercel
- [ ] Log into `/admin` and fill in real settings
- [ ] Add first testimonials and case studies
- [ ] Write first blog post
- [ ] Add first product to the store
- [ ] Test full purchase flow on mobile

---

## 💰 Revenue Model

| Service | Price |
|---------|-------|
| Website Build (coaching client) | TZS 2–3M |
| Monthly Maintenance Package | TZS 150,000/month |
| Recurring annual value per client | TZS 1.8M |

The digital store adds a commission opportunity — you can charge 10–15% of store revenue as part of the maintenance agreement.

---

## 📞 Support

Built for the Tanzanian market. Questions? Open an issue or reach out via WhatsApp.
