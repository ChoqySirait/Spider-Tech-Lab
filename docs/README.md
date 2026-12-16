# Spider-Tech Lab — Internal Engineering & Handoff Documentation

Internal technical documentation for **Spider-Tech Lab**, the personal web portfolio of **Choqy Pananda Sirait**. This document reflects the live `main` branch and provides complete context for developers or AI assistants continuing work on the repository.

---

## A. Project Context

- **Purpose**: Showcase software engineering, systems analysis, cybersecurity, and UI/UX projects, alongside academic leadership experience, verified credentials, and direct contact channels.
- **Owner & Audience**: Owned by Choqy Pananda Sirait (5th-semester Information Systems student, **Del Institute of Technology**); aimed at recruiters, engineering collaborators, and academic/industry reviewers.
- **Visual Identity**: Spider-Man-inspired dual-theme system with minimalist background web grid (`bg-web-grid`) and Choukii as the primary interactive mascot:
  - **Classic Suit (Light state / Default)**: Deep navy (`#0B1120`) with crimson/rose (`#E11D48` / `#F43F5E`) and blue (`#2563EB` / `#60A5FA`) accents.
  - **Symbiote (Dark state)**: Obsidian black (`#050508`) with monochrome silver/slate accents.
- **Current Stage**: Flash-free theming, sticky navbar layout fix, Choukii pixel spider mascot with safe-zone placement and contextual hints, animated portfolio grid, vertical resume timeline, themed Choukii 404 page, SEO (`metadataBase`, `/sitemap.xml`, `/robots.txt` sitemap, `Person` JSON-LD), terminal keyboard shortcuts, and content cleanup (verified certifications only, no GPA, English campus naming) are complete on `main`.

---

## B. Current Technology Stack

Verified from `package.json` and the local runtime:

| Category | Package / Tool | Version | Notes |
| :--- | :--- | :--- | :--- |
| Framework | `next` | `16.3.4` | App Router, Metadata API, `sitemap.ts`, `robots.ts`, `next/image`, `next/og` |
| UI Runtime | `react`, `react-dom` | `19.2.8` | Client & Server Components |
| Language | `typescript` | `^5` | Strict mode (`noEmit` check) |
| Styling | `tailwindcss`, `@tailwindcss/postcss` | `^4` (`4.3.3`) | Tailwind CSS v4 via PostCSS |
| Linting | `eslint`, `eslint-config-next` | `^9`, `16.3.4` | Flat config with Next.js & React Hooks rules |
| Runtime | Node.js / npm | `v24.22.1` / `11.19.1` | Tested local environment |

### Production Build Approach (`next build --webpack`)

`package.json` uses `"build": "next build --webpack"`. On Windows with Node.js `v24.22.1`, Next.js `16.3.4` Turbopack reproducibly fails with `TurbopackInternalError: Failed to write app endpoint /page` while spawning the Node.js PostCSS worker for `app/globals.css`. Webpack compiles `app/globals.css` and `@tailwindcss/postcss` cleanly with zero CSS or config changes.

---

## C. Architecture

```text
Spider-Tech-Lab/
├── app/
│   ├── about/page.tsx               # Server Component; exports route metadata & renders About
│   ├── certifications/
│   │   ├── layout.tsx               # Route metadata for /certifications
│   │   └── page.tsx                 # Grid (3 verified entries) + accessible certificate preview modal
│   ├── contact/
│   │   ├── layout.tsx               # Route metadata for /contact
│   │   └── page.tsx                 # WhatsApp contact form & Copy Email (with data-spider-say hints)
│   ├── portfolio/
│   │   ├── layout.tsx               # Route metadata for /portfolio
│   │   └── page.tsx                 # Filterable animated 1/2/3-col grid & detail modal (next/image fill)
│   ├── resume/
│   │   ├── layout.tsx               # Route metadata for /resume
│   │   └── page.tsx                 # Vertical thread timeline & Download Full CV button
│   ├── components/
│   │   ├── spider/
│   │   │   ├── PixelSpider.tsx      # 22x14 crisp-edge SVG pixel spider sprite with 6 moods
│   │   │   ├── SpiderBuddy.tsx      # Physics-driven hanging mascot Choukii (safe gutters + contextual hints)
│   │   │   └── PeekCard.tsx         # Card wrapper with peeking pixel spider on hover/focus/mobile scroll
│   │   ├── ClientShell.tsx          # Sticky navbar, theme toggle, terminal trigger & keyboard shortcuts
│   │   ├── SpiderTerminal.tsx       # Interactive portfolio console modal with spider & info commands
│   │   ├── TiltCard.tsx             # 3D tilt card supporting custom style prop
│   │   ├── ScrollReveal.tsx         # One-time IntersectionObserver reveal wrapper
│   │   ├── Footer.tsx               # Global responsive footer
│   │   ├── BackToTop.tsx            # Scroll-aware back-to-top button
│   │   ├── SpiderImage.tsx          # Theme-aware Next.js <Image> wrapper
│   │   ├── SectionBadge.tsx         # Pulsing section eyebrow badge
│   │   └── Typewriter*.tsx          # Reduced-motion-safe typewriter heading components
│   ├── context/ThemeContext.tsx     # useSyncExternalStore + useLayoutEffect flash-free theme provider
│   ├── globals.css                  # Tailwind v4 import, overflow-x clip, grid backgrounds, animations, reduced-motion
│   ├── icon.jpg                     # Site favicon
│   ├── layout.tsx                   # Root layout (lang="en", suppressHydrationWarning), inline theme script, metadataBase & Person JSON-LD
│   ├── not-found.tsx                # Themed Choukii 404 page (PixelSpider dizzy scale=6 + lost-spider sway)
│   ├── opengraph-image.tsx          # Dynamic 1200x630 PNG OG image via next/og
│   ├── page.tsx                     # Homepage hero & Current Focus PeekCards
│   ├── robots.ts                    # Search engine crawl rules + Sitemap URL
│   └── sitemap.ts                   # Dynamic sitemap.xml generated from SITE_ROUTES
├── data/                            # Centralized static portfolio data
├── types/                           # TypeScript contracts for data modules
├── lib/
│   ├── contact.ts                   # WhatsApp, email, social, and CV path helpers
│   ├── site.ts                      # Dynamic SITE_URL resolution, SITE_ROUTES, and Person JSON-LD
│   ├── spiderBuddy.ts               # Choukii event bus, visibility persistence, greetings, poke lines, SPIDER_HINTS
│   └── usePrefersReducedMotion.ts   # Shared media-query hook
├── public/                          # LogoChoqy.png, CV PDF, project covers, certificate images
├── docs/README.md                   # This internal handoff document
└── README.md                        # Public-facing repository README
```

---

## D. Data Architecture

Static content is decoupled from page components so content updates do not risk UI regressions:

| Domain | Type Definitions | Data Module | Consumer |
| :--- | :--- | :--- | :--- |
| Portfolio | `types/portfolio.ts` | `data/projects.ts` (`PORTFOLIO_PROJECTS`, `PROJECT_CATEGORIES`) | `app/portfolio/page.tsx`, `SpiderTerminal.tsx` |
| Resume | `types/resume.ts` | `data/experiences.ts` (`EXPERIENCES`) | `app/resume/page.tsx`, `SpiderTerminal.tsx` |
| Certifications | `types/certifications.ts` | `data/certifications.ts` (`CERTIFICATIONS`) | `app/certifications/page.tsx` |
| About | `types/about.ts` | `data/about.ts` (`ABOUT_PROFILE`, `TECH_STACKS`, `CURRENT_FOCUS_ITEMS`) | `app/about/page.tsx`, `app/page.tsx`, `SpiderTerminal.tsx` |

---

## E. Component Responsibilities

- **`ClientShell.tsx`**: Global sticky navbar (`overflow-x-clip` outer wrapper paired with `overflow-x: clip !important` in `globals.css` so `position: sticky` works reliably), mobile drawer, theme toggle, `[>_]` terminal trigger (with `aria-keyshortcuts="Control+K Meta+K"` and `data-spider-say`), global `keydown` listener (`Ctrl + K` / `⌘ + K` toggles terminal; `` ` `` opens terminal outside `input`/`textarea`/`select`/`contentEditable`), skip-to-content link (`#main-content`), global `Footer`, `BackToTop`, `SpiderBuddy`, and the theme-aware spider brand logo (`public/LogoChoqy.png`). Legacy custom cursor ring and click ripple effects were removed for a cleaner, minimal feel.
- **Choukii Mascot (`app/components/spider/` & `lib/spiderBuddy.ts`)**:
  - `PixelSpider.tsx`: 22×14 pixel SVG sprite with 6 moods (`idle`, `blink`, `sleep`, `happy`, `surprised`, `dizzy`) themed via CSS custom properties (`--spider-*`).
  - `SpiderBuddy.tsx`: Pendulum & spring-thread physics mascot. Uses `getSafeLayout`, `nearestSafeX`, and `pickSafeTarget` to measure `<main>` bounds and restrict resting/roaming positions to side gutters (or narrow-viewport top corners below the navbar) so Choukii never rests over page text. Supports poke/triple-poke flee, drag-and-fling, arrow-key swing, pointer eye tracking, spider-sense dodge, inactivity sleep, theme suit-swap animation, route greetings, and contextual hover/focus hints via `data-spider-say` (shown at most once per visit with a 6-second cooldown between hints). Legacy web-shot overlay was removed.
  - `PeekCard.tsx`: Wraps homepage `Current Focus` cards with a peeking pixel spider triggered on hover/focus (desktop) or viewport-center intersection (touch devices).
  - `lib/spiderBuddy.ts`: CustomEvent command bus (`sendSpider`, `onSpiderCommand`), `localStorage`-backed visibility (`useSpiderVisible`, `setSpiderVisible`), route greetings, poke/flee lines, and `SPIDER_HINTS`.
- **`ThemeContext.tsx` & `app/layout.tsx`**: Flash-free dark/light theme system. `app/layout.tsx` injects a synchronous inline `<script>` in `<head>` (with `suppressHydrationWarning` on `<html>`) to apply `.dark` before first paint when `localStorage.getItem('theme') === 'dark'`. `ThemeContext.tsx` uses `useLayoutEffect` (skipped while `!mounted`, deps `[theme, mounted]`) so hydration never strips `.dark` and Strict Mode remounts restore it before paint.
- **`Footer.tsx`**: Global responsive footer rendered in `ClientShell` with brand logo, 6-route navigation links, Connect links (`GitHub`, `LinkedIn`, `WhatsApp`, `Email` via `lib/contact.ts`), and dynamic copyright year.
- **`BackToTop.tsx`**: Scroll-aware button (`window.scrollY > 320` via `rAF`, passive scroll listener) that scrolls to top respecting `prefers-reduced-motion`.
- **`TiltCard.tsx`**: 3D pointer-tilt and radial glare card wrapper updating `cardRef` and `glareRef` via `requestAnimationFrame`, supporting an optional `style` prop (spread before `transform`) for staggered entrance `animationDelay` on the portfolio grid.
- **`ScrollReveal.tsx`**: One-time `IntersectionObserver` (`threshold: 0.15`) reveal wrapper that disconnects on reveal/unmount and renders immediately visible under `prefers-reduced-motion`. On `/resume`, grid classes are placed directly on `ScrollReveal` (avoiding `display: contents`) so `IntersectionObserver` observes each row reliably.
- **`TypewriterLoop.tsx` / `TypewriterTitle.tsx`**: Single-timer typewriter animations that clean up timers on unmount and render static full text under `prefers-reduced-motion`.
- **`SpiderImage.tsx`**: Theme-aware Next.js `<Image>` wrapper (`useTheme()`), supporting `preload` (used on homepage hero) and responsive `sizes`.
- **`SectionBadge.tsx`**: Stateless pulsing section header badge.
- **`SpiderTerminal.tsx`**: Interactive portfolio console modal (`role="dialog"`, `aria-modal="true"`, `aria-live="polite"`, focus trap/restoration, `Escape` & backdrop close, scroll lock, shortcut tip in `INITIAL_HISTORY`). Whitelisted commands (`help`, `whoami`, `skills`, `projects`, `experience`, `education`, `resume`, `contact`, `github`, `theme`, `theme toggle`, `spider`, `spider spin`, `spider hide`, `spider show`, `clear`, `exit`) backed by centralized data modules and `lib/spiderBuddy.ts`.
- **Portfolio Grid (`app/portfolio/page.tsx`)**: Replaced horizontal carousel with a 1/2/3-column responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`), category filter buttons with `aria-pressed` and item count badges (`countFor`), screen-reader live count, and staggered `project-card-in` animation using CSS `translate` (avoiding conflicts with `TiltCard` `transform`).
- **Resume Timeline (`app/resume/page.tsx`)**: Replaced horizontal carousel with a semantic `<ol>` single-thread vertical timeline (`md:grid-cols-[176px_48px_1fr]` on desktop, `grid-cols-[28px_1fr]` on mobile), 15px pixel square nodes, pulsing `timeline-node-live` + green `Current` badges for active roles (`Present`), and a `Download Full CV` header CTA.
- **Themed 404 Page (`app/not-found.tsx`)**: Renders `PixelSpider mood="dizzy" scale={6}` suspended from a swaying thread (`lost-spider`), `Error 404` eyebrow, `"Lost in the web"` heading, and `Back to Home` / `View Projects` links fully styled for both Classic Suit and Symbiote themes.

### Certificate Preview Modal (`app/certifications/page.tsx`)

- Cards render text, tags, and actions without inline certificate images.
- `View Certificate` opens an accessible in-page modal (`role="dialog"`, `aria-modal="true"`, `aria-labelledby="certificate-modal-title"`) displaying Next.js `<Image unoptimized>` with `object-contain` so signatures, certificate numbers, and dates remain uncropped.
- Focus moves to the close button on open, `Tab`/`Shift+Tab` wraps inside the dialog, `Escape` or backdrop click closes it, `document.body.style.overflow` is locked while open and restored on close, and focus returns to the originating trigger button.

---

## F. Contact Flow

- **`lib/contact.ts`**: Centralizes `WHATSAPP_NUMBER`, `CONTACT_EMAIL` (`choqypenandasirait@gmail.com`), `DEFAULT_WHATSAPP_MESSAGE`, and `createWhatsAppUrl(message)` (using `encodeURIComponent`).
- **Homepage & Current Focus (`app/page.tsx`, `data/about.ts`)**: Primary CTAs ordered as `Explore Projects` (`/portfolio`), `Download CV` (`/CV_Choqy_Pananda_Sirait.pdf`), and `Contact Me` (WhatsApp) — each wired with `data-spider-say` — alongside `GitHub`, `LinkedIn`, and `Email` links, plus a 4-card `Current Focus` section (`PeekCard`).
- **About (`data/about.ts` / `app/about/page.tsx`)**: Secondary `Contact Me` button uses `createWhatsAppUrl()` (`isExternal: true`), while `View Portfolio` navigates internally. GPA was removed from `ABOUT_PROFILE.bio`.
- **Contact Page (`app/contact/page.tsx`)**: Form inputs (`Full Name`, `Subject / Topic`, `Message`) have `sr-only` labels, validate non-empty trimmed values, and submit via `Continue to WhatsApp` to `createWhatsAppUrl(...)`. `Copy Email` remains preserved; location reads `IT Del, North Sumatra`.

---

## G. Certification & Asset Management

Unverified entries (`id: 2` and `id: 3`) were removed; `/certifications` displays 3 verified credentials:

| ID | Title | Action(s) | Evidence / Verification Status |
| :--- | :--- | :--- | :--- |
| `1` | JavaScript Programming Certification | `Verify Credential` | Verified Dicoding URL (`https://www.dicoding.com/certificates/1OP8R6R6VZQK`), ID `1OP8R6R6VZQK` |
| `4` | Student Leadership Program | `View Certificate` | Local image `/Sertifikatasuh.jpeg`, ID `078.04/ITDel/WR1/Adm/X/26`, `Oct 2026`, issuer `Del Institute of Technology` |
| `5` | Artificial Intelligence & Christian Faith Seminar | `View Certificate` | Local image `/Sertifikatepsindo.jpg`, `Nov 2026`, issuer `Del Institute of Technology & PT Epsindo Prima Solusi` |

---

## H. Recent Development History

Recent commits on `main` (prior to this documentation update):

- `e3eca80` — `content(site): refine portfolio identity and metadata`
- `be25f4b` — `feat(spider): add Choukii interactive pixel spider mascot`
- `7129e91` — `feat(home): add peeking spiders to Current Focus cards`
- `850fd42` — `feat(terminal): add spider commands`
- `022bd52` — `fix(layout): restore sticky navbar using overflow-x clip`
- `e5d9f1d` — `feat(spider): keep Choukii off page text`
- `87ba49b` — `content: remove unverified certificates and GPA, use English campus name`
- `0276d2b` — `refactor(ui): remove cursor ring, click ripple and web-shot for a minimal feel`
- `b8da95a` — `fix(theme): apply saved theme before first paint`
- `4a5c28f` — `feat(seo): add metadataBase, sitemap, robots sitemap and Person JSON-LD`
- `9c2a344` — `feat(portfolio): replace carousel with filterable animated grid`
- `43baff5` — `feat(resume): replace carousel with vertical timeline and CV download`
- `7874471` — `feat(404): add themed Choukii not-found page`
- `4a52414` — `feat(spider): add contextual Choukii hints on key actions`
- `ec9223f` — `feat(terminal): add Ctrl+K and backtick shortcuts`

---

## I. Git Workflow

- Work directly on `main`; do not create branches unless requested by the owner.
- One meaningful feature or fix per commit; stage specific paths (`git add <paths>`) rather than `git add .` / `git add -A`.
- Keep `git status` clean after each task; never commit scratch or reference directories.

---

## J. Validation & SEO / Performance Notes

- **SEO & Structured Data**:
  - `lib/site.ts` resolves `SITE_URL` from `NEXT_PUBLIC_SITE_URL` → `https://${VERCEL_PROJECT_PRODUCTION_URL}` → `http://localhost:3000` (with trailing slashes stripped), exports `SITE_ROUTES`, and defines schema.org `Person` JSON-LD (`alumniOf` = `Del Institute of Technology`, `alternateName` = `Institut Teknologi Del`, `sameAs` GitHub + LinkedIn).
  - `app/layout.tsx` sets `metadataBase: new URL(SITE_URL)`, keeps both `'Del Institute of Technology'` and `'Institut Teknologi Del'` in `keywords`, embeds the sanitized `Person` JSON-LD `<script type="application/ld+json">` in `<head>`, and intentionally avoids setting a global `alternates.canonical` so child routes do not inherit `/`.
  - `app/sitemap.ts` exposes `/sitemap.xml` (priority `1` for `/`, `0.8` for other routes).
  - `app/robots.ts` allows `/` and publishes `Sitemap: ${SITE_URL}/sitemap.xml`.
  - `app/opengraph-image.tsx` generates a `1200×630` PNG using `public/LogoChoqy.png`.
- **Image Optimization**: `SpiderImage.tsx` (with `preload` on the hero) and `app/portfolio/page.tsx` (cards and modal with `fill` and responsive `sizes`) use Next.js `<Image>`. Certificate modal images use `<Image unoptimized>` with `object-contain` to preserve full document legibility.
- **Commands**:
  ```bash
  npx tsc --noEmit
  npm run lint
  npm run build   # uses next build --webpack
  ```

---

## K. Known Items & Owner Follow-ups

1. **Production Domain Environment Variable**: `lib/site.ts` automatically picks up `VERCEL_PROJECT_PRODUCTION_URL` on Vercel, or you can set `NEXT_PUBLIC_SITE_URL` explicitly if deploying to a custom domain.
2. **SIFITE Database Discrepancy**: `public/CV_Choqy_Pananda_Sirait.pdf` lists `SQLite`, while `data/projects.ts` lists `MySQL 8` and `Google Cloud Storage`.
3. **Repository License**: No `LICENSE` file exists; owner may decide whether to add one.
4. **Live Screenshots**: Authentic production UI screenshots can be captured and linked in root `README.md`.

---

## L. AI-Assisted Development

AI tools assist with implementation, debugging, code review, refactoring, and documentation. The project owner provides project direction, requirements, ideas, workflow decisions, reviews, and validation, and is responsible for understanding and verifying the resulting work.
