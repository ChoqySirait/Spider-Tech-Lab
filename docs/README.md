# Spider-Tech Lab — Internal Engineering & Handoff Documentation

Internal technical documentation for **Spider-Tech Lab**, the personal web portfolio of **Choqy Pananda Sirait**. This document reflects the live `main` branch and provides complete context for developers or AI assistants continuing work on the repository.

---

## A. Project Context

- **Purpose**: Showcase software engineering, systems analysis, cybersecurity, and UI/UX projects, alongside academic leadership experience, credentials, and direct contact channels.
- **Owner & Audience**: Owned by Choqy Pananda Sirait (5th-semester Information Systems student, Institut Teknologi Del); aimed at recruiters, engineering collaborators, and academic/industry reviewers.
- **Visual Identity**: Spider-Man-inspired dual-theme system:
  - **Classic Suit (Light state / Default)**: Deep navy (`#0B1120`) with crimson/rose (`#E11D48` / `#F43F5E`) and blue (`#2563EB` / `#60A5FA`) accents.
  - **Symbiote (Dark state)**: Obsidian black (`#050508`) with monochrome silver/slate accents.
- **Current Stage**: Core data separation, shared component optimization, WhatsApp contact routing, certificate preview modal, theme-aware spider logo, SEO/Open Graph metadata, and `next/image` delivery optimization are complete on `main`.

---

## B. Current Technology Stack

Verified from `package.json` and the local runtime:

| Category | Package / Tool | Version | Notes |
| :--- | :--- | :--- | :--- |
| Framework | `next` | `16.3.4` | App Router, Metadata API, `next/image`, `next/og` |
| UI Runtime | `react`, `react-dom` | `19.2.8` | Client & Server Components |
| Language | `typescript` | `^5` | Strict mode (`noEmit` check) |
| Styling | `tailwindcss`, `@tailwindcss/postcss` | `^4` (`4.3.3`) | Tailwind CSS v4 via PostCSS |
| Linting | `eslint`, `eslint-config-next` | `^9`, `16.3.4` | Flat config with Next.js & React Hooks rules |
| Runtime | Node.js / npm | `v24.22.1` / `11.19.1` | Tested local environment |

### Production Build Approach (`next build --webpack`)

`package.json` uses `"build": "next build --webpack"`. On Windows with Node.js `v24.22.1`, Next.js `16.3.4` Turbopack reproducibly fails with `TurbopackInternalError: Failed to write app endpoint /page` while spawning the Node.js PostCSS worker for `app/globals.css`. Webpack compiles `app/globals.css` and `@tailwindcss/postcss` cleanly with zero CSS or config changes. When running inside a restricted Windows sandbox, `mkdir` calls under `.next/` can also hit transient `EPERM` errors; executing `npm run build` outside the sandbox succeeds reliably.

---

## C. Architecture

```text
Spider-Tech-Lab/
├── app/
│   ├── about/page.tsx               # Server Component; exports route metadata & renders About
│   ├── certifications/
│   │   ├── layout.tsx               # Route metadata for /certifications
│   │   └── page.tsx                 # Grid + accessible certificate preview modal
│   ├── contact/
│   │   ├── layout.tsx               # Route metadata for /contact
│   │   └── page.tsx                 # WhatsApp contact form & Copy Email
│   ├── portfolio/
│   │   ├── layout.tsx               # Route metadata for /portfolio
│   │   └── page.tsx                 # Category-filtered carousel & detail modal (next/image fill)
│   ├── resume/
│   │   ├── layout.tsx               # Route metadata for /resume
│   │   └── page.tsx                 # Experience & leadership carousel
│   ├── components/                  # Shared UI & interactive components
│   ├── context/ThemeContext.tsx     # useSyncExternalStore theme provider
│   ├── globals.css                  # Tailwind v4 import, grid backgrounds, keyframes
│   ├── icon.jpg                     # Site favicon
│   ├── layout.tsx                   # Root layout (lang="en"), global metadata, ThemeProvider, ClientShell
│   ├── not-found.tsx                # 404 page
│   ├── opengraph-image.tsx          # Dynamic 1200x630 PNG OG image via next/og
│   ├── page.tsx                     # Homepage hero (100vh)
│   └── robots.ts                    # Search engine crawl rules (allow: /)
├── data/                            # Centralized static portfolio data
├── types/                           # TypeScript contracts for data modules
├── lib/                             # Shared utilities (contact.ts, usePrefersReducedMotion.ts)
├── public/                          # LogoChoqy.png, CV PDF, project covers, certificate images
├── docs/README.md                   # This internal handoff document
└── README.md                        # Public-facing repository README
```

---

## D. Data Architecture

Static content is decoupled from page components so content updates do not risk UI regressions:

| Domain | Type Definitions | Data Module | Consumer |
| :--- | :--- | :--- | :--- |
| Portfolio | `types/portfolio.ts` | `data/projects.ts` (`PORTFOLIO_PROJECTS`, `PROJECT_CATEGORIES`) | `app/portfolio/page.tsx` |
| Resume | `types/resume.ts` | `data/experiences.ts` (`EXPERIENCES`) | `app/resume/page.tsx` |
| Certifications | `types/certifications.ts` | `data/certifications.ts` (`CERTIFICATIONS`) | `app/certifications/page.tsx` |
| About | `types/about.ts` | `data/about.ts` (`ABOUT_PROFILE`, `TECH_STACKS`) | `app/about/page.tsx` |

---

## E. Component Responsibilities

- **`ClientShell.tsx`**: Global sticky navbar, mobile drawer, theme toggle, `[>_]` terminal trigger, skip-to-content link (`#main-content`), global `Footer`, `BackToTop`, click ripples (with `rippleTimersRef` unmount cleanup), custom desktop cursor ring updated via `cursorRef` + `requestAnimationFrame`, and the theme-aware spider brand logo (`public/LogoChoqy.png`, `1408×480` alpha-masked `<span>` in `#C71936` Classic Suit / `#E7E9EF` Symbiote, `30×88px` mobile / `36×106px` desktop, `motion-reduce` support).
- **`Footer.tsx`**: Global responsive footer rendered in `ClientShell` with brand logo, 6-route navigation links, Connect links (`GitHub`, `LinkedIn`, `WhatsApp`, `Email` via `lib/contact.ts`), and dynamic copyright year.
- **`BackToTop.tsx`**: Scroll-aware button (`window.scrollY > 320` via `rAF`, passive scroll listener) that scrolls to top respecting `prefers-reduced-motion`.
- **`TiltCard.tsx`**: 3D pointer-tilt and radial glare card wrapper updating `cardRef` and `glareRef` via `requestAnimationFrame` with zero-dimension bounds guards (`rect.width === 0 || rect.height === 0`) and `usePrefersReducedMotion()` opt-out.
- **`ScrollReveal.tsx`**: One-time `IntersectionObserver` (`threshold: 0.15`) reveal wrapper that disconnects on reveal/unmount and renders immediately visible under `prefers-reduced-motion`.
- **`TypewriterLoop.tsx` / `TypewriterTitle.tsx`**: Single-timer typewriter animations that clean up timers on unmount and render static full text under `prefers-reduced-motion`.
- **`SpiderImage.tsx`**: Theme-aware Next.js `<Image>` wrapper (`useTheme()`), supporting `preload` (used on homepage hero) and responsive `sizes`.
- **`SectionBadge.tsx`**: Stateless pulsing section header badge.
- **`SpiderTerminal.tsx`**: SpiderTerminal v3 interactive portfolio console modal (`role="dialog"`, `aria-modal="true"`, `aria-live="polite"`, focus trap/restoration, `Escape` & backdrop close, scroll lock). Uses an explicit command whitelist (`help`, `whoami`, `skills`, `projects`, `experience`, `education`, `resume`, `contact`, `github`, `theme`, `theme toggle`, `clear`, `exit`) backed by `data/about.ts`, `data/projects.ts`, `data/experiences.ts`, `lib/contact.ts`, and `ThemeContext` — no shell execution, `eval`, or filesystem access. Supports clickable quick commands, in-memory `ArrowUp`/`ArrowDown` history, and `Tab` autocomplete.

### Certificate Preview Modal (`app/certifications/page.tsx`)

- Cards render text, tags, and actions without inline certificate images.
- `View Certificate` opens an accessible in-page modal (`role="dialog"`, `aria-modal="true"`, `aria-labelledby="certificate-modal-title"`) displaying Next.js `<Image unoptimized>` with `object-contain` so signatures, certificate numbers, and dates remain uncropped.
- Focus moves to the close button on open, `Tab`/`Shift+Tab` wraps inside the dialog, `Escape` or backdrop click closes it, `document.body.style.overflow` is locked while open and restored on close, and focus returns to the originating trigger button.

---

## F. Contact Flow

- **`lib/contact.ts`**: Centralizes `WHATSAPP_NUMBER`, `CONTACT_EMAIL` (`choqypenandasirait@gmail.com`), `DEFAULT_WHATSAPP_MESSAGE`, and `createWhatsAppUrl(message)` (using `encodeURIComponent`).
- **Homepage & Current Focus (`app/page.tsx`, `data/about.ts`)**: Primary CTAs ordered as `Explore Projects` (`/portfolio`), `Download CV` (`/CV_Choqy_Pananda_Sirait.pdf`), and `Contact Me` (WhatsApp), alongside preserved `GitHub`, `LinkedIn`, and `Email` links, plus a 4-card `Current Focus` section (`CURRENT_FOCUS_ITEMS` in `data/about.ts`: `Software Development`, `Web Development`, `Cybersecurity & Network Security`, `System Analysis & Software Quality`).
- **About (`data/about.ts` / `app/about/page.tsx`)**: Secondary `Contact Me` button uses `createWhatsAppUrl()` (`isExternal: true`), while `View Portfolio` navigates internally.
- **Contact Page (`app/contact/page.tsx`)**: Form inputs (`Full Name`, `Subject / Topic`, `Message`) have `sr-only` labels, validate non-empty trimmed values, and submit via `Continue to WhatsApp` to `createWhatsAppUrl(...)`. `Copy Email` remains preserved.

---

## G. Certification & Asset Management

| ID | Title | Action(s) | Evidence / Verification Status |
| :--- | :--- | :--- | :--- |
| `1` | JavaScript Programming Certification | `Verify Credential` | Verified Dicoding URL (`https://www.dicoding.com/certificates/1OP8R6R6VZQK`), ID `1OP8R6R6VZQK`; image pending owner asset |
| `2` | Advanced SQL & Database Security | None | Needs owner verification (`ITDEL-SQL-2026`, `Sep 2026`, no image/URL) |
| `3` | Network Packet Inspection & Analysis | None | Needs owner verification (`CYBER-WIRE-2026`, `May 2026`, no image/URL) |
| `4` | Student Leadership Program | `View Certificate` | Local image `/Sertifikatasuh.jpeg`, ID `078.04/ITDel/WR1/Adm/X/26`, `Oct 2026` (distinct from Resume `Abang Asuh` mentoring) |
| `5` | Artificial Intelligence & Christian Faith Seminar | `View Certificate` | Local image `/Sertifikatepsindo.jpg`, `Nov 2026`, no credential ID on document |

---

## H. Completed Development History

Verified commits on `main` (prior to this documentation commit):

- `76af8b9` — `feat(portfolio): add SIFITE cover asset` (`public/SIFITE-cover.svg`)
- `c9409bb` — `feat(portfolio): add SIFITE project entry` (`app/portfolio/page.tsx`)
- `087afdf` — `fix(portfolio): replace upcoming project placeholder` (SIFITE set to ID `6`)
- `3d493c0` — `refactor(portfolio): extract project type definitions` (`types/portfolio.ts`)
- `e1efd24` — `refactor(portfolio): move project entries into data module` (`data/projects.ts`)
- `6aea7a9` — `refactor(portfolio): extract project category configuration` (`PROJECT_CATEGORIES`)
- `1bc869b` — `fix(theme): resolve React hooks lint violation` (`useSyncExternalStore` in `ThemeContext.tsx`)
- `36d0588` — `refactor(resume): centralize experience data` (`types/resume.ts`, `data/experiences.ts`)
- `85e2da2` — `refactor(certifications): centralize certification data` (`types/certifications.ts`, `data/certifications.ts`)
- `063509c` — `refactor(about): extract about type definitions` (`types/about.ts`)
- `f4cc86b` — `refactor(about): centralize profile and education data` (`data/about.ts`)
- `07c1692` — `refactor(about): centralize skills and technology data` (`TECH_STACKS`)
- `97ac1fd` — `chore(build): use webpack for stable production builds` (`package.json`)
- `8b116de` — `fix(certifications): update JavaScript certificate verification URL` (`data/certifications.ts`)
- `7c3f8fa` — `perf(components): optimize custom cursor interactions` (`ClientShell.tsx`)
- `99ce028` — `perf(components): optimize TiltCard interactions` (`TiltCard.tsx`)
- `d1d43ce` — `fix(components): improve animation lifecycle cleanup` (`ScrollReveal.tsx`, `TypewriterLoop.tsx`)
- `aceeea2` — `docs(project): add comprehensive project handoff README` (`docs/README.md`)
- `d6d7b9e` — `Fix : Fill in Missing Data` (`data/projects.ts`, `public/SIFITE.png`, `public/Sertifikatasuh.jpeg`)
- `2995381` — `Docs : Renew Cv and Certificate` (`public/CV_Choqy_Pananda_Sirait.pdf`, `public/Sertifikatepsindo.jpg`, certifications UI)
- `0e62ea0` — `Fix: add image property to CertificationItem type` (`types/certifications.ts`)
- `fb68525` — `feat(contact): route contact actions to WhatsApp` (`lib/contact.ts`, Homepage, About, Contact)
- `d4dc8c4` — `feat(certifications): improve certificate previews and evidence links` (`data/certifications.ts`, `app/certifications/page.tsx`)
- `00459a4` — `fix(content): align resume and skills with current CV` (`data/experiences.ts`, `app/resume/page.tsx`, `data/about.ts`)
- `760419c` — `docs(project): update portfolio documentation and handoff` (`README.md`, `docs/README.md`)
- `bb18846` — `feat(certifications): add in-page certificate preview modal` (`app/certifications/page.tsx`)
- `1ec0192` — `feat(navigation): replace CPS brand with responsive spider logo` (`public/LogoChoqy.png`, `ClientShell.tsx`)
- `f43ed38` — `feat(seo): improve page metadata and social sharing` (`app/layout.tsx`, route layouts/metadata, `app/opengraph-image.tsx`, `app/robots.ts`)
- `9b5519d` — `perf(images): optimize portfolio image delivery` (`SpiderImage.tsx`, `app/page.tsx`, `app/portfolio/page.tsx`)
- `b3ba723` — `docs(readme): rewrite public project documentation` (`README.md`)
- `42d75e2` — `docs(project): improve internal development documentation` (`docs/README.md`)
- `9971ace` — `fix(a11y): improve modal and animation accessibility` (Project & Terminal modal dialog/focus/scroll-lock, `prefers-reduced-motion` via `lib/usePrefersReducedMotion.ts` and `app/globals.css`)
- `89e8ec2` — `chore(repo): clean stale configuration and development instructions` (Removed stale `app/ProjectCard.tsx` include in `tsconfig.json` and obsolete `UpdateWEB.txt`)
- `b205d9f` — `feat(terminal): enhance interactive portfolio console` (SpiderTerminal v3 with centralized data, history, Tab autocomplete, quick commands, theme toggle)
- `0345854` — `feat(site): enhance homepage and global navigation` (Homepage positioning & `Current Focus`, `Footer.tsx`, `BackToTop.tsx`, skip-to-content)
- `28239a3` — `docs(site): document interactive portfolio experience` (`README.md`, `docs/README.md`)
- `f1761fb` — `content(home): broaden current learning focus` (`data/about.ts`, `docs/README.md`)

---

## I. Git Workflow

- Work directly on `main`; do not create branches unless requested by the owner.
- One meaningful activity per commit; review `git diff --cached` before committing.
- Never push to GitHub without explicit permission.
- Inspect `git status` before starting and keep the working tree clean after each task.
- Never discard or overwrite the owner's uncommitted changes without confirmation, and avoid destructive `git reset` / `git push` commands.

---

## J. Validation & SEO / Performance Notes

- **SEO & Social Sharing**: `app/layout.tsx` sets `lang="en"`, default title `Choqy Pananda Sirait | Portfolio`, title template (`%s | Choqy Pananda Sirait`), Open Graph, Twitter `summary_large_image`, keywords, and robots. Route-specific metadata sets concise titles (`About`, `Portfolio`, `Resume`, `Certifications`, `Contact`) via `app/about/page.tsx` and `layout.tsx` files for `/portfolio`, `/resume`, `/certifications`, and `/contact`. `app/opengraph-image.tsx` generates a `1200×630` PNG using `public/LogoChoqy.png`. `app/robots.ts` allows `/`.
- **Image Optimization**: `SpiderImage.tsx` (with `preload` on the hero) and `app/portfolio/page.tsx` (cards and modal with `fill` and `sizes`) now use Next.js `<Image>`, eliminating all `@next/next/no-img-element` warnings. Certificate modal images use `<Image unoptimized>` with `object-contain` to preserve full document legibility.
- **Lighthouse**: Not executed (`lighthouse` CLI is not installed in this environment; no scores invented).
- **Commands**:
  ```bash
  npx tsc --noEmit
  npm run lint
  npm run build   # Run outside restricted Windows sandbox (uses next build --webpack)
  ```
  After `9b5519d`, `npx tsc --noEmit` and `npm run lint` both passed with **0 errors and 0 warnings**. Final production build results are recorded after this commit.

---

## K. Known Issues & Owner Decisions

### Completed
- All data separation (`portfolio`, `resume`, `certifications`, `about`), `ThemeContext` `useSyncExternalStore` fix, Webpack build stabilization, shared component optimization, WhatsApp routing, certificate preview modal, theme-aware spider logo, SEO metadata + OG image + `robots.ts`, `next/image` migration, and root `README.md` rewrite.

### Needs Owner Confirmation
1. **Canonical Production Domain**: Root `README.md` lists `https://portfolio-sdrhana.vercel.app`, while `public/CV_Choqy_Pananda_Sirait.pdf` lists `kirito-ss.vercel.app`. Because the canonical domain is unconfirmed, `metadataBase`, `alternates.canonical`, and `app/sitemap.ts` were intentionally omitted rather than guessing.
2. **SIFITE Database Discrepancy**: `public/CV_Choqy_Pananda_Sirait.pdf` lists `SQLite`, while `data/projects.ts` lists `MySQL 8` and `Google Cloud Storage`.
3. **Unverified Certifications**: `Advanced SQL & Database Security` (`ITDEL-SQL-2026`) and `Network Packet Inspection & Analysis` (`CYBER-WIRE-2026`) lack certificate images or verification URLs; `JavaScript Programming Certification` image is pending owner asset.
4. **Repository License**: No `LICENSE` file exists; owner should decide whether to add one.

### Planned
- Add `metadataBase`, `alternates.canonical`, and `app/sitemap.ts` once the production domain is confirmed.
- Capture authentic UI screenshots for the root `README.md`.
- Run browser-based responsive, keyboard-navigation, and Lighthouse audits on the deployed build.

---

## L. Roadmap

1. Confirm canonical production URL and add `metadataBase` + `app/sitemap.ts`.
2. Resolve SIFITE technology stack discrepancy and unverified SQL/Network certification records with owner evidence.
3. Capture live production screenshots and run Lighthouse / browser accessibility verification.

---

## M. AI-Assisted Development

AI tools assist with implementation, debugging, code review, refactoring, and documentation. The project owner provides project direction, requirements, ideas, workflow decisions, reviews, and validation, and is responsible for understanding and verifying the resulting work.
