# AGENTS.md — HEAL 4D Frontend

## Project Ownership & Client Isolation

- This project belongs to **HEAL 4D** under **C2C**.
- Treat **HEAL 4D** as an independent client.
- Never reuse another client's code, branding, credentials, API assumptions, database configuration, testimonials, domains, or business information.
- Never add admin panels, CRM views, or lead-dashboard functionality to this public website repository.

## Design Source of Truth & Visual Fidelity

- The approved static HTML website (`HEAL-4D-Website-Preview.zip` / local `design-reference/`) is the design source of truth.
- Never silently redesign approved UI, swap colours/gradients, add badges, introduce unapproved animations, or alter section order.
- Preserve all approved copy unless explicitly instructed by the client or project lead.
- Preserve the bundled local Manrope fonts (`src/fonts/manrope-400.woff`, `src/fonts/manrope-700.woff`, `src/fonts/manrope-LICENSE.txt`), local images (`public/images/`, `public/brand/`), and local hero video (`public/videos/session.mp4`). Do not depend on externally hosted fonts, stock URLs, or CDNs.
- Keep `design-reference/` and `HEAL-4D-Website-Preview.zip` excluded from `public/`, the Next.js bundle, and Git commits.

## Technical Architecture Rules

- Use **Next.js App Router** (`src/app/`) and **TypeScript in strict mode** (`"strict": true`).
- Prefer **Server Components** by default.
- Use **Client Components (`"use client"`)** only for genuine browser interactivity (mobile navigation/active path, hero video controls, enquiry modal/form state, scroll reveals). Never convert the root layout or whole pages into Client Components.
- Maintain reusable, typed components (`src/components/layout`, `src/components/sections`, `src/components/forms`, `src/components/ui`) and centralized content data (`src/data/`).
- Preserve responsive layouts across desktop, tablet, and mobile viewports. Avoid hiding layout defects with `overflow-x: hidden`.
- Maintain accessible interactions: semantic landmarks, skip-to-content link, visible `:focus-visible` rings, native `<dialog>` focus trapping/restoration, `aria-invalid`, `aria-describedby`, and `role="status"` live regions.
- Respect `prefers-reduced-motion` in both CSS (`src/styles/animations.css`) and client JS (`HeroVideo`, `ScrollReveal`).

## Forms, Security, Privacy & Backend Boundary

- Validate all public forms using the shared typed module (`src/lib/validation.ts`) covering full name, Indian mobile number, email address, approved area of interest, and honeypot protection.
- Keep inline and modal enquiry forms with independent state and unique HTML IDs (`lead-*` vs. `popup-*`).
- Never invent backend API contracts, endpoints, payload schemas, database connections, webhooks, or fake `/api/signup` routes.
- Never fake successful lead submissions. Keep the isolated submission adapter (`src/lib/enquiry.ts`) in honest demo mode (`"Demo validation passed. No information was sent or saved."`) until a real backend API confirms success.
- Never store personal form data in `localStorage`, `sessionStorage`, cookies, query parameters, or console logs.
- Never activate unapproved UTM tracking, Google Analytics, Meta Pixel, or Tag Manager. Future attribution integration hooks live dormant in `src/lib/attribution.ts`.
- Never expose secrets, never prefix secrets with `NEXT_PUBLIC_`, and never edit `.env.local` without explicit approval.

## Setup & Development Commands

Prerequisites: Node.js LTS (`>= 20.x`, verified on `v24.15.0`) and `npm`.

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Run ESLint
npm run lint

# Run strict TypeScript check
npx tsc --noEmit

# Build for production
npm run build

# Run production server locally
npm run start
```

## Mandatory Verification Before Completion

Before declaring any change complete:

1. Run `npm run lint` — must pass with zero errors.
2. Run `npx tsc --noEmit` — must pass with zero errors.
3. Run `npm run build` — must succeed with zero TypeScript errors. Never suppress TypeScript errors (`typescript.ignoreBuildErrors`, `@ts-ignore`) or disable lint rules unnecessarily to pass a build.
4. Run `git diff --check` — must report no whitespace or conflict markers.
5. Verify the production build via `npm run start` in a real browser:
   - Check all 7 routes: `/`, `/about`, `/programs`, `/courses`, `/organizations`, `/resources`, `/contact`.
   - Test mobile widths **375px**, **390px**, and **414px** (plus `320px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`) and verify `document.documentElement.scrollWidth <= document.documentElement.clientWidth`.
   - Verify header/footer logos, all images, favicon, font loading, hero video playback/pause/resume/fallback, mobile navigation, anchor offsets, FAQs, and both inline + popup enquiry validation/preselection.
   - Confirm zero browser console errors, zero hydration warnings, and zero failed network/404 asset requests.

## Deployment, Git & Handoff Governance

- Keep `vercel.json` at the repository root configured with `{ "framework": "nextjs" }`.
- Never deploy to Vercel without explicit approval.
- Never modify DNS without explicit approval.
- Never merge into `main` without explicit approval.
- Never run `git push`.
- Make local commits only on the approved feature branch when authorized, after reviewing `git status` and the complete diff to confirm no secrets, `.env.local`, `node_modules/`, `.next/`, reference archives, or temporary artifacts are staged.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
