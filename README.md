# Karma Enterprise — Event Planning Website & Admin CMS

A responsive, editorial-grade event planning website and full-featured Content Management System (CMS) built for **Karma Enterprise (Event Planning, Decoration, Catering Services and More)** using **React**, **Vite**, **Supabase**, **Resend**, and **Playwright**.

---

## Features

### Public Website (`/`)
- **Editorial Brand Identity:** Deep black and metallic gold palette derived from the official Karma Enterprise (`KE`) logo, paired with `Cormorant Garamond` display typography and `Inter` body text.
- **Dark & Light Mode:** Persistent theme switcher in the navbar with high-contrast tokens and native `color-scheme` support for form controls and date pickers.
- **Hero & About Story:** Full-viewport (`100svh`) hero with directional contrast scrim, desktop-tuned vertical spacing, and an interactive **About Us** photo stack with hover zoom, gold glow, and badge lift.
- **Services & Event Packages:** 8 service offerings with crisp `lucide-react` gold SVG icons, plus a 3-column **Event Packages** showcase (**Basic**, **Premium · Most Popular**, **Luxury**) that pre-selects the chosen tier in the enquiry form.
- **Event Portfolio & Video Highlights:** Category-filterable gallery featuring all **23** supplied event photographs with fullscreen lightbox, plus all **11** supplied event videos with hover animations and modal playback.
- **Meet the CEO:** Animated dual-frame showcase cycling through all **5** CEO portraits with hover lift, gold glow, and zoom pulse.
- **Validated Event Enquiry Form & Branded HTML Emails:** Collects client & event details (including **Event Package**: `Basic`, `Premium`, `Luxury`), stores enquiries in Supabase `enquiries`, and sends a branded HTML notification email via Vercel Serverless Function (`/api/send-enquiry-email` + Resend) in parallel.
- **Direct Contact Channels:** Clickable phone (`+234 816 847 1875`), email (`Karmaabubakar00@gmail.com`), WhatsApp, Instagram, and Facebook links, plus a discreet **Admin Login** link in the footer.

### Secure Admin Dashboard (`/admin/login`, `/admin/dashboard`)
- **Supabase Authentication:** Protected admin routes, **Back to Website** link on login, `autoComplete="off"` credential hardening, password visibility toggle, and password reset flow (`/admin/reset-password`).
- **Live CMS Management:**
  - **Dashboard:** Real-time enquiry, service, and portfolio counts from Supabase.
  - **Enquiries:** Search, filter by status (`new`, `contacted`, `in-progress`, `completed`), view **Package Tier**, add internal notes, delete, and quick-reply via Email/WhatsApp/Phone.
  - **Services & Portfolio:** Full CRUD with publish/unpublish toggles and cover image uploads.
  - **CEO Profile & Homepage:** Edit copy, swap photos, and toggle section visibility.
  - **Testimonials:** Publish only genuine client testimonials.
  - **Media Library:** Drag-and-drop JPG/PNG/WebP/MP4 uploads (up to 50 MB) to Supabase Storage.
  - **Settings:** Update business info, contact details, social links, SEO metadata, and footer copyright.

---

## Tech Stack
- **Frontend:** React 18, Vite 6, React Router v6, CSS Modules, `lucide-react`, `react-hot-toast`, `yet-another-react-lightbox`
- **Backend / Serverless:** Supabase (PostgreSQL, Row Level Security, Auth, Storage) & Vercel Serverless Functions (`/api/send-enquiry-email`)
- **Email Delivery:** Resend REST API with custom HTML template
- **Testing:** Playwright (`@playwright/test`)

---

## Getting Started

### 1. Prerequisites
- Node.js `v20+` (verified on `v24.20.0`)
- A Supabase project
- A Resend account (for HTML email notifications on Vercel)

### 2. Install Dependencies
```powershell
cd karma-enterprise
npm install
```

### 3. Configure Environment Variables
Create or update `.env` in `karma-enterprise/`:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

### 4. Set Up Supabase Database & Auth
1. Open your **Supabase Dashboard → SQL Editor**.
2. Paste and run [`supabase/schema.sql`](supabase/schema.sql) to create all 9 tables (including `event_package` on `enquiries`), Row Level Security (RLS) policies, the `media` storage bucket, and initial seed data.
3. Go to **Authentication → Users → Add user** to create your administrator login.
4. Go to **Authentication → Sign In / Providers** and disable public sign-ups so only authorized administrators can sign in.

### 5. Run Locally
```powershell
npm run dev
```
- Public Website: `http://localhost:3000/`
- Admin Login: `http://localhost:3000/admin/login`

---

## Running Tests (Playwright)

Ensure the dev server is running at `http://localhost:3000/`, then run:
```powershell
npx playwright test
```
This runs the full **65-test** E2E & responsiveness suite across **Desktop (`1440×900`)**, **Laptop (`1280×720`)**, **Tablet (`768×1024`)**, **Mobile (`Pixel 5`)**, and **Small Phone (`360×740`)**, and writes reports to:
- `docs/playwright-report/index.html`
- `docs/test-results.json`

---

## Production Build & Vercel Deployment

```powershell
npm run build
```
When deploying to **Vercel**:
1. Import `Auna19/karma-enterprise` (Root Directory `./`, Application Preset `Vite`).
2. Add these **Environment Variables** under **Project Settings → Environment**:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase Publishable / `anon` key
   - `RESEND_API_KEY` = Resend API key (from the `karmaabubakar00@gmail.com` Resend account if using `onboarding@resend.dev`)
   - `ADMIN_NOTIFICATION_EMAIL` = `karmaabubakar00@gmail.com`
   - `RESEND_FROM_EMAIL` = `Karma Enterprise <onboarding@resend.dev>`
3. Add your production Vercel URL to **Supabase → Authentication → URL Configuration** (`Site URL` and `Redirect URLs`).

---

## Documentation
- [Product Requirements Document (PRD)](docs/PRD.md)
- [Design Document](docs/DESIGN_DOCUMENT.md)
- [Technical Document](docs/TECHNICAL_DOCUMENT.md)
- [Test Plan](docs/TEST_PLAN.md)
- [Test Cases](docs/TEST_CASES.md)
- [Test Execution Report](docs/TEST_REPORT.md)
- [Bugsheet & Resolved Issues](docs/BUGSHEET.md)
