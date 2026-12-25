# DevZiaul — Portfolio

The one-page portfolio of **MD Ziaul Ansari (DevZiaul)**, Frontend Developer from Nepal.
Built around a custom **“Luminous Glass”** design system: warm pastel canvas, drifting light orbs, frosted glass cards, deep-ink panels, a signature violet identity and an italic Instrument Serif accent.

The site is a modern full-stack Next.js application with a working server-side contact form, light/dark themes, animated project filtering and a fully responsive layout from 360 px to 1920 px.

> **Deployment note:** `https://devziaul.vercel.app` is used as the default site URL for canonical/Open Graph/JSON-LD metadata until the site is deployed to its final domain. Set `NEXT_PUBLIC_SITE_URL` in the hosting environment to change it in one place.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16.5](https://nextjs.org) (App Router, Turbopack, `cacheComponents`) |
| UI runtime | React 19.3, TypeScript 5 |
| Styling | Tailwind CSS v4 (`@tailwindcss/turbopack`) + hand-written CSS design tokens/modules |
| Motion | Framer Motion 15 |
| Icons | Lucide React + local brand/tech glyph sets |
| Forms | React Hook Form + `@hookform/resolvers` + Zod 4 (shared client/server schema) |
| Email | [Resend](https://resend.com) (primary) → [Formspree](https://formspree.io) (fallback) |
| Theming | `next-themes` (class strategy, light default, persisted) |
| Images | `sharp`-optimized WebP assets |
| Linting | ESLint 10 + `eslint-config-next` |

Tailwind is used for utility composition inside components; the visual system lives in `src/styles/` as token-driven CSS so both themes, glass surfaces and motion stay consistent.

---

## Highlights

- **Luminous Glass design system** — light theme by default, complete dark theme via tokens; always-dark ink panels for contrast.
- **One-page narrative** — Hero → At a glance → About → Skills → Work → Services → Contact, with scroll-spy navigation, smooth anchor offsets and back-to-top.
- **Hero showcase** — browser-framed screenshot of the live Nepal Unique Collection store with an overlapping phone mock-up.
- **At a glance** — six verifiable, content-backed facts (03 featured projects, 12 core tools, 100% responsive-first, 02 stack sides, React focus, Based in Nepal).
- **Skills** — 12 tools grouped into Frontend and Backend & APIs with custom tech glyphs.
- **Work** — three real projects with an animated filter (All / E-commerce / Applications), live counts, `aria-pressed` state and a screen-reader status message. Only real URLs are linked.
- **Services** — “What I can build for you”, anchored at `#services`.
- **Contact** — real server-side delivery with validation on both ends, inline errors, loading/success/error states, honeypot, rate limiting and graceful fallbacks.
- **Accessibility** — semantic landmarks, skip link, labelled controls, visible focus rings, focus-managed mobile menu with Escape/outside-click/focus trap, reduced-motion support and no-JS visibility for all content.
- **SEO** — full metadata, Open Graph/Twitter cards with a generated 1200×630 `og.png`, Person JSON-LD, `robots.txt`, `sitemap.xml`, SVG favicon and Apple touch icon.
- **Performance** — no heavy UI library, pre-optimized WebP images with explicit dimensions, system-level font fallbacks, strict security headers.

---

## Getting started

Requirements: **Node.js ≥ 20.9** and npm.

```bash
npm install
cp .env.example .env.local   # then fill in what you need (see below)
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run typecheck        # tsc --noEmit
npm run lint             # eslint
npm run build            # production build
npm start                # serve the production build
npm run optimize:images  # rebuild WebP assets from assets/source
```

If you run the dev server on a custom port, use `npx next dev -p 3100` (not `npm run dev -- --port 3100`, which npm passes through incorrectly).

---

## Environment variables

Copy `.env.example` to `.env.local`. Only `NEXT_PUBLIC_SITE_URL` reaches the browser; every email/contact secret is server-only.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public production URL used for canonical links, Open Graph, JSON-LD, `robots.txt` and `sitemap.xml`. Defaults to `https://devziaul.vercel.app`. |
| `RESEND_API_KEY` | Option A | Resend API key. Works together with `CONTACT_TO_EMAIL`. |
| `CONTACT_TO_EMAIL` | Option A | Where the contact form should deliver messages. |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender for Resend. Defaults to `DevZiaul Portfolio <onboarding@resend.dev>`. |
| `FORMSPREE_FORM_ID` | Option B | Formspree form ID (the `<id>` in `https://formspree.io/f/<id>`). |

`.env.local` is git-ignored; `.env.example` is committed.

---

## Contact form

**Flow:** `ContactForm.tsx` (client) → `POST /api/contact` → provider → JSON `{ ok, message }` or `{ ok: false, error, fieldErrors? }`.

The same Zod schema (`src/lib/validations/contact.ts`) validates on the client and on the server: name 2–80, valid email ≤ 160, subject 3–120, message 20–4000 characters, plus an optional `company` honeypot that real visitors never see.

**Server pipeline** (`src/app/api/contact/route.ts`):

1. **Rate limit first** — sliding window of 5 requests per 10 minutes per client IP, in memory. Exceeding it returns `429` with `Retry-After`. On serverless hosts this is per instance, which is enough to blunt casual spam; swap in a shared store (for example Upstash Redis) if stricter limits are needed.
2. **Parse body** — malformed JSON returns `400`.
3. **Honeypot** — a filled `company` field returns a harmless `200` without sending anything.
4. **Validate** — invalid submissions return `422` with the first error per field.
5. **Deliver** in this order:
   - **Resend** when `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are both set (from `CONTACT_FROM_EMAIL`, `replyTo` set to the visitor, escaped HTML + plain-text body).
   - **Formspree** when `FORMSPREE_FORM_ID` is set (also acts as fallback if Resend fails).
   - If a configured provider fails, the route logs the error and returns a generic `502`.
   - If **no provider** is configured: in development the message is logged to the server console and `200` is returned; in production the route returns `503` instead of pretending the message was sent.

All API responses send `Cache-Control: no-store`.

The UI shows inline errors (with `aria-invalid` / `aria-describedby`), a loading state, an error banner (`role="alert"`), and on success replaces the form with a confirmation heading that receives focus plus a **Send another message** button.

### What the owner still needs to supply

Nothing below is invented on the site — it is intentionally omitted until provided:

- A **public email address** to display (the site currently shows no email; visitors use the form or the social links).
- **Repository/code URLs** for Nepal Unique Collection and Careye Optical (the cards only link to the live sites).
- A **live URL or fresh screenshot** for the Weather Dashboard (it currently links to GitHub only).
- Optionally, a **higher-resolution portrait** and a confirmed availability status.

---

## Project structure

```text
.
├── assets/source/            # Archived originals (portraits, captures, CV, legacy shots)
├── public/
│   ├── cv/                   # Downloadable CV
│   ├── images/               # Optimized WebP assets actually served
│   ├── og.png                # 1200×630 social card
│   ├── robots.txt            # generated by src/app/robots.ts
│   └── sitemap.xml           # generated by src/app/sitemap.ts
├── scripts/optimize-images.mjs
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts   # Contact endpoint
│   │   ├── layout.tsx             # Metadata, fonts, JSON-LD, shell
│   │   ├── page.tsx               # Section composition
│   │   ├── globals.css            # Tailwind import + design-system entry
│   │   ├── icon.svg / apple-icon.png
│   │   ├── robots.ts / sitemap.ts
│   ├── components/
│   │   ├── layout/           # Navbar, Footer, ThemeToggle, BackToTop, Atmosphere
│   │   ├── providers/        # next-themes provider
│   │   ├── sections/         # Hero, Glance, About, Skills, Projects, Services, Contact(+Form)
│   │   └── ui/               # BrandMark, BrandIcon, TechGlyph, Reveal, CopyrightYear
│   ├── data/portfolio.ts     # Single source of truth for content
│   ├── lib/                  # Validation schema, tech glyphs, hydration/util hooks
│   └── styles/               # tokens, navigation, sections, projects, contact, responsive
├── .env.example
├── next.config.ts            # Security headers, Turbopack CSS rule, cacheComponents
└── eslint.config.mjs
```

### Editing content

Almost everything — name, role, nav items, socials, stats, skill groups, projects, filters, services and SEO defaults — lives in **`src/data/portfolio.ts`**. Update it there and the page, footer, JSON-LD and filter counts follow.

### Design system

- `src/styles/tokens.css` — palette for both themes, typography, radii, shadows, glass surfaces, layout utilities, keyframes and reduced-motion rules.
- `src/styles/navigation.css`, `sections.css`, `projects.css`, `contact.css` — per-area styling.
- `src/styles/responsive.css` — breakpoints and mobile-specific refinements.
- Fonts are loaded with `next/font/google`: **Inter** (variable) and **Instrument Serif** (italic 400 only).

Theme behaviour: `attribute="class"`, `defaultTheme="light"`, `enableSystem={false}`, stored under `devziaul-theme`.

---

## Assets

Raw files are archived in `assets/source/` (portraits, live site captures, legacy project shots, the original CV) and are not served. `npm run optimize:images` regenerates every file in `public/images/` from those sources using `sharp`:

| Output | Source | Notes |
| --- | --- | --- |
| `ziaul-portrait.webp` | `portraits/ziaul-main.png` | About visual |
| `ziaul-avatar.webp` | `portraits/ziaul-main.png` | Hero intro card avatar |
| `projects/nepal-desktop.webp` | `captures/nepal-unique-collection-desktop.png` | Hero showcase + project cover |
| `projects/nepal-mobile.webp` | `captures/nepal-unique-collection-mobile.png` | Phone mock-up crop |
| `projects/careye-desktop.webp` | `captures/careye-optical-desktop.png` | Project cover |
| `projects/weather.webp` | `projects/weather.jpg` | Project cover |

Only the generated WebP files ship in `public/images/`. `public/cv/MD-Ziaul-Resume.pdf` is a copy of the source CV.
All images render through plain `<img>` with explicit dimensions (the ESLint `@next/next/no-img-element` rule is disabled for that reason), since the files are already resized and compressed.

The social card `public/og.png` (1200×630) is a capture of the hero at 1200×630.

---

## SEO & metadata

- Title: `DevZiaul — Frontend Developer | MD Ziaul Ansari`; template `%s | DevZiaul`.
- Canonical, Open Graph (`website`, `en_US`, `/og.png` 1200×630) and Twitter `summary_large_image` cards.
- Person JSON-LD in `layout.tsx`: name, alternate name, URL, image, job title, knows-about (derived from skills), address (Nepal), same-as social profiles.
- `robots.ts` and `sitemap.ts` are generated from the configured site URL.
- `next.config.ts` adds `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy` and `Permissions-Policy`, and disables the `X-Powered-By` header.

---

## Verification

Checks run against this codebase before delivery (against both the dev server and the production build served with `next start`):

- `npm run typecheck` — clean.
- `npm run lint` — clean.
- `npm run build` — production build succeeds (all routes static except the dynamic `/api/contact` handler).
- **Responsive QA** in headless Chrome at 360, 390, 430, 600, 768, 820, 1024, 1280, 1440 and 1920 px, with screenshots reviewed in light and dark themes: no horizontal overflow, no elements clipped outside intentionally clipped decorative orbs, and no console errors or failed requests.
- **Functional QA** (44/44 checks in the production build): section anchors, single `h1`, metadata and JSON-LD, link/alt/label hygiene, theme toggle + persistence across reload, scroll-spy (Work active on the Work section), back-to-top visibility, project filters (3 → 2 → 1 → 3 cards, `aria-pressed`), empty-form validation (4 inline errors, `aria-invalid`), invalid-email rejection, mobile menu (open, scroll lock, Tab focus stays in the header, Escape closes and returns focus to the burger, outside click closes, tapping a link closes and scrolls to Work with the fixed header cleared).
- **Accessibility / motion**: skip link reveals on first Tab, moves focus to `<main>` and continues tabbing inside the page content; focus rings are visible; all controls are labelled; images have `alt`; external `target="_blank"` links use `rel="noopener noreferrer"`; no empty or `#` links; reduced-motion emulation keeps all 17 reveal elements and the hero immediately visible; content stays visible with JavaScript disabled.
- **API**: invalid JSON → 400; invalid fields → 422 with `fieldErrors`; honeypot → silent 200; 6th request per IP in the window → 429 with `Retry-After`; a separate IP is unaffected; every response carries `Cache-Control: no-store`.
- **Form end-to-end**: client-side validation, success-heading focus, “Send another message” focus + reset and delivery through the configured Formspree provider were exercised in the browser (test submissions were sent during QA, including one against the production server).

If you re-run these, note that the rate limiter is in memory, so restarting the server resets it.

---

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab and import it in Vercel.
2. Framework preset: **Next.js** (defaults are fine; build `next build`, install `npm install`, Node 20+).
3. Add environment variables in **Project → Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (your final domain, e.g. `https://your-domain.com`)
   - `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (+ optional `CONTACT_FROM_EMAIL`), **or** `FORMSPREE_FORM_ID`
4. Deploy, then send a test message from the live site to confirm delivery.
5. If you use Resend, verify your sending domain (or use `onboarding@resend.dev` to send to the account owner's address while testing).
6. After attaching a custom domain, update `NEXT_PUBLIC_SITE_URL` and redeploy so metadata, `robots.txt` and `sitemap.xml` use the new origin.

No database is required. The contact API runs as a Node.js route handler.

---

## Notes & known limitations

- The in-memory rate limiter is best-effort on serverless (per-instance). Use a shared store if you need strict global limits.
- With no email provider configured, production returns `503` and development only logs the message — by design, so the form never silently drops messages.
- External links for Nepal Unique Collection and Careye Optical point to the live sites; their code repositories are not listed because no public repository URLs were supplied.
- The site intentionally avoids unverifiable claims (years of experience, client counts, testimonials, availability status).

---

## Copyright

© MD Ziaul Haque Ansari. All rights reserved. Designed & built by DevZiaul.
