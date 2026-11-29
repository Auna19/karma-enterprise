# Test Execution Report — Karma Enterprise

## Cycle 1 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 16:42 (WAT)
- **Target URL:** `http://localhost:3000`
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 18
- **Passed:** 18
- **Failed:** 0
- **Duration:** 41.1s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

---

### Results Summary

| Test ID | Test Name | Desktop Chromium | Mobile Chromium |
|---|---|---|---|
| TC-PUB-01 | Homepage loads with brand identity and hero CTAs | PASS (4.7s) | PASS (5.1s) |
| TC-PUB-04 | All eager/visible images load without broken links | PASS (8.1s) | PASS (7.7s) |
| TC-PUB-05 & TC-PUB-06 | Portfolio category filter and lightbox work | PASS (3.8s) | PASS (4.0s) |
| TC-PUB-07 | Portfolio video highlight modal opens | PASS (3.6s) | PASS (4.1s) |
| TC-PUB-08 | CEO section renders founder photos and CTAs | PASS (3.7s) | PASS (2.8s) |
| TC-PUB-09 | Official contact email (`Karmaabubakar00@gmail.com`), phone, WhatsApp, and social links are accurate | PASS (3.9s) | PASS (3.1s) |
| TC-PUB-10 & TC-PUB-11 | Enquiry form validates required fields and invalid email | PASS (3.6s) | PASS (3.6s) |
| TC-ADM-01 | Unauthenticated access to `/admin/dashboard` redirects to `/admin/login` | PASS (2.1s) | PASS (2.4s) |
| TC-ADM-02 & TC-ADM-04 | Login validates empty inputs, toggles password, and switches to Forgot Password | PASS (2.0s) | PASS (2.2s) |

---

### Notes
- During initial Cycle 1 execution, `TC-PUB-05` hit a Playwright strict-mode locator ambiguity (`getByRole('button', { name: 'Arabic Theme' })` matched both the filter button and portfolio cards). Updated selector to `{ name: 'Arabic Theme', exact: true }` and `{ name: 'All', exact: true }`, after which all 18 tests passed.
- Authenticated CMS tests (`TC-ADM-05`, `TC-ADM-06`, `TC-CMS-01`–`TC-CMS-05`) and live Supabase enquiry submission (`TC-PUB-12`) require `supabase/schema.sql` to be executed and an admin user created in Supabase Auth.

---

## Cycle 2 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 16:51 (WAT)
- **Target URL:** `http://localhost:3000`
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 18
- **Passed:** 18
- **Failed:** 0
- **Duration:** 47.9s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Results Summary

| Test ID | Test Name | Desktop Chromium | Mobile Chromium |
|---|---|---|---|
| TC-PUB-01 | Homepage loads with brand identity and hero CTAs | PASS (7.2s) | PASS (5.0s) |
| TC-PUB-04 | All eager/visible images load without broken links | PASS (10.5s) | PASS (7.5s) |
| TC-PUB-05 & TC-PUB-06 | Portfolio category filter and lightbox work | PASS (5.1s) | PASS (4.3s) |
| TC-PUB-07 | Portfolio video highlight modal opens | PASS (4.0s) | PASS (4.9s) |
| TC-PUB-08 | CEO section renders founder photos and CTAs | PASS (4.0s) | PASS (3.7s) |
| TC-PUB-09 | Official contact email (`Karmaabubakar00@gmail.com`), phone, WhatsApp, and social links are accurate | PASS (4.3s) | PASS (3.2s) |
| TC-PUB-10 & TC-PUB-11 | Enquiry form validates required fields and invalid email | PASS (4.4s) | PASS (3.5s) |
| TC-ADM-01 | Unauthenticated access to `/admin/dashboard` redirects to `/admin/login` | PASS (3.1s) | PASS (3.4s) |
| TC-ADM-02 & TC-ADM-04 | Login validates empty inputs, toggles password, and switches to Forgot Password | PASS (2.2s) | PASS (2.7s) |

---

## Cycle 3 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:00 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 15.65s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 20
- **Passed:** 20
- **Failed:** 0
- **Duration:** 1.1m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Results Summary

| Test ID | Test Name | Desktop Chromium | Mobile Chromium |
|---|---|---|---|
| TC-PUB-01 | Homepage loads with brand identity, hero CTAs, and no quick-contact chips in hero | PASS (9.7s) | PASS (6.1s) |
| TC-PUB-02 | Light mode and dark mode toggle updates theme and preserves visibility | PASS (9.1s) | PASS (5.3s) |
| TC-PUB-04 | All eager/visible images load without broken links | PASS (8.3s) | PASS (11.4s) |
| TC-PUB-05 & TC-PUB-06 | Portfolio includes all 23 event images, filters, and lightbox works | PASS (4.9s) | PASS (8.2s) |
| TC-PUB-07 | Portfolio video highlight modal opens | PASS (3.8s) | PASS (5.0s) |
| TC-PUB-08 | CEO section displays "Meet the CEO" and cycles all 5 CEO photos | PASS (4.0s) | PASS (4.3s) |
| TC-PUB-09 | Official contact email (`Karmaabubakar00@gmail.com`), single Call Us number, WhatsApp, and social links are accurate | PASS (3.5s) | PASS (4.3s) |
| TC-PUB-10 & TC-PUB-11 | Enquiry form validates required fields and invalid email | PASS (3.7s) | PASS (4.5s) |
| TC-ADM-01 | Unauthenticated access to `/admin/dashboard` redirects to `/admin/login` | PASS (2.6s) | PASS (2.6s) |
| TC-ADM-02 & TC-ADM-04 | Login validates empty inputs, toggles password, and switches to Forgot Password | PASS (2.2s) | PASS (2.7s) |

---

## Cycle 4 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:06 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 13.42s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 20
- **Passed:** 20
- **Failed:** 0
- **Duration:** 57.5s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified `color-scheme: dark` in Dark Mode and `color-scheme: light` in Light Mode on `input[type="date"]` so the native calendar picker icon is clearly visible in both themes.

---

## Cycle 5 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:10 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 9.70s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 20
- **Passed:** 20
- **Failed:** 0
- **Duration:** 54.0s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified all 23 event images and all 11 event videos (`34` total media cards) in `#portfolio` across Desktop and Mobile Chromium, along with video highlight modal playback.

---

## Cycle 6 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:13 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 11.78s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 20
- **Passed:** 20
- **Failed:** 0
- **Duration:** 37.1s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified the `Scroll` text and chevron icon are removed from `#home` hero in `TC-PUB-01`.

---

## Cycle 7 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:15 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 12.55s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 20
- **Passed:** 20
- **Failed:** 0
- **Duration:** 50.2s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified production build and all 20 E2E tests after adding `border-radius` styling to buttons, form inputs, filter pills, contact cards, and modal/login containers.

---

## Cycle 8 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:18 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 10.20s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 20
- **Passed:** 20
- **Failed:** 0
- **Duration:** 45.0s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`
  - Hero Visual Check: `docs/hero-preview.png`

### Notes
- Verified hero headline (`rgb(255, 255, 255)`) and supporting copy (`rgb(245, 242, 235)`) contrast and visual legibility over the directional dark gradient scrim.

---

## Cycle 9 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:34 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 5.63s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 22
- **Passed:** 22
- **Failed:** 0
- **Duration:** 48.0s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Added `TC-ADM-00` verifying the discreet `Admin Login` link in the footer bottom bar navigates to `/admin/login` on both Desktop and Mobile Chromium.

---

## Cycle 10 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:39 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 12.30s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Mobile Chromium (`Pixel 5`)
- **Total Tests:** 22
- **Passed:** 22
- **Failed:** 0
- **Duration:** 45.8s
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Confirmed zero hardcoded credentials exist in `src/`; updated `AdminLogin.jsx` with `autoComplete="off"` and `autoComplete="new-password"` to prevent browser-saved `localhost:3000` autofill.

---

## Cycle 11 — Multi-Device Responsive E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:45 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 4.97s)
- **Browsers / Viewports:**
  - Desktop Chromium (`1440×900`)
  - Tablet Chromium (`768×1024`)
  - Mobile Chromium (`Pixel 5`)
  - Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 1.6m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) and full layout/interaction compatibility across all 4 device viewports.

---

## Cycle 12 — Responsive & Button Truncation E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:55 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 5.89s)
- **Browsers / Viewports:**
  - Desktop Chromium (`1440×900`)
  - Tablet Chromium (`768×1024`)
  - Mobile Chromium (`Pixel 5`)
  - Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 1.3m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Fixed CSS specificity in `Navbar.module.css` (`@media (max-width: 899px) { .cta { display: none !important; } }`) so `.btn-primary` no longer overrides `.cta` on mobile/tablet, preventing the navbar `PLAN YOUR EVENT` button from truncating and pushing the menu toggle off-screen.
- Stacked Hero CTA buttons (`Explore Our Work`, `Plan Your Event`) full-width below `480px` and scaled hero headline min size (`clamp(2.5rem, 8.5vw, 6.5rem)`).
- Verified via Playwright bounding-box & `scrollWidth <= clientWidth` checks on Hero and mobile drawer `Plan Your Event` buttons across all 4 viewports.

---

## Cycle 13 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 17:58 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 5.32s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 1.4m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Added and verified the `Back to Website` navigation link on `/admin/login` returning to `/` across all 4 device viewports.

---

## Cycle 14 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 22:24 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 17.86s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 2.1m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified production build and all 44 E2E tests after adding responsive hover zoom, brightness, gold glow, and badge lift animations to the About Us images.

---

## Cycle 15 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 22:30 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 14.86s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 1.7m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified production build and all 44 E2E tests after removing `Enquire Now →` links from the 8 service cards in `ServicesSection.jsx`.

---

## Cycle 16 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 22:37 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 20.14s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 2.0m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified `+234 806 878 1629` is completely removed from both `#contact` and the footer `Contact Us` section across all 4 viewports.

---

## Cycle 17 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 22:41 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 34.05s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 1.7m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified production build and all 44 E2E tests after adding hover animations to Event Highlights video cards (`PortfolioSection`).

---

## Cycle 18 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 23:03 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 18.22s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 1.7m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified production build and all 44 E2E tests after enhancing hover lift, gold glow, brightness boost, accent frame shift, and zoom pulse on `CEOSection` images.

---

## Cycle 19 — Automated E2E Suite (Playwright)

- **Date / Time:** 2026-11-27 23:19 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 28.64s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 44
- **Passed:** 44
- **Failed:** 0
- **Duration:** 1.9m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Updated tagline to `Event Planning, Decoration, Catering Services and More` across `index.html`, `Navbar`, `HeroSection`, `Footer`, `SiteContentContext`, `AdminSettings`, and `supabase/schema.sql`.
- Verified via Playwright (`ebRect.top >= navRect.bottom - 2`) and `1280×720` laptop visual inspection that the hero eyebrow and headline sit cleanly below the fixed navbar without clipping.

---

## Cycle 20 — 5-Viewport Playwright E2E Suite

- **Date / Time:** 2026-11-27 23:27 (WAT)
- **Target URL:** `http://localhost:3000`
- **Browsers / Viewports:**
  - Desktop Chromium (`1440×900`)
  - Laptop Chromium (`1280×720`)
  - Tablet Chromium (`768×1024`)
  - Mobile Chromium (`Pixel 5`)
  - Small Phone (`360×740`)
- **Total Tests:** 55
- **Passed:** 55
- **Failed:** 0
- **Duration:** 2.1m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified `Event Planning, Decoration, Catering Services and More` is visible in both the Navbar and Hero eyebrow below the fixed header (`ebRect.top >= navRect.bottom - 2` and `navTaglineVisible === true`) across all 5 viewports including `Laptop Chromium (1280×720)`.

---

## Cycle 21 — 5-Viewport Playwright E2E Suite

- **Date / Time:** 2026-11-27 23:38 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 16.60s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Laptop Chromium (`1280×720`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 55
- **Passed:** 55
- **Failed:** 0
- **Duration:** 2.7m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified desktop hero top spacing (`padding-top: 152px` at `900px+` and `margin-top: 12px` on `.eyebrow`) across all 5 viewports.

---

## Cycle 22 — 5-Viewport Playwright E2E Suite

- **Date / Time:** 2026-11-27 23:45 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 19.15s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Laptop Chromium (`1280×720`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 55
- **Passed:** 55
- **Failed:** 0
- **Duration:** 2.0m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified deeper desktop hero top spacing (`padding-top: 184px` at `900px+` and `margin-top: 20px` on `.eyebrow`) across all 5 viewports.

---

## Cycle 23 — 5-Viewport Playwright E2E Suite

- **Date / Time:** 2026-11-29 19:14 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 43.68s)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Laptop Chromium (`1280×720`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 60
- **Passed:** 60
- **Failed:** 0
- **Duration:** 2.4m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Added `TC-PUB-03` verifying the **Event Packages** (`Basic`, `Premium`, `Luxury`) showcase in `#services`, pre-selection into `#contact`'s `Event Package` dropdown, and all 60 E2E tests passing across 5 viewports.

---

## Cycle 25 — 5-Viewport Playwright E2E Suite (with Enquiry Email Flow)

- **Date / Time:** 2026-11-29 20:17 (WAT)
- **Target URL:** `http://localhost:3000`
- **Build Check:** `vite build` passed (1676 modules transformed, 21.49s)
- **API Handler Check:** `api/send-enquiry-email.js` verified in Node (`405`, `400`, `200 { sent: true }`)
- **Browsers / Viewports:** Desktop Chromium (`1440×900`), Laptop Chromium (`1280×720`), Tablet Chromium (`768×1024`), Mobile Chromium (`Pixel 5`), Small Phone (`360×740`)
- **Total Tests:** 65
- **Passed:** 65
- **Failed:** 0
- **Duration:** 4.8m
- **Artifacts:**
  - HTML Report: `docs/playwright-report/index.html`
  - Raw JSON Results: `docs/test-results.json`

### Notes
- Verified `TC-PUB-12` (valid enquiry submission with `Basic`/`Premium`/`Luxury` package, payload verification to `/api/send-enquiry-email`, and `Enquiry Received!` confirmation state) across all 5 viewports.
- Updated `submitEnquiry` to run Supabase insert and `/api/send-enquiry-email` in parallel via `Promise.allSettled`.
