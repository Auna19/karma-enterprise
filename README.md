# Karma Enterprise — Event Planning Website & Admin CMS

A responsive, editorial-grade event planning website and full-featured Content Management System (CMS) built for **Karma Enterprise (Souvenir & Event Planning)** using **React**, **Vite**, **Supabase**, and **Playwright**.

---

## Features

### Public Website (`/`)
- **Editorial Brand Identity:** Deep black and metallic gold palette derived from the official Karma Enterprise (`KE`) logo, paired with `Cormorant Garamond` display typography and `Inter` body text.
- **Dark & Light Mode:** Persistent theme switcher in the navbar with high-contrast tokens and native `color-scheme` support.
- **Hero & Brand Story:** Full-viewport hero with directional contrast scrim, About section, and Services showcase with crisp `lucide-react` icons.
- **Event Portfolio & Video Highlights:** Category-filterable gallery featuring all **23** supplied event photographs with fullscreen lightbox, plus all **11** supplied event videos in a modal player.
- **Meet the CEO:** Animated dual-frame showcase cycling through all **5** CEO portraits with smooth hover zoom.
- **Validated Event Enquiry Form:** Collects client & event details, validates inputs, and stores submissions in Supabase `enquiries`.
- **Direct Contact Channels:** Clickable phone (`+234 816 847 1875`), email (`Karmaabubakar00@gmail.com`), WhatsApp, Instagram, and Facebook links, plus a discreet **Admin Login** link in the footer.

### Secure Admin Dashboard (`/admin/login`, `/admin/dashboard`)
- **Supabase Authentication:** Protected admin routes, password visibility toggle, password reset flow (`/admin/reset-password`), and `autoComplete="off"` hardening.
- **Live CMS Management:**
  - **Dashboard:** Real-time enquiry, service, and portfolio counts from Supabase.
  - **Enquiries:** Search, filter by status (`new`, `contacted`, `in-progress`, `completed`), add internal notes, delete, and quick-reply via Email/WhatsApp/Phone.
  - **Services & Portfolio:** Full CRUD with publish/unpublish toggles and cover image uploads.
  - **CEO Profile & Homepage:** Edit copy, swap photos, and toggle section visibility.
  - **Testimonials:** Publish only genuine client testimonials.
  - **Media Library:** Drag-and-drop JPG/PNG/WebP/MP4 uploads (up to 50 MB) to Supabase Storage.
  - **Settings:** Update business info, contact details, social links, SEO metadata, and footer copyright.

---

## Tech Stack
- **Frontend:** React 18, Vite 6, React Router v6, CSS Modules, `lucide-react`, `react-hot-toast`, `yet-another-react-lightbox`
- **Backend:** Supabase (PostgreSQL, Row Level Security, Auth, Storage)
- **Testing:** Playwright (`@playwright/test`)

---

## Getting Started

### 1. Prerequisites
- Node.js `v20+` (verified on `v24.20.0`)
- A Supabase project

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
2. Paste and run [`supabase/schema.sql`](supabase/schema.sql) to create all 9 tables, Row Level Security (RLS) policies, the `media` storage bucket, and initial seed data.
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
This runs the full E2E & responsiveness suite across **Desktop (`1440×900`)**, **Tablet (`768×1024`)**, **Mobile (`Pixel 5`)**, and **Small Phone (`360×740`)**, and writes reports to:
- `docs/playwright-report/index.html`
- `docs/test-results.json`

---

## Production Build & Vercel Deployment

```powershell
npm run build
```
When deploying to **Vercel**:
1. Set the Root Directory to `karma-enterprise` (if deploying from the parent repository).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Project Settings → Environment Variables**.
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
