# Test Plan — Karma Enterprise Web Platform & Admin CMS

---

## 1. Purpose & Scope
This Test Plan defines the testing strategy, scope, environments, tools, and pass/fail criteria for the **Karma Enterprise** public website and Admin CMS (`karma-enterprise`).

### In Scope
- **Public Website (`/`):**
  - Navigation bar (desktop & mobile drawer, smooth scroll)
  - Hero section (headline, imagery, CTAs, quick contact chips)
  - About section, Services section, Why Choose Us section
  - Event Portfolio (category filtering, image loading, lightbox, video highlights modal)
  - CEO / Founder section (supplied CEO photos, quote, social CTAs)
  - Contact & Enquiry Form (client-side validation, Supabase submission, `Karmaabubakar00@gmail.com`, phone, WhatsApp, Instagram, Facebook links)
  - Footer (logo, links, copyright)
  - Responsive layouts (Desktop `1440×900`, Tablet `768×1024`, Mobile `390×844`)
  - Console & network health (no broken images, no uncaught JS errors)
- **Admin Authentication & CMS (`/admin/*`):**
  - Route protection (`/admin/dashboard` redirects to `/admin/login` when unauthenticated)
  - Login form validation & invalid credential rejection
  - Show/hide password toggle & forgot-password flow
  - Authenticated CMS modules (Dashboard, Enquiries, Services, Portfolio, CEO Profile, Homepage, Testimonials, Media Library, Settings)

### Out of Scope
- Third-party external platforms (Instagram, Facebook, WhatsApp external servers) beyond verifying target URLs and `target="_blank"` attributes.
- Load/stress testing of Supabase infrastructure.

---

## 2. Test Environment & Tooling
- **Framework:** Playwright (`@playwright/test`) with Chromium
- **Application URL:** `http://localhost:3000` (Vite Dev Server)
- **Backend:** Supabase (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
- **Browsers / Viewports:**
  - Desktop Chromium (`1440×900`)
  - Laptop Chromium (`1280×720`)
  - Tablet Chromium (`768×1024`)
  - Mobile Chromium (`Pixel 5`)
  - Small Phone (`360×740`)
- **Reporting:**
  - HTML Report: `docs/playwright-report/`
  - Markdown Cycle Report: `docs/TEST_REPORT.md` (updated after every test cycle)

---

## 3. Entry & Exit Criteria
### Entry Criteria
- Production build (`npm run build`) completes with 0 errors.
- Dev server is running on `http://localhost:3000`.
- Environment variables are configured in `.env`.

### Exit Criteria
- 100% of Critical and High-priority automated tests pass.
- Zero broken images (`naturalWidth === 0`) on the public website.
- Zero uncaught page errors or console errors from application code.
- Test cycle report saved in `docs/TEST_REPORT.md` and `docs/playwright-report/`.
