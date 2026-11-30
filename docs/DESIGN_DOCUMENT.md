# Design Document — Karma Enterprise

---

## 1. Design Philosophy
Karma Enterprise is a luxury souvenir and event planning brand. The visual system is anchored directly to the official `KE` monogram logo (deep black and metallic gold) and structured around editorial typography, generous negative space, and real event photography rather than generic template cards.

---

## 2. Color System & Dual Theme Architecture
Theme state is managed by `ThemeContext` (`src/contexts/ThemeContext.jsx`) via `data-theme="dark"` (default) and `data-theme="light"` on `<html>`, persisted in `localStorage` (`karma-theme`).

| Token | Dark Mode (`[data-theme="dark"]`) | Light Mode (`[data-theme="light"]`) | Purpose |
|---|---|---|---|
| `--black` | `#0A0A0F` | `#FAF8F4` | Primary page background |
| `--black-soft` | `#111118` | `#F2EDE4` | Alternating section background |
| `--black-card` | `#16161E` | `#FFFFFF` | Card, modal, and form surface |
| `--gold` | `#C9A84C` | `#9E7622` | Primary accent, icons, active states |
| `--gold-light` | `#E0C068` | `#B88B2E` | Hover & highlight accent |
| `--white` | `#FAFAF8` | `#16161E` | Primary heading & foreground text |
| `--gray-200` | `#C8C4BC` | `#4A4843` | Body copy |
| `--gray-400` | `#989690` | `#68655E` | Muted metadata & subtle links |
| `--border-subtle` | `rgba(255,255,255,0.08)` | `rgba(22,22,30,0.12)` | Hairline borders |
| `--border-gold` | `rgba(201,168,76,0.25)` | `rgba(158,118,34,0.35)` | Accent borders |
| `color-scheme` | `dark` | `light` | Native browser controls & date picker icon |

### Hero Contrast Strategy
Because the Hero sits over full-bleed event photography (`event-hero-1.jpeg`), its text always remains light (`#FFFFFF` headline, `#E8C468` italic emphasis, `#F5F2EB` body) regardless of theme, backed by a directional dark scrim:
- **Desktop (`768px+`):** `linear-gradient(90deg, rgba(10,10,15,0.88) 0%, rgba(10,10,15,0.72) 55%, rgba(10,10,15,0.42) 100%)`
- **Mobile (`<768px`):** `linear-gradient(180deg, rgba(10,10,15,0.72) 0%, rgba(10,10,15,0.85) 100%)`

---

## 3. Typography
- **Display Font:** `Cormorant Garamond` (weights `300`, `400`, `500`, `600`, italic `300`–`500`)
  - `h1`: `clamp(3rem, 7vw, 6rem)` (Hero: `clamp(2.5rem, 8.5vw, 6.5rem)`)
  - `h2`: `clamp(2.2rem, 4vw, 3.5rem)`
  - `h3`: `clamp(1.5rem, 2.5vw, 2rem)`
  - `h4`: `clamp(1.2rem, 1.8vw, 1.5rem)`
- **Body / UI Font:** `Inter` (weights `300`, `400`, `500`, `600`), `line-height: 1.6`–`1.75`.

---

## 4. Shape, Spacing & Motion
- **Border Radius:**
  - Action buttons (`.btn-primary`, `.btn-outline`, `.btn-ghost`): `6px`
  - Form inputs, selects, textareas, icon badges: `8px`
  - Contact channel cards: `10px`
  - Form wrapper, CTA banner, Admin login card: `12px`
  - Category filter pills & theme toggle: `999px` / `50%`
- **Section Vertical Padding (`--section-py`):**
  - Desktop (`1024px+`): `120px`
  - Tablet (`640px–1023px`): `84px`
  - Mobile (`<640px`): `64px`
- **Motion & Interactive Hover Responses:**
  - Hero background subtle zoom (`slowZoom`, 20s alternate) and desktop `padding-top: 184px` (`900px+`) so the tagline sits comfortably below the fixed header.
  - **About Us** images respond on hover with smooth scale (`1.06` / `1.05`), brightness boost, gold border/shadow glow, and stat badge lift.
  - **Meet the CEO** dual-frame slideshow crossfading every `2.6s` across 5 CEO portraits, with hover lift, gold glow, accent frame shift, and continuous zoom pulse (`ceoZoomPulse`, `1.0` ↔ `1.09`).
  - **Event Highlights** video cards respond on hover with card lift (`-4px`), poster zoom (`1.07`), play button pulse (`1.14` + gold glow), and title highlight.
  - **Event Packages** 3-column tier showcase (`01 Basic`, `02 Premium · Most Popular`, `03 Luxury`) with gold-highlighted featured tier.
  - **Email Template (`api/send-enquiry-email.js`):** Dark `#0A0A0F` / `#16161E` HTML email card with `#C9A84C` gold accents, structured enquiry table, and direct Email/WhatsApp reply buttons.
  - Respects `@media (prefers-reduced-motion: reduce)` globally.

---

## 5. Responsive Breakpoints
| Breakpoint | Target Devices | Key Layout Behavior |
|---|---|---|
| `< 480px` | Small Phones (`360px`–`430px`) | Hero CTAs stack 100% full-width; compact button padding; single-column form grid |
| `< 640px` | Mobile | 2-column portfolio grid; constrained image stack offsets (`0px`); mobile footer stack |
| `640px – 899px` | Large Mobile / Tablet | 2-column services & why-choose grids; 3-column portfolio grid; hamburger nav drawer |
| `900px+` | Small Laptop / Desktop | Full inline navbar + `Plan Your Event` CTA; 2-column editorial About, CEO, Contact layouts |
| `1024px+` | Desktop | 4-column services & portfolio grids; sticky Admin sidebar |
