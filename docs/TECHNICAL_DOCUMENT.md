# Technical Document — Karma Enterprise

---

## 1. Technology Stack
- **Frontend:** React 18, Vite 6, React Router v6, CSS Modules
- **Icons & UI Utilities:** `lucide-react`, `react-hot-toast`, `yet-another-react-lightbox`
- **Backend-as-a-Service:** Supabase (`@supabase/supabase-js`)
  - **PostgreSQL** (9 tables with Row Level Security)
  - **Supabase Auth** (email/password + password recovery)
  - **Supabase Storage** (`media` public bucket)
- **Testing:** Playwright (`@playwright/test`) across 4 device profiles

---

## 2. Project Structure
```text
karma-enterprise/
├── api/
│   └── send-enquiry-email.js    # Vercel Serverless Function (Resend HTML email notifications)
├── docs/                        # PRD, Design Doc, Technical Doc, Test Plan/Cases/Reports, Bugsheet
├── public/
│   └── assets/
│       ├── logo.jpeg            # Official Karma Enterprise logo
│       ├── ceo/                 # 5 CEO portraits (ceo-main, seated, formal, casual, extra)
│       ├── images/              # 23 supplied event photographs
│       └── videos/              # 11 supplied event videos (event-video-1..11.mp4)
├── src/
│   ├── components/
│   │   ├── ProtectedRoute.jsx   # Auth guard for /admin/*
│   │   └── public/              # Navbar, Hero, About, Services, Portfolio, CEO, WhyChoose, Testimonials, Contact, Footer
│   ├── contexts/
│   │   ├── AuthContext.jsx      # Supabase Auth session state
│   │   ├── SiteContentContext.jsx # Fetches CMS data from Supabase with static fallback
│   │   └── ThemeContext.jsx     # Dark/Light theme state (localStorage + data-theme)
│   ├── layouts/
│   │   ├── PublicLayout.jsx
│   │   └── AdminLayout.jsx      # Responsive sidebar + topbar
│   ├── lib/
│   │   ├── supabase.js          # Supabase client initialization
│   │   ├── constants.js         # Asset paths, contact constants, default services, event packages
│   │   └── api.js               # Auth, CRUD, Storage, parallel enquiry submission, and dashboard stats
│   └── pages/
│       ├── public/HomePage.jsx
│       └── admin/               # Login, ResetPassword, Dashboard, Enquiries, Services, Portfolio, CEO, Homepage, Testimonials, Media, Settings
├── supabase/
│   └── schema.sql               # Tables (incl. event_package), RLS policies, storage bucket, and seed data
├── tests/
│   └── e2e.spec.js              # Playwright E2E + responsive test suite
├── playwright.config.js
├── vercel.json                  # SPA rewrite (/((?!api/).*) -> /index.html)
├── vite.config.js
└── package.json
```

---

## 3. Application Architecture & Data Flow
1. **CMS Hydration (`SiteContentContext`):** On mount, if `VITE_SUPABASE_URL` is configured, the app runs `Promise.allSettled` across `homepage_content`, `services`, `portfolio`, `ceo_profile`, `testimonials`, and `site_settings`. If Supabase is unconfigured or a table is empty, components gracefully fall back to the verified static assets and defaults in `src/lib/constants.js`.
2. **Routing (`App.jsx`):**
   - `/` → `PublicLayout` → `HomePage`
   - `/admin/login` → `AdminLogin`
   - `/admin/reset-password` → `AdminResetPassword`
   - `/admin/*` → `ProtectedRoute` → `AdminLayout` → CMS sub-pages
3. **Code Splitting (`vite.config.js`):** Manual Rollup chunks separate `vendor` (`react`, `react-dom`, `react-router-dom`), `supabase`, and `motion` for faster initial load.

---

## 4. Database Schema & Security (`supabase/schema.sql`)
All 9 tables in `public` have **Row Level Security (RLS)** enabled:
- `enquiries`: `anon` and `authenticated` can `INSERT`; only `authenticated` can `SELECT`, `UPDATE`, `DELETE`.
- `services`, `portfolio`, `testimonials`: `anon` can `SELECT` only rows where `published = true`; `authenticated` has full CRUD.
- `portfolio_media`: `anon` can `SELECT` only when parent `portfolio.published = true`; `authenticated` has full CRUD.
- `homepage_content`, `ceo_profile`, `site_settings`: `anon` can `SELECT`; `authenticated` has full CRUD.
- `media_library`: `authenticated` only.
- **Storage (`media` bucket):** Public read (`SELECT`), authenticated `INSERT`, `UPDATE`, and `DELETE`.

### Security Controls
- Public sign-ups must be disabled in Supabase Auth so only administrator accounts created in the dashboard can authenticate.
- `autoComplete="off"` / `autoComplete="new-password"` on `AdminLogin` prevents saved browser credentials from pre-filling.
- No `service_role` keys or admin passwords are stored in frontend source code.

---

## 5. Environment Variables
Frontend variables configured in `.env` (excluded from Git via `.gitignore`) and Vercel:
```env
VITE_SUPABASE_URL=https://lwariryvqallkmgrmovr.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_bnpsywLaIxJqKWbvCNzEzQ_uitOzl9J
```
Server-side variables configured in **Vercel → Settings → Environment** (never prefixed with `VITE_`):
```env
RESEND_API_KEY=re_...
ADMIN_NOTIFICATION_EMAIL=karmaabubakar00@gmail.com
RESEND_FROM_EMAIL=Karma Enterprise <onboarding@resend.dev>
```

---

## 6. Testing & Build Verification
- **Production Build:** `npm run build` (`vite build`)
- **Automated E2E Suite:** `npx playwright test` executes 13 test cases across 5 device viewports (`Desktop 1440×900`, `Laptop 1280×720`, `Tablet 768×1024`, `Mobile Pixel 5`, `Small Phone 360×740` = `65` total test executions) and outputs reports to `docs/playwright-report/` and `docs/test-results.json`.
- **Enquiry Delivery Flow:** `submitEnquiry` in `src/lib/api.js` runs Supabase `enquiries` insert and `POST /api/send-enquiry-email` in parallel (`Promise.allSettled`), succeeding whenever either Supabase storage or Resend email delivery succeeds.
