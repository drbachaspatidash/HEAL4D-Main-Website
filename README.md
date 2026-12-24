# HEAL 4D Website (Next.js Frontend)

Production-ready Next.js App Router frontend for **HEAL 4D** (Health & Wellness Coach Education, under C2C), faithfully migrated from the approved static HTML reference design.

> **Current Phase:** Frontend-only implementation with **demo-only enquiry forms**. No form submissions are sent to a backend or stored in browser storage. Official business contacts, program durations/fees/credentials, legal policies, production domain, and backend API integration are pending client confirmation.

---

## Technology Stack

- **Framework:** Next.js `16.5.3` (App Router)
- **UI Runtime:** React `19.3.1` / React DOM `19.3.1`
- **Language:** TypeScript `5.9.3` (strict mode)
- **Linting:** ESLint `9.39.5` + `eslint-config-next@16.5.3`
- **Styling:** Migrated design-system CSS (`src/styles/variables.css`, `src/styles/animations.css`, `src/app/globals.css`)
- **Typography:** Local Manrope `.woff` fonts loaded via `next/font/local` (no external Google Fonts CDN dependency)
- **Media:** `next/image` for local WebP images/logo + dedicated `HeroVideo` component for local `session.mp4` and `poster.webp`
- **Package Manager:** `npm`

---

## Required Node.js Version

- **Node.js:** LTS `>= 20.x` (developed and verified on **Node.js `v24.15.0`** and **npm `11.12.1`**)

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Quality Checks & Production Build

```bash
# ESLint check
npm run lint

# TypeScript strict check
npx tsc --noEmit

# Production build
npm run build

# Start production server locally
npm run start
```

---

## Available Routes

| Route | Source Reference | Key Section Anchors |
| :--- | :--- | :--- |
| `/` | `index.html` | `#home`, `#programs`, `#about`, `#audience`, `#career`, `#courses`, `#organizations`, `#resources`, `#faqs`, `#enquire` |
| `/about` | `about.html` | `#about`, `#learning-with-purpose`, `#enquire` |
| `/programs` | `programs.html` | `#flagship`, `#national`, `#professional`, `#global`, `#career`, `#faqs`, `#enquire` |
| `/courses` | `courses.html` | `#course-list`, `#essentials`, `#integrative`, `#ayurveda`, `#enquire` |
| `/organizations` | `organizations.html` | `#organizations`, `#partnership-possibilities`, `#enquire` |
| `/resources` | `resources.html` | `#coaching`, `#behaviour`, `#events`, `#faqs`, `#enquire` |
| `/contact` | `contact.html` | `#enquire`, `#faqs` |

---

## Folder Structure

```text
├── AGENTS.md                   # Project engineering & governance rules
├── README.md                   # Project documentation
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript strict configuration
├── next.config.ts              # Next.js configuration
├── eslint.config.mjs           # ESLint flat config
├── vercel.json                 # Vercel framework configuration (nextjs)
├── .env.example                # Placeholder env documentation (none required now)
├── .gitignore                  # Protects build outputs, secrets, & reference archive
├── public/
│   ├── brand/
│   │   ├── logo.webp           # Approved folded 4D logo
│   │   └── favicon.png         # Approved 64x64 favicon
│   ├── images/
│   │   ├── academy.webp        # Workshop photo (About section)
│   │   ├── partner.webp        # Team discussion photo (Organizations section)
│   │   └── poster.webp         # Hero video immediate poster fallback
│   └── videos/
│       └── session.mp4         # Hero local H.264 video
└── src/
    ├── app/                    # App Router layout, global CSS, not-found, & 7 routes
    ├── components/
    │   ├── layout/             # Header, Navigation, MobileNavigation, Footer
    │   ├── sections/           # Hero, PageHero, BenefitsStrip, Programs, About, etc.
    │   ├── forms/              # EnquiryProvider, EnquiryModal, EnquiryForm, EnquiryTrigger
    │   └── ui/                 # Icon, HeroVideo, ScrollReveal, Program/Course/ResourceCard
    ├── data/                   # Centralized approved copy (site, navigation, programs, courses, resources, faqs)
    ├── fonts/                  # Local manrope-400.woff, manrope-700.woff, manrope-LICENSE.txt
    ├── lib/                    # validation.ts, enquiry.ts, attribution.ts (dormant)
    ├── styles/                 # variables.css, animations.css
    └── types/                  # content.ts, enquiry.ts
```

---

## Component Architecture

- **Server Components (default):** Root `layout.tsx`, all 7 route `page.tsx` files, `not-found.tsx`, `Header` shell, `Footer`, `Icon`, `ProgramCard`, `CourseCard`, `ResourceCard`, and all static section shells (`Hero`, `PageHero`, `BenefitsStrip`, `ProgramsSection`, `AboutSection`, `AudienceSection`, `CareerSection`, `CoursesSection`, `OrganizationsSection`, `ResourcesSection`, `FAQSection`, `EnquirySection`).
- **Client Components (minimal interactive boundaries):**
  - `EnquiryProvider` & `EnquiryModal`: global native `<dialog>` enquiry popup with preselected interest, focus trap/restore, Escape/backdrop close, and body scroll lock.
  - `EnquiryTrigger`: modal trigger buttons across header, heroes, program/course cards, FAQs, and resources.
  - `EnquiryForm`: shared form component with independent inline (`lead-*`) and modal (`popup-*`) state, live validation, focus-first-invalid, honeypot, and duplicate-click guard.
  - `Navigation` & `MobileNavigation`: `usePathname()` active link state and accessible mobile menu drawer.
  - `HeroVideo`: poster-first local video with muted autoplay, `IntersectionObserver` off-screen pause (preserving manual user pause), `prefers-reduced-motion` support, and graceful error fallback.
  - `ScrollReveal`: progressive `IntersectionObserver` section/card reveals that never hide content if JS fails or reduced motion is enabled.

---

## Design System & Assets

Core CSS tokens defined in `src/styles/variables.css`:

- `--brand: #0b6b7a`
- `--deep: #123640`
- `--ink: #132d34`
- `--text: #486067`
- `--line: #dce9e9`
- `--soft: #edf7f6`
- `--white: #ffffff`
- `--warm: #e6bb83`
- `--shadow: 0 14px 46px #1236400e`
- Desktop primary container: `max-width: 1240px` (`width: min(1240px, calc(100% - 72px))`)

All images, video, and fonts are self-hosted locally inside `public/` and `src/fonts/`.

---

## Form Validation & Enquiry Integration

Shared typed validation (`src/lib/validation.ts`) enforces:

- **Full name:** required, trimmed, 2–80 chars, Unicode/Indian names supported, rejects numbers-only and invalid symbols.
- **Mobile number:** required, valid 10-digit Indian mobile number starting with `6–9` (optional `+91` prefix, normalizes spaces/hyphens/parentheses).
- **Email address:** required, trimmed, valid structure, max 254 characters.
- **Area of interest:** required, strictly checked against the 10 approved dropdown options.
- **Spam protection:** hidden honeypot field (`website`) + duplicate submission cooldown.

### Current Demo Behaviour

Both the inline enquiry form and the popup enquiry modal call `submitEnquiry()` in `src/lib/enquiry.ts`, which validates locally and displays:

> `Demo validation passed. No information was sent or saved.`

Personal form data is never written to `localStorage`, `sessionStorage`, cookies, query strings, or browser console logs.

### Future Backend API Integration Requirements

Before replacing `src/lib/enquiry.ts` with a live integration, obtain from the backend engineer:

1. Confirmed API endpoint URL and HTTP method (server-side proxy or CORS-approved endpoint).
2. Exact request payload JSON schema and field names (including normalized phone format and honeypot/spam handling).
3. Authentication, CSRF, or rate-limiting header requirements.
4. Expected success (`2xx`) and error (`4xx`/`5xx`) JSON response shapes.
5. Client-approved post-submission confirmation message copy.

### Future UTM / Attribution Integration Requirements

`src/lib/attribution.ts` provides a dormant, typed placeholder architecture. Tracking is **not active**. Before activation, obtain:

1. Client-approved URL parameter allowlist (e.g., `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, approved click IDs).
2. Approved session storage key and privacy/consent policy.
3. Backend payload field mapping for attribution values and post-2xx clearing rules.

---

## Environment Variables

No environment variables are required for local development or production build in the current frontend-only phase. See `.env.example` for future placeholder names. Never commit `.env.local` or expose secrets via `NEXT_PUBLIC_`.

---

## Deployment Preparation

- `vercel.json` is configured with `{ "framework": "nextjs" }`.
- Preview metadata currently sets `robots: { index: false, follow: false }`.
- **Remaining prerequisites before production launch:**
  1. Confirm production domain (`metadataBase`, canonical URLs, `robots.ts`, `sitemap.ts`, and indexing approval).
  2. Connect confirmed backend enquiry API in `src/lib/enquiry.ts`.
  3. Confirm official HEAL 4D contact details, program durations/fees/accreditations, and legal/privacy policies.
  4. Obtain explicit deployment and DNS approval.

---

## Known Limitations

- Enquiry forms operate strictly in local demo validation mode.
- Program durations, fees, schedules, accreditations, and official contact details remain placeholder preview copy pending client confirmation.
- No analytics, tracking pixels, or cookies are installed.
