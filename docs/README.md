# Spider-Tech Lab — Project Handoff & Architecture Documentation

Internal engineering handoff document for the **Spider-Tech Lab** portfolio repository. This document reflects the live `main` branch state and is intended to help the project owner, collaborating developers, or a new AI assistant understand the architecture, completed phases, technical decisions, and remaining roadmap without reconstructing prior conversations.

---

## 1. Project Overview

**Spider-Tech Lab** is the personal portfolio web application of **Choqy Pananda Sirait** (Information Systems student at Del Institute of Technology / IT Del).

- **Purpose**: Showcase software engineering, cybersecurity, system analysis, and UI/UX projects, alongside leadership experience, certifications, and contact channels.
- **Visual Identity**: Inspired by Spider-Man's dual suit aesthetic, featuring two switchable themes:
  - **Classic Suit (Light state / Default)**: Deep navy (`#0B1120`) paired with crimson/rose (`#E11D48` / `#F43F5E`) and blue (`#2563EB` / `#60A5FA`) accents.
  - **Symbiote (Dark state)**: Pitch black (`#050508`) with monochrome silver/slate accents.
- **Main Portfolio Sections**:
  - `/` (`app/page.tsx`) — Hero landing page with interactive typewriter loop and theme-aware Spider-Man visual.
  - `/about` (`app/about/page.tsx`) — Profile, education summary, and categorized tech stack.
  - `/portfolio` (`app/portfolio/page.tsx`) — Category-filtered horizontal project carousel and project detail modal (6 projects).
  - `/resume` (`app/resume/page.tsx`) — Experience & leadership carousel (4 entries).
  - `/certifications` (`app/certifications/page.tsx`) — Certifications & badges grid (3 entries).
  - `/contact` (`app/contact/page.tsx`) — Contact page and links.
- **Interactive Shell**: Sticky navigation bar, theme toggle, custom desktop cursor ring, click ripple feedback, and an interactive `[>_]` command console (`SpiderTerminal`).

---

## 2. Technology Stack

Verified from `package.json` and the local runtime environment:

### Application Dependencies (`dependencies`)
- **Next.js**: `16.3.4` (App Router)
- **React**: `19.2.8`
- **React DOM**: `19.2.8`

### Development Tools (`devDependencies`)
- **TypeScript**: `^5`
- **Tailwind CSS**: `^4` (`4.3.3` installed)
- **@tailwindcss/postcss**: `^4`
- **ESLint**: `^9`
- **eslint-config-next**: `16.3.4`
- **@types/node**: `^20`
- **@types/react**: `^19`
- **@types/react-dom**: `^19`

### Verified Local Environment
- **Node.js**: `v24.22.1`
- **npm**: `11.19.1`

---

## 3. Project Architecture

```text
Spider-Tech-Lab/
├── app/
│   ├── about/page.tsx            # About page (consumes data/about.ts)
│   ├── certifications/page.tsx   # Certifications page (consumes data/certifications.ts)
│   ├── contact/page.tsx          # Contact page
│   ├── portfolio/page.tsx        # Portfolio carousel & modal (consumes data/projects.ts)
│   ├── resume/page.tsx           # Experience & leadership carousel (consumes data/experiences.ts)
│   ├── components/
│   │   ├── ClientShell.tsx       # Global layout shell, navbar, cursor ring, ripples, terminal trigger
│   │   ├── ScrollReveal.tsx      # One-time IntersectionObserver reveal wrapper
│   │   ├── SectionBadge.tsx      # Animated section header pill badge
│   │   ├── SpiderImage.tsx       # Theme-aware image switcher using useTheme()
│   │   ├── SpiderTerminal.tsx    # Interactive command console modal
│   │   ├── TiltCard.tsx          # 3D pointer-tilt & radial glare card wrapper
│   │   ├── TypewriterLoop.tsx    # Continuous typing/deleting text loop
│   │   └── TypewriterTitle.tsx   # One-time page title typewriter animation
│   ├── context/
│   │   └── ThemeContext.tsx      # External-store-backed theme provider & useTheme() hook
│   ├── globals.css               # Tailwind v4 import, theme tokens, grid & keyframe animations
│   └── layout.tsx                # Root layout wrapping children with ThemeProvider & ClientShell
├── data/
│   ├── about.ts                  # ABOUT_PROFILE and TECH_STACKS
│   ├── certifications.ts         # CERTIFICATIONS
│   ├── experiences.ts            # EXPERIENCES
│   └── projects.ts               # PROJECT_CATEGORIES and PORTFOLIO_PROJECTS
├── lib/
│   └── contact.ts                # Centralized WhatsApp & email contact helpers
├── types/
│   ├── about.ts                  # AboutActionLink, AboutProfile, TechStackCategory
│   ├── certifications.ts         # CertificationItem
│   ├── portfolio.ts              # ProjectCategory, ProjectCategoryFilter, ProjectLinkType, ProjectItem
│   └── resume.ts                 # ExperienceItem
├── public/                       # Static images, SVGs (including SIFITE-cover.svg), and CV PDF
├── docs/
│   └── README.md                 # This internal handoff document
├── AGENTS.md                     # Next.js 16 agent rules
├── next.config.ts                # Next.js configuration
├── postcss.config.mjs            # PostCSS configuration (@tailwindcss/postcss)
└── package.json                  # Scripts (dev, build with --webpack, start, lint) & dependencies
```

---

## 4. Data Separation & TypeScript Architecture

Static portfolio content has been separated from page rendering components across all primary content pages:

- **Portfolio**: `types/portfolio.ts` + `data/projects.ts` → consumed by `app/portfolio/page.tsx`
- **Resume**: `types/resume.ts` + `data/experiences.ts` → consumed by `app/resume/page.tsx`
- **Certifications**: `types/certifications.ts` + `data/certifications.ts` → consumed by `app/certifications/page.tsx`
- **About**: `types/about.ts` + `data/about.ts` → consumed by `app/about/page.tsx`

**Why**: Keeping static data and TypeScript contracts in `data/` and `types/` keeps page components focused on layout, state, and interactions, prevents duplicated inline interfaces, and makes future CV, project, and certification updates low-risk.

---

## 5. SIFITE Project Integration

- **Official Project Name**: `SIFITE — Sistem Informasi Arsip Berkas Digital FITE`
- **Portfolio Position**: Project ID `6` in `data/projects.ts` (replaced the former `Upcoming Project #1` placeholder).
- **Cover Asset**: `public/SIFITE.png` (and `public/SIFITE-cover.svg` in `public/`).
- **Technology Discrepancy (Unresolved)**: `data/projects.ts` lists `MySQL 8` and `Google Cloud Storage`, whereas `public/CV_Choqy_Pananda_Sirait.pdf` lists `SQLite` for SIFITE. Neither source was altered; awaiting owner confirmation from the live SIFITE repository configuration.
- **Repository**: https://github.com/ImmanuelTambunan/Sistem-Manejemen-File-FITE/tree/feat/testing-ci
- **Project Context**: Collaborative group project for the *Pemrograman dan Pengujian Aplikasi Web* course at Institut Teknologi Del, targeting Fakultas Informatika dan Teknik Elektro (FITE: Informatika, Sistem Informasi, Teknik Elektro). Responsibilities were shared evenly among team members across coding, documentation, and testing; no single member independently developed the entire system.
- **Capabilities & Stack**: Centralized digital document management, upload/file management, RBAC across six roles (`Super Admin`, `Dekan`, `BAAK`, `Kaprodi`, `Dosen`, `Mahasiswa`), public document submission and verification, search, retention/scheduled cleanup, and admin dashboards. Built with Go REST API, Next.js 14 App Router, TypeScript, MySQL 8, Google Cloud Storage, JWT/bcrypt, background workers, Playwright, and GitHub Actions (testing scope covering authentication, upload, search, verification, deletion, and retention).

---

## 6. Certifications

- **Data Source**: `data/certifications.ts` (typed by `types/certifications.ts`) and rendered by `app/certifications/page.tsx` using a responsive 1/2/3-column grid with `object-contain` (`aspect-[4/3]`) previews.
- **Verified JavaScript Certificate**: `JavaScript Programming Certification` (Dicoding Indonesia, `Feb 2026`, ID `1OP8R6R6VZQK`) links to `https://www.dicoding.com/certificates/1OP8R6R6VZQK` with `Verify Credential`. Original certificate image is pending owner-provided asset.
- **Student Leadership Program**: `Student Leadership Program` (Institut Teknologi Del, `Oct 2026`, ID `078.04/ITDel/WR1/Adm/X/26`, preview `/Sertifikatasuh.jpeg`) with `View Certificate`. Kept distinct from the `Student Mentor – Abang Asuh Program` experience in `data/experiences.ts`.
- **Artificial Intelligence & Christian Faith Seminar**: `Artificial Intelligence & Christian Faith Seminar` (Institut Teknologi Del & PT Epsindo Prima Solusi, `Nov 2026`, preview `/Sertifikatepsindo.jpg`, no credential ID) with `View Certificate`.
- **Entries Pending Owner Verification**: `Advanced SQL & Database Security` (`ITDEL-SQL-2026`, `Sep 2026`) and `Network Packet Inspection & Analysis` (`CYBER-WIRE-2026`, `May 2026`) currently have no certificate image or external verification URL; the generic `Verified Academic` fallback badge was removed.

## 6B. Contact & Content Synchronization

- **WhatsApp Contact Integration (`lib/contact.ts`)**: Centralized `WHATSAPP_NUMBER` (`6282175305291`), `CONTACT_EMAIL` (`choqypenandasirait@gmail.com`), and `createWhatsAppUrl(message)` (`https://wa.me/6282175305291?text=...`).
  - Homepage `CONTACT ME` (`app/page.tsx`) and About `Contact Me` (`data/about.ts` / `app/about/page.tsx`) open WhatsApp in a new tab; homepage `EMAIL` link remains preserved.
  - Contact form (`app/contact/page.tsx`) validates required fields and opens WhatsApp with formatted `Name`, `Subject`, and `Message` (`Continue to WhatsApp`), while keeping `Copy Email`.
- **Resume & About Synchronization (`public/CV_Choqy_Pananda_Sirait.pdf`)**:
  - Updated `data/experiences.ts` to match CV roles, periods, and descriptions (`MPM`, `Student Mentor – Abang Asuh Program`, `DELPRO`, `Del Data Science Club`) and fixed `- My Experiance` → `- My Experience` in `app/resume/page.tsx`.
  - Updated `data/about.ts` with 5th-semester Bachelor of Information Systems, GPA `3.42 / 4.00`, and CV-aligned skill categories (`Programming Languages`, `Frameworks, Databases & Tools` including `Tailwind CSS`, `System Analysis & Design`, `Core Concepts`).

---

## 7. Completed Development Phases

| Phase / Task | Objective | Key Files | Commits | Validation |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 01 — SIFITE Integration** | Add SIFITE cover asset, project entry, and replace `Upcoming Project #1` | `public/SIFITE-cover.svg`, `app/portfolio/page.tsx` | `76af8b9`, `c9409bb`, `087afdf` | `tsc` passed; `eslint` clean on modified file |
| **Phase 02.1 — Portfolio Data Separation** | Extract portfolio types, projects array, and category filters | `types/portfolio.ts`, `data/projects.ts`, `app/portfolio/page.tsx` | `3d493c0`, `e1efd24`, `6aea7a9` | `tsc` passed; `eslint` 0 errors |
| **Maintenance Task 01 — ThemeContext Lint Fix** | Resolve `react-hooks/set-state-in-effect` using `useSyncExternalStore` | `app/context/ThemeContext.tsx` | `1bc869b` | `tsc` passed; `npm run lint` 0 errors |
| **Phase 02.2 — Resume & Certifications** | Separate experience and certification data/types | `types/resume.ts`, `data/experiences.ts`, `app/resume/page.tsx`, `types/certifications.ts`, `data/certifications.ts`, `app/certifications/page.tsx` | `36d0588`, `85e2da2` | `tsc` passed; `npm run lint` 0 errors |
| **Phase 02.3 — About Page** | Separate About types, profile/education, and tech stack data | `types/about.ts`, `data/about.ts`, `app/about/page.tsx` | `063509c`, `f4cc86b`, `07c1692` | `tsc` passed; `npm run lint` 0 errors |
| **Maintenance Task 02 — Stable Build** | Configure `npm run build` to use `next build --webpack` | `package.json` | `97ac1fd` | `tsc`, `npm run lint`, and `npm run build` (outside sandbox) passed (9/9 routes) |
| **Certification URL Update** | Update JavaScript certification verification link | `data/certifications.ts` | `8b116de` | `tsc` passed; `eslint` 0 errors |
| **Phase 02.4 — Shared Components Review** | Optimize `ClientShell` cursor & `TiltCard` pointer handling; fix animation cleanup | `app/components/ClientShell.tsx`, `app/components/TiltCard.tsx`, `app/components/ScrollReveal.tsx`, `app/components/TypewriterLoop.tsx` | `7c3f8fa`, `99ce028`, `d1d43ce` | `tsc` passed; `npm run lint` 0 errors |

---

## 8. Git Commit History

Verified commits on `main` (prior to this handoff commit):

- `76af8b9` — `feat(portfolio): add SIFITE cover asset` (Created `public/SIFITE-cover.svg`)
- `c9409bb` — `feat(portfolio): add SIFITE project entry` (Added SIFITE project entry to portfolio)
- `087afdf` — `fix(portfolio): replace upcoming project placeholder` (Removed `Upcoming Project #1` and set SIFITE to ID `6`)
- `3d493c0` — `refactor(portfolio): extract project type definitions` (Created `types/portfolio.ts`)
- `e1efd24` — `refactor(portfolio): move project entries into data module` (Created `data/projects.ts`)
- `6aea7a9` — `refactor(portfolio): extract project category configuration` (Moved `PROJECT_CATEGORIES` to `data/projects.ts`)
- `1bc869b` — `fix(theme): resolve React hooks lint violation` (Refactored `ThemeContext.tsx` to `useSyncExternalStore`)
- `36d0588` — `refactor(resume): centralize experience data` (Created `types/resume.ts` and `data/experiences.ts`)
- `85e2da2` — `refactor(certifications): centralize certification data` (Created `types/certifications.ts` and `data/certifications.ts`)
- `063509c` — `refactor(about): extract about type definitions` (Created `types/about.ts`)
- `f4cc86b` — `refactor(about): centralize profile and education data` (Created `data/about.ts` with `ABOUT_PROFILE`)
- `07c1692` — `refactor(about): centralize skills and technology data` (Added `TECH_STACKS` to `data/about.ts`)
- `97ac1fd` — `chore(build): use webpack for stable production builds` (Updated `package.json` build script to `next build --webpack`)
- `8b116de` — `fix(certifications): update JavaScript certificate verification URL` (Set Dicoding verification URL)
- `7c3f8fa` — `perf(components): optimize custom cursor interactions` (Ref + `requestAnimationFrame` cursor updates and ripple timer cleanup in `ClientShell.tsx`)
- `99ce028` — `perf(components): optimize TiltCard interactions` (Ref + `requestAnimationFrame` tilt/glare updates and zero-size bounds guard in `TiltCard.tsx`)
- `d1d43ce` — `fix(components): improve animation lifecycle cleanup` (`observer.disconnect()` in `ScrollReveal.tsx` and single-timer transition in `TypewriterLoop.tsx`)
- `aceeea2` — `docs(project): add comprehensive project handoff README` (Created `docs/README.md`)
- `d6d7b9e` — `Fix : Fill in Missing Data` (Updated `data/projects.ts` and added `public/SIFITE.png`, `public/Sertifikatasuh.jpeg`)
- `2995381` — `Docs : Renew Cv and Certificate` (Updated `public/CV_Choqy_Pananda_Sirait.pdf`, `app/certifications/page.tsx`, `data/certifications.ts`, added `public/Sertifikatepsindo.jpg`)
- `0e62ea0` — `Fix: add image property to CertificationItem type` (Added optional `image` field to `types/certifications.ts`)
- `fb68525` — `feat(contact): route contact actions to WhatsApp` (Created `lib/contact.ts` and routed Homepage, About, and Contact form actions to WhatsApp)
- `d4dc8c4` — `feat(certifications): improve certificate previews and evidence links` (Updated certification records, `object-contain` previews, `View Certificate` / `Verify Credential` actions)
- `00459a4` — `fix(content): align resume and skills with current CV` (Synchronized `data/experiences.ts`, `app/resume/page.tsx`, and `data/about.ts` with the latest CV)

---

## 9. Technical Decisions & Known Issues

- **`ThemeContext` (`useSyncExternalStore`)**: Replaced `useState` + `useEffect` initialization with `useSyncExternalStore` for both `theme` (`localStorage` key `'theme'` + `storage` event) and `mounted` (`false` on server, `true` on client), plus a `useEffect` dedicated solely to toggling `.dark` on `document.documentElement`.
- **Webpack Production Build (`next build --webpack`)**: On this Windows + Node.js `v24.22.1` environment, Next.js `16.3.4` Turbopack reproducibly fails with `TurbopackInternalError: Failed to write app endpoint /page` while spawning the Node.js PostCSS worker for `app/globals.css`. Webpack compiles `app/globals.css` and `@tailwindcss/postcss` cleanly. Additionally, running builds inside the restricted Windows sandbox can hit transient `EPERM: operation not permitted, mkdir` under `.next/`; running `npm run build` outside the sandbox succeeds reliably.
- **Shared Component Audit Decisions**:
  - **Refactored**: `ClientShell.tsx` (eliminated per-mousemove React re-renders via `cursorRef` + `rAF` and tracked ripple timeouts for unmount cleanup), `TiltCard.tsx` (eliminated per-mousemove React re-renders via `cardRef`/`glareRef` + `rAF` and added zero-dimension guard), `ScrollReveal.tsx` (switched to `observer.disconnect()`), `TypewriterLoop.tsx` (replaced uncleaned nested `setTimeout` with a single-timer state transition).
  - **Left Unchanged**: `TypewriterTitle.tsx` (already cleans up both timers cleanly), `SectionBadge.tsx` (minimal stateless UI), `SpiderImage.tsx` (intentionally keeps `<img>` until dedicated image optimization phase), `SpiderTerminal.tsx` (clean command switch and modal lifecycle).
- **Remaining Lint Warnings**: 4 `@next/next/no-img-element` warnings (`1` in `app/components/SpiderImage.tsx`, `2` in `app/portfolio/page.tsx`, `1` in `app/certifications/page.tsx`).

---

## 10. Validation Results

Latest checks after Phase 02.4 (`d1d43ce`):

- **`npx tsc --noEmit`**: Passed (exit code `0`).
- **`npm run lint`**: Passed (exit code `0`, `0` errors, `3` pre-existing `@next/next/no-img-element` warnings).
- **`npm run build`**: Executed outside the restricted Windows sandbox after adding this documentation (see final verification report).

---

## 11. AI-Assisted Development Approach

AI tools have been used as development assistants for coding, refactoring, debugging, research, and documentation. The project owner provides the project direction, requirements, ideas, development flow, reviews, and technical decisions, and is responsible for understanding and validating the resulting implementation.

---

## 12. Remaining Roadmap

### Completed
- Phase 01 — SIFITE Portfolio Integration
- Phase 02.1 — Portfolio Data Separation
- Maintenance Task 01 — ThemeContext Lint Fix
- Phase 02.2 — Resume & Certifications Data Separation
- Phase 02.3 — About Page Data Separation
- Maintenance Task 02 — Stable Webpack Production Build
- JavaScript Certificate Verification URL Update
- Phase 02.4 — Shared Components Review & Refactoring

### In Progress
- Phase 02.5 — Project Handoff Documentation & Final Review

### Planned
- Classic Suit and Symbiote theme consistency review
- Animation optimization and `prefers-reduced-motion` support
- Accessibility and keyboard interaction audit (modal focus traps, Escape key handling, ARIA labels)
- Responsive design validation across mobile/tablet/desktop
- Next.js `<Image>` migration and resolution of the 3 `@next/next/no-img-element` warnings
- SEO and metadata improvements
- Updated CV PDF (`public/`)
- Authentic certificate images and project screenshots
- Owner verification of personal experience and certification details (dates/IDs)
- Final browser testing and deployment review

---

## 13. Instructions for Continuing the Project

- Work directly on `main` (do not create new branches unless explicitly requested by the owner).
- Make one commit per meaningful activity and never push to GitHub without explicit permission.
- Inspect `git status` before every activity and never discard unrelated changes.
- Preserve existing portfolio data unless approved; never invent personal achievements, dates, certificates, or project metrics.
- Prefer small, explainable changes and validate (`npx tsc --noEmit`, `npm run lint`, and `npm run build` outside the sandbox) before committing.
- Explain technical changes clearly to the owner after each phase.
- Any new AI assistant should read `AGENTS.md`, this `docs/README.md`, and inspect `git status` / `git log` before making changes.
