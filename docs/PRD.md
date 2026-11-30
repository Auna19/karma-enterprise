# Product Requirements Document (PRD)
## Karma Enterprise — Event Planning Website & Admin CMS

---

## 1. Overview & Objectives

**Product Name:** Karma Enterprise Web Platform & Content Management System (CMS)  
**Business:** Karma Enterprise — Event Planning, Decoration, Catering Services and More (Nigeria)  
**Primary Contact Email:** `Karmaabubakar00@gmail.com`  
**Phone / WhatsApp:** `+234 816 847 1875`  
**Social Channels:**
- Instagram: `https://www.instagram.com/karmaa_enterprise?jplx=NDZvajRyNGl5czNv`
- Facebook: `https://www.facebook.com/share/1EywyzXEQH/`

### Goals
1. **Public Digital Presence:** Deliver an editorial, luxury-inspired event planning website showcasing Karma Enterprise's services, real event photography (23 photos) and video highlights (11 videos), CEO profile, and direct enquiry channels.
2. **Lead Capture:** Enable prospective clients to submit structured event enquiries with validation, loading states, and persistent database storage.
3. **Self-Service CMS:** Provide a secure, non-technical Admin Dashboard where the business owner can manage homepage content, services, portfolio projects, CEO profile, genuine testimonials, media uploads, client enquiries, and site settings without editing code.
4. **Cross-Device & Theme Support:** Support both Dark Mode (default) and Light Mode with high-contrast visibility across Desktop, Tablet, Mobile, and Small Phone viewports.

---

## 2. Brand Identity & Design Direction

- **Visual Palette:** Derived directly from the official Karma Enterprise (`KE`) logo:
  - **Dark Mode:** Deep Black (`#0A0A0F`, `#111118`, `#16161E`), Rich Gold (`#C9A84C`, `#E0C068`), Warm White (`#FAFAF8`).
  - **Light Mode:** Warm Ivory (`#FAF8F4`, `#F2EDE4`, `#FFFFFF`), Contrast Gold (`#9E7622`, `#B88B2E`), Deep Charcoal (`#16161E`).
- **Typography:**
  - Display / Headlines: `Cormorant Garamond` (editorial serif)
  - Body / UI: `Inter` (clean sans-serif)
- **Layout Principles:** Generous whitespace, editorial grid compositions, subtle gold borders, refined `border-radius` (`6px`–`12px`, pill category filters), real event photography/videos, smooth scroll, and `prefers-reduced-motion` support.

---

## 3. Public Website Requirements

### 3.1 Navigation (`Navbar`)
- Official Karma Enterprise logo and tagline (`Event Planning, Decoration, Catering Services and More`).
- Links: `Home`, `About`, `Services`, `Portfolio`, `Contact`.
- Dark/Light theme toggle button (`Sun` / `Moon`).
- Prominent `Plan Your Event` CTA button (visible on desktop `900px+`, and inside the mobile drawer below `900px`).
- Transparent over hero, transitioning to blurred theme-aware surface on scroll; accessible mobile drawer menu.

### 3.2 Hero Section (`HeroSection`)
- Full-viewport (`100svh`) hero backed by supplied event photography (or CMS-configured hero video/image) with a directional dark scrim for high text contrast and desktop top spacing (`padding-top: 184px` at `900px+`) so the tagline sits cleanly below the navbar.
- Headline (`Every Moment Deserves to Be Extraordinary`), supporting copy, and `Explore Our Work` + `Plan Your Event` CTAs (full-width stacked on small mobile screens).

### 3.3 About Section (`AboutSection`)
- Editorial two-column layout combining supplied event photography (with interactive hover zoom, gold glow, and stat badge lift) with brand narrative and core pillars (`Creative Vision`, `Meticulous Planning`, `Flawless Execution`).
- Editable headline and description via CMS (`homepage_content`).

### 3.4 Services & Event Packages (`ServicesSection`)
- Showcases Karma Enterprise's 8 offerings with crisp gold `lucide-react` SVG icons:
  1. Wedding Planning
  2. Corporate Events
  3. Birthday Celebrations
  4. Engagement Ceremonies
  5. Event Decoration & Styling
  6. Souvenir & Gift Curation
  7. Private Parties
  8. Venue Coordination
- Managed via CMS (`services` table: publish/unpublish, sort order, edit/delete).
- **Event Packages:** 3-column editorial tier showcase (**Basic**, **Premium · Most Popular**, **Luxury**) with `Select Basic` / `Select Premium` / `Select Luxury` CTAs that pre-select the chosen tier in the Contact enquiry form.

### 3.5 Portfolio & Video Highlights (`PortfolioSection`)
- Category-filterable gallery displaying all **23** supplied event photographs.
- Fullscreen lightbox viewer (`yet-another-react-lightbox`).
- **Event Highlights (Video):** Grid of all **11** supplied event videos (`/assets/videos/event-video-1.mp4`–`11.mp4`) with interactive hover animations (card lift, poster zoom, gold glow, play button pulse) and modal video player (user-initiated playback, no loud autoplay).
- Syncs with published `portfolio` records from Supabase when populated.

### 3.6 Meet the CEO Section (`CEOSection`)
- Heading: **Meet the CEO**.
- Animated dual-frame photo showcase cycling swiftly through all **5** supplied CEO photographs (`ceo-main.jpg`, `ceo-seated.jpg`, `ceo-formal.jpg`, `ceo-casual.jpg`, `ceo-extra.jpg`) with smooth crossfade, hover lift, gold glow, and continuous zoom pulse.
- Displays CEO quote, introduction/biography, and direct WhatsApp/Instagram CTAs.
- Editable and toggleable (`visible`) via Admin CMS (`ceo_profile`).

### 3.7 Why Choose Karma Enterprise (`WhyChooseSection`)
- Highlights core strengths: attention to detail, creative concepts, stress-free planning, trusted network, on-day execution, and personalised care, plus a `Start Planning` CTA banner.

### 3.8 Testimonials (`TestimonialsSection`)
- Strictly renders **only** when genuine, published testimonials exist in the `testimonials` table (never fabricated).

### 3.9 Contact & Event Enquiry (`ContactSection`)
- Direct channels: Clickable **Call Us** (`+234 816 847 1875`), **Email Us** (`mailto:Karmaabubakar00@gmail.com`), **WhatsApp** (`https://wa.me/2348168471875`), **Instagram**, and **Facebook**.
- Validated enquiry form with Dark/Light `color-scheme` support for the native date picker calendar icon, collecting Full Name, Phone Number, Email, Event Type, **Event Package** (`Basic`, `Premium`, `Luxury`), Preferred Date, Location, Estimated Guests, and Message.
- Runs Supabase `enquiries` storage and branded HTML email notification (`/api/send-enquiry-email` via Resend) in parallel (`Promise.allSettled`).

### 3.10 Footer (`Footer`)
- Official logo, tagline, short brand statement, navigation links, single Call Us contact details, social links, copyright text, and a discreet **Admin Login** link (`/admin/login`) in the bottom bar.

---

## 4. Admin Dashboard & CMS Requirements

### 4.1 Authentication & Security
- **Routes:**
  - `/admin/login` — Email/password sign-in (`autoComplete="off"` / `new-password` to prevent browser-saved credential autofill), **Back to Website** link (`← Back to Website`), show/hide password toggle, error feedback, and forgot-password email flow.
  - `/admin/reset-password` — Password update flow after clicking email reset link.
  - `/admin/*` — Protected by `ProtectedRoute` checking active Supabase Auth session.
- **Database Security (RLS):**
  - Row Level Security enabled on all 9 tables in `public`.
  - Public (`anon`) can only `SELECT` published content and `INSERT` into `enquiries`.
  - Authenticated admin (`authenticated`) has full CRUD access across CMS tables and `media` storage bucket.
  - Public sign-ups disabled in Supabase Auth so only authorized admin accounts can authenticate.

### 4.2 Admin Modules
1. **Dashboard Overview (`/admin/dashboard`):** Live counts for total enquiries, new enquiries, published services, and published portfolio projects, plus recent enquiries and quick actions.
2. **Enquiries (`/admin/enquiries`):** Search, status filter (`new`, `contacted`, `in-progress`, `completed`), full detail view, internal notes, delete, and Email/WhatsApp/Phone quick replies.
3. **Services (`/admin/services`):** Create, edit, reorder, publish/unpublish, and delete services.
4. **Portfolio (`/admin/portfolio`):** Create, edit, categorize, feature, publish/unpublish, and delete portfolio projects with cover image uploads.
5. **CEO Profile (`/admin/ceo`):** Update CEO name, biography, quote/message, photo upload, and section visibility.
6. **Homepage (`/admin/homepage`):** Edit hero headline, description, CTA labels, about headline/description, and toggle section visibility.
7. **Testimonials (`/admin/testimonials`):** Add, edit, publish/unpublish, and delete genuine client testimonials.
8. **Media Library (`/admin/media`):** Drag-and-drop image (`JPG`, `PNG`, `WebP`) and video (`MP4`) uploads up to 50 MB to Supabase Storage (`media` bucket), search, copy URLs, and delete files.
9. **Settings (`/admin/settings`):** Manage business name, tagline, address, contact numbers, email, WhatsApp/social URLs, SEO title/description, and footer copyright.
