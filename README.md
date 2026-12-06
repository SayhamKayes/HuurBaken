# Huurbaken — Public Website (Frontend)

> **Bilingual (`NL` / `EN`), responsive, editorial real-estate web application for Huurbaken** — a fictional German direct-acquisition company that buys rented homes and multi-family buildings directly from property owners.

Designed around a timeless **modern-classic European architectural aesthetic** harmonized directly with the **HuurBaken** lighthouse-and-homes logo (**Maritime Navy `#0F2D4E`**, **Beacon Amber `#D87E2A`**, **Beacon Gold `#E8A33D`**, and **Ivory Snow `#F8F9FB`**) with fluid **Framer Motion** animations, strict accessibility standards, and a high-converting 3-step property owner intake flow.

---

## Architecture Overview

```mermaid
flowchart TD
    User["Property Owner<br/>Phone · Tablet · Desktop"]
    Router["AppRouter (React Router v7)<br/>/ · /process · /criteria · /about · /contact · /legal"]
    Lang["LanguageContext (NL / EN)<br/>localStorage + html lang sync"]
    UI["Animated Editorial Sections<br/>Framer Motion + Tailwind CSS v4"]
    Forms["LeadFormSection (3-Step Wizard)<br/>CallbackModal (Native HTML dialog)"]
    API["Django Backend API<br/>/api/overview/ & /api/inquiries/*"]

    User --> Router
    Router --> Lang
    Lang --> UI
    UI --> Forms
    Forms -->|"POST valuation / callback"| API
    UI <-->|"GET dynamic KPIs, cases, FAQs"| API
```

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Core** | React `19` + TypeScript `5.8` (`.tsx`) | Type-safe component architecture |
| **Build Tool** | Vite `6.3` | Ultra-fast HMR, code-splitting (`manualChunks`), dev `/api` proxy |
| **Styling** | Tailwind CSS `4.1` (`@tailwindcss/vite`) | Responsive layout, design tokens, modern CSS utilities |
| **Animations** | Framer Motion `12` | Parallax hero, staggered editorial reveals, animated counters, `layoutId` language pill, directional step transitions (`reducedMotion="user"`) |
| **Routing** | React Router DOM `7.5` | Multi-page SPA navigation with scroll restoration |
| **Icons** | `lucide-react` | Crisp architectural UI icons |
| **Typography** | **Playfair Display** + **DM Sans** | Luxury real-estate editorial serif paired with crisp geometric UI sans-serif |

---

## Brand Identity (Typography & Logo-Matched Colors)

### Typography
- **Display & Headings:** `Playfair Display` (Google Fonts — weights `500`, `600`, `700` + Italic `400`, `500`, `600`) — Classic European real-estate editorial authority.
- **Body, Forms & UI Numbers:** `DM Sans` (Google Fonts — weights `400`, `500`, `600`, `700`) — Clean geometric legibility matching the HuurBaken logo wordmark.

### Color Palette (Extracted from `logo.png`)
| Role | Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | Maritime Navy | `#0F2D4E` | Headings, primary buttons, dark sections, footer |
| **Primary Hover** | Harbour Navy | `#183E68` | Hover states, elevated dark cards |
| **Deep Surface** | Midnight Navy | `#091D34` | Modal backdrops, deep contrast panels |
| **Primary Accent** | Beacon Amber | `#D87E2A` | Eyebrows, italic hero highlights, icons, focus rings |
| **Accent Glow** | Sunlit Beacon Gold | `#E8A33D` | Accent CTAs & highlights on dark navy backgrounds |
| **Soft Highlight** | Warm Beacon Tint | `#FDF3E4` | Soft badges, timeframe pills, disclaimer callouts |
| **Page Canvas** | Ivory Snow | `#F8F9FB` | Primary light background |
| **Secondary Surface** | Harbour Mist | `#EEF2F6` | Alternating editorial sections & comparison tables |
| **Border** | Harbour Stone | `#D8E0EA` | Card borders, dividers, input outlines |
| **Primary Text** | Deep Slate Ink | `#0D1B2A` | Body copy and form values |
| **Secondary Text** | Harbour Slate | `#4F6072` | Captions, hints, metadata |

---

## Key Features

- **Primary Conversion Engine:**
  - **3-Step Direct Valuation Wizard (`LeadFormSection`):** Collects property category, city/postal code, unit count, monthly net rent, tenancy status, and owner contact details; submits live to Django and returns a unique reference code (`HB-2026-XXXX`).
  - **24-Hour Quick Callback Modal (`CallbackModal`):** Built on the native HTML `<dialog>` element (`showModal()`, scroll-contained backdrop, light-dismiss fallback) returning `CB-2026-XXXX`.
- **Full Bilingual Support (`NL` ↔ `EN`):** Instant animated language toggle persisted in `localStorage`, updating every page, form validation message, API payload language, `<html lang>`, and dynamic `<title>`.
- **100% Dynamic Content Sync:** Fetches live KPI metrics, acquired property case studies, owner testimonials, and bilingual FAQs from the Django backend (`/api/overview/`) with graceful offline fallback data.
- **Responsive & Accessible:** Mobile-first grid across phone, tablet, and desktop with animated mobile drawer, 48px+ touch targets, native `<details>` FAQ accordion, semantic comparison table, skip link, and `:user-invalid` deferred validation.
- **German/Dutch Real Estate Trust Signals:** Includes a dedicated bilingual `Impressum` & `DSGVO / AVG` Privacy page (`/legal`) and transparent test-data notices.

---

## Folder Structure

```text
Frontend/
├── public/
│   └── favicon.png
├── src/
│   ├── assets/                  # Official logo.png, favicon.png & architectural imagery
│   ├── components/
│   │   ├── common/              # Logo, LanguageSwitch, Reveal, AnimatedCounter
│   │   ├── layout/              # Sticky Navbar + mobile drawer, Footer
│   │   └── sections/            # Hero, TrustMarquee, WhyHuurbaken, Process, Criteria,
│   │                            # CaseStudies, Testimonials, Faq, LeadForm, CallbackModal
│   ├── Context/                 # LanguageContext (NL & EN state)
│   ├── hooks/                   # useLanguage, useAcquisitions, useDocumentTitle
│   ├── Layouts/                 # MainLayout (shared Navbar, Footer, CallbackModal)
│   ├── pages/                   # Home, Process, Criteria, About, Contact, Legal
│   ├── routers/                 # AppRouter (React Router v7)
│   ├── services/                # Typed Fetch API client & NL/EN translations dictionary
│   ├── App.tsx
│   ├── App.css
│   ├── index.css                # Tailwind v4 theme tokens & accessible CSS rules
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example                 # API base URL configuration template
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json                  # Vercel SPA rewrites + security headers
└── vite.config.ts               # Port 5173 + /api proxy to Django
```

---

## Localhost Setup

### Prerequisites
- **Node.js 20+** and **npm 10+**
- **Huurbaken Backend** running locally at `http://127.0.0.1:8000` *(optional for static preview, required for live form submissions and dynamic CMS sync)*

### 1. Clone & Install Packages
```powershell
git clone https://github.com/<YOUR_USERNAME>/huurbaken-frontend.git
cd huurbaken-frontend
npm install
```

### 2. Configure Environment (Optional for Local)
By default, Vite proxies `/api` directly to `http://127.0.0.1:8000`. If your backend runs on another URL, copy `.env.example` to `.env`:
```powershell
Copy-Item .env.example .env
```
```env
VITE_API_BASE_URL=/api
```

### 3. Start Development Server
```powershell
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### 4. Production Build & Lint Check
```powershell
npm run build
npm run lint
npm run preview
```

---

## Environment Variables

| Variable | Local Default | Production (Vercel) | Description |
| :--- | :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `/api` (Vite proxy) | `https://<your-backend>.onrender.com/api` | Base URL of the Django REST API |

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Open **Vercel → Add New Project** and import the repository (**Framework Preset: Vite**).
3. Add Environment Variable:
   - `VITE_API_BASE_URL` = `https://<your-render-backend>.onrender.com/api`
4. Click **Deploy**.
   - `vercel.json` automatically handles SPA route rewrites (`/(.*) → /index.html`) so refreshing `/process`, `/criteria`, `/about`, `/contact`, or `/legal` never returns 404.
5. Add your live Vercel domain to `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` on the Render Backend.
