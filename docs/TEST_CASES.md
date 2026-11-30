# Test Cases — Karma Enterprise

## Module 1: Public Website — Navigation & Hero

| ID | Title | Preconditions | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-PUB-01 | Homepage loads with brand identity, hero CTAs, and tagline below fixed navbar | Server running at `/` | 1. Navigate to `/` | Page title includes `Karma Enterprise`; tagline visible below navbar (`ebRect.top >= navRect.bottom - 2`); hero `Plan Your Event` button fits viewport without truncation; no horizontal overflow. | Critical |
| TC-PUB-02 | Light mode and dark mode toggle works with visible icons & date picker | Viewport `1440×900` / Mobile | 1. Verify `data-theme="dark"` & `color-scheme: dark` on date input<br>2. Click theme toggle button | Switches to `data-theme="light"` with `color-scheme: light` and high-contrast background; service SVG icons remain visible in both modes. | High |
| TC-PUB-03 | Event Packages (`Basic`, `Premium`, `Luxury`) display and pre-select in Contact form | At `#services` | 1. Verify `Basic`, `Premium`, `Luxury` cards<br>2. Click `Select Premium` | Scrolls to `#contact` and pre-selects `Premium` in `select[name="eventPackage"]`. | High |

---

## Module 2: Public Website — Media, Portfolio & CEO

| ID | Title | Preconditions | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-PUB-04 | All visible images load without broken links | Page loaded at `/` | 1. Scroll through page to trigger lazy images<br>2. Inspect all `<img>` elements | Every `<img>` has `complete === true` and `naturalWidth > 0`. | Critical |
| TC-PUB-05 | Portfolio category filtering works | At `#portfolio` | 1. Click `Arabic Theme` filter<br>2. Click `All` filter | Filtered grid shows only Arabic Theme items; `All` restores all items. | High |
| TC-PUB-06 | Portfolio image lightbox opens and closes | At `#portfolio` | 1. Click first portfolio image<br>2. Press `Escape` or click close | Lightbox modal opens displaying image; closes cleanly. | High |
| TC-PUB-07 | Portfolio video highlights modal plays | At `#portfolio` | 1. Click a video highlight card<br>2. Verify `<video>` element<br>3. Close modal | Video modal opens with `<video controls>` pointing to `/assets/videos/*.mp4`; closes cleanly. | Medium |
| TC-PUB-08 | CEO section displays supplied founder photos | At `#ceo` | 1. Scroll to `#ceo` | Founder section visible with both CEO images loaded and WhatsApp/Instagram CTAs present. | High |

---

## Module 3: Public Website — Contact & Enquiry Form

| ID | Title | Preconditions | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-PUB-09 | Contact links reflect official business details | At `#contact` & Footer | 1. Inspect email, phone, WhatsApp, Instagram, Facebook links | Email link is `mailto:Karmaabubakar00@gmail.com`; phone is `tel:+2348168471875`; WhatsApp is `https://wa.me/2348168471875`; social links open in new tab (`target="_blank"`). | Critical |
| TC-PUB-10 | Enquiry form validates required fields | At `#contact` | 1. Submit empty form | Validation errors appear for Full Name, Phone Number, Email, Event Type, and Message; form is not submitted. | Critical |
| TC-PUB-11 | Enquiry form validates invalid email format | At `#contact` | 1. Enter `invalid-email` in Email<br>2. Submit form | Error `Enter a valid email` is displayed. | High |
| TC-PUB-12 | Valid enquiry submits to `/api/send-enquiry-email` & Supabase | At `#contact` | 1. Fill all required fields + select `Luxury` package<br>2. Click `Submit Event Enquiry` | Sends JSON payload (`eventPackage: 'Luxury'`), displays `Enquiry Received!` confirmation, and triggers HTML email notification. | Critical |

---

## Module 4: Admin Authentication & Security

| ID | Title | Preconditions | Steps | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-ADM-00 | Footer Admin Login link navigates to `/admin/login` | At `/` | 1. Scroll to footer<br>2. Click `Admin Login` | Navigates to `/admin/login`. | High |
| TC-ADM-01 | Unauthenticated user cannot access `/admin/dashboard` | Not signed in | 1. Navigate directly to `/admin/dashboard` | User is redirected to `/admin/login`. | Critical |
| TC-ADM-02 | Admin login validates empty fields | At `/admin/login` | 1. Click `Sign In` with empty inputs | `Email is required` and `Password is required` errors are shown. | High |
| TC-ADM-03 | Invalid credentials are rejected | At `/admin/login` | 1. Enter wrong email/password<br>2. Click `Sign In` | Error `Invalid email or password. Please try again.` is displayed; user remains on `/admin/login`. | Critical |
| TC-ADM-04 | Password visibility toggle & forgot password UI work | At `/admin/login` | 1. Type password and click eye icon<br>2. Click `Forgot password?` | Input type toggles between `password` and `text`; Forgot password view renders and allows returning to Sign In. | Medium |
| TC-ADM-05 | Authorized admin can sign in and access CMS | Valid admin user in Supabase Auth | 1. Enter valid credentials<br>2. Click `Sign In` | Redirects to `/admin/dashboard`; sidebar navigation and real stats load. | Critical |
| TC-ADM-06 | Admin can sign out | Signed in at `/admin/dashboard` | 1. Click `Sign Out` | Session ends and redirects to `/admin/login`; revisiting `/admin/dashboard` redirects back to login. | Critical |

---

## Module 5: Admin CMS & Media Management (Manual / Authenticated Suite)

| ID | Title | Steps | Expected Result | Priority |
|---|---|---|---|---|
| TC-CMS-01 | Manage enquiries | Open `/admin/enquiries`, filter by status, select enquiry, update status, save note | Status and note persist in Supabase and reflect on reload. | High |
| TC-CMS-02 | CRUD Services | Add, edit, unpublish/publish, and delete a service in `/admin/services` | Published services appear on `/`; unpublished services are hidden from public. | High |
| TC-CMS-03 | CRUD Portfolio | Add project with cover image, toggle publish, delete in `/admin/portfolio` | Published project appears in public `#portfolio`. | High |
| TC-CMS-04 | Update CEO & Homepage & Settings | Edit fields in `/admin/ceo`, `/admin/homepage`, `/admin/settings` and save | Changes reflect on `/` without redeployment. | High |
| TC-CMS-05 | Upload & delete media | Upload JPG/MP4 in `/admin/media`, copy URL, delete file | File uploads to `media` bucket, previews cleanly, and deletes without errors. | High |
