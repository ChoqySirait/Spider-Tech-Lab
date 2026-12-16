<p align="center">
  <img src="public/LogoChoqy.png" alt="Spider-Tech Lab Logo" width="240" />
</p>

# Spider-Tech Lab

**Personal Web Portfolio — Choqy Pananda Sirait**

A personal web portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS. Designed with a Spider-Man-inspired visual identity featuring switchable **Classic Suit** (crimson and navy) and **Symbiote** (monochrome dark) themes, the interactive pixel-spider mascot **Choukii**, centralized portfolio data modules, SEO structured data, and accessible UI components.

---

## Quick Navigation

- **Live Portfolio**: [portfolio-sdrhana.vercel.app](https://portfolio-sdrhana.vercel.app)
- **GitHub**: [github.com/ChoqySirait](https://github.com/ChoqySirait)
- **LinkedIn**: [linkedin.com/in/choqypanandasirait](https://www.linkedin.com/in/choqypanandasirait)
- **Resume PDF**: [CV_Choqy_Pananda_Sirait.pdf](public/CV_Choqy_Pananda_Sirait.pdf)
- **Contact**: [WhatsApp](https://wa.me/6282175305291) · `choqypenandasirait@gmail.com`

---

## About the Project

**Spider-Tech Lab** is the personal portfolio of **Choqy Pananda Sirait**, an Information Systems student at **Del Institute of Technology (IT Del)**. It presents coursework and personal software projects, campus organization experience, technical skills, and verified certificates, with static portfolio data separated from UI components.

---

## Website Features

- **Flash-Free Dual Themes (Classic Suit & Symbiote)**: Persistent light/dark theme switching via `ThemeContext` (`useSyncExternalStore` + `useLayoutEffect` + `localStorage`), paired with a synchronous inline `<head>` script and `suppressHydrationWarning` so saved themes apply before first paint without flicker.
- **Choukii — Interactive Pixel Spider Mascot**: Custom pixel-art spider (`app/components/spider/` + `lib/spiderBuddy.ts`) with pendulum/thread physics, safe-zone gutter positioning so it stays off page text, poke/drag/sleep/theme-swap reactions, contextual hover/focus hints via `data-spider-say`, peeking spiders on homepage `Current Focus` cards, and terminal commands (`spider`, `spider spin`, `spider hide`, `spider show`).
- **Theme-Aware Spider Logo & Sticky Navbar**: Responsive navbar using `overflow-x: clip` for reliable sticky positioning and `public/LogoChoqy.png` with CSS alpha-masking (`#C71936` in Classic Suit, `#E7E9EF` in Symbiote).
- **Filterable Animated Portfolio Grid & Detail Modal**: Responsive 1/2/3-column project grid with category filters (`All`, `Cybersecurity & AI`, `UI/UX & Product Design`, `Fullstack & Systems`), per-category counts, `aria-pressed` states, staggered entrance animations, and accessible project detail modals.
- **Homepage & Current Focus**: Clear hero calls to action (`Explore Projects`, `Download CV`, `Contact Me`) and a 4-card `Current Focus` section with peeking spiders (`PeekCard`).
- **Vertical Experience Timeline & CV Download**: Single-thread vertical timeline on `/resume` with pixel nodes, pulsing `Current` role indicators, and a direct `Download Full CV` action.
- **Verified Certifications Grid & Preview Modal**: 3 verified credentials (`JavaScript Programming Certification`, `Student Leadership Program`, `Artificial Intelligence & Christian Faith Seminar`) with an accessible in-page certificate preview modal (`View Certificate`) and external verification links (`Verify Credential`).
- **Direct WhatsApp & Email Contact**: Centralized contact helper routing primary contact actions and form submissions to WhatsApp, alongside one-click email copying and homepage email access.
- **Interactive Portfolio Console (`[>_]` & `Ctrl + K`)**: SpiderTerminal with global `Ctrl + K` / `⌘ + K` toggle and backtick (`` ` ``) shortcut (ignored inside editable fields), whitelisted commands (`help`, `whoami`, `skills`, `projects`, `experience`, `education`, `resume`, `contact`, `github`, `theme`, `theme toggle`, `spider`, `spider spin`, `spider hide`, `spider show`, `clear`, `exit`), clickable quick commands, in-session history (`↑`/`↓`), and `Tab` autocomplete.
- **SEO & Themed 404 Page**: Dynamic `SITE_URL` resolution (`NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `http://localhost:3000`), `metadataBase`, `/sitemap.xml`, `/robots.txt` with `Sitemap:` directive, schema.org `Person` JSON-LD, dynamic 1200×630 Open Graph image, and a themed Choukii 404 page (`app/not-found.tsx`).
- **Accessibility & Motion Preferences**: Skip-to-content link, scroll-aware Back to Top button, dialog focus traps, and `prefers-reduced-motion` support across all animations.

---

## Screenshots and Visual Preview

Verified production UI screenshots are not yet included in the repository and will be added once captured from the live deployment.

---

## Technology Stack

Verified against `package.json`:

| Technology | Version | Role |
| :--- | :--- | :--- |
| **Next.js** | `16.3.4` | App Router framework, metadata API, sitemap/robots, image optimization |
| **React** | `19.2.8` | UI library |
| **TypeScript** | `^5` | Static typing across pages, components, and data |
| **Tailwind CSS** | `^4` (`4.3.3`) | Utility-first styling (`@tailwindcss/postcss`) |
| **ESLint** | `^9` | Linting with `eslint-config-next` (`16.3.4`) |

---

## Project Structure

```text
Spider-Tech-Lab/
├── app/
│   ├── about/             # About page & academic profile
│   ├── certifications/    # Verified certifications grid (3 entries) & preview modal
│   ├── components/        # Shared UI components (ClientShell, Footer, BackToTop, SpiderTerminal, TiltCard, spider/*)
│   ├── contact/           # WhatsApp contact form & email copy card
│   ├── context/           # ThemeContext provider (flash-free useLayoutEffect sync)
│   ├── portfolio/         # Filterable animated project grid & detail modal
│   ├── resume/            # Vertical experience timeline & Download Full CV
│   ├── layout.tsx         # Root layout, inline theme init script, metadataBase & Person JSON-LD
│   ├── not-found.tsx      # Themed Choukii 404 page
│   ├── opengraph-image.tsx# Dynamic 1200x630 Open Graph social preview
│   ├── robots.ts          # Search engine crawl rules + sitemap reference
│   ├── sitemap.ts         # Dynamic XML sitemap for all public routes
│   └── page.tsx           # Homepage hero & Current Focus PeekCards
├── data/                  # Centralized portfolio content modules
├── types/                 # TypeScript interfaces for portfolio content
├── lib/                   # Shared utilities (contact.ts, site.ts, spiderBuddy.ts, usePrefersReducedMotion.ts)
├── public/                # Static assets (logo, project images, CV PDF, certificates)
└── docs/                  # Internal engineering handoff documentation
```

---

## Getting Started

### Prerequisites

- **Node.js** (tested on `v24.22.1`)
- **npm** (tested on `11.19.1`)
- **Git**

### Environment Variables (Optional)

- `NEXT_PUBLIC_SITE_URL`: Overrides the canonical origin used for `metadataBase`, `/sitemap.xml`, `/robots.txt`, and `Person` JSON-LD (e.g. `https://example.com`). When omitted on Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically; locally it falls back to `http://localhost:3000`.

### Installation & Local Development

```bash
git clone https://github.com/ChoqySirait/Spider-Tech-Lab.git
cd Spider-Tech-Lab
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Validation Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `next dev` | Starts the local Next.js development server |
| `build` | `next build --webpack` | Builds the production bundle using Webpack |
| `start` | `next start` | Runs the compiled production server |
| `lint` | `eslint` | Runs ESLint across the repository |

---

## Portfolio Content

Static content is separated from page components into typed modules:

- **Projects & Categories**: `data/projects.ts` (`types/portfolio.ts`)
- **Experience & Leadership**: `data/experiences.ts` (`types/resume.ts`)
- **Certifications**: `data/certifications.ts` (`types/certifications.ts`)
- **About & Skills**: `data/about.ts` (`types/about.ts`)

---

## AI-Assisted Development Disclosure

AI tools were used as development assistants for implementation, debugging, refactoring, and documentation. Project direction, feature requirements, ideas, development flow, review, and validation were guided by the project owner.

---

## Author & Contact

**Choqy Pananda Sirait**

- **WhatsApp**: [Chat on WhatsApp](https://wa.me/6282175305291)
- **Email**: `choqypenandasirait@gmail.com`
- **GitHub**: [github.com/ChoqySirait](https://github.com/ChoqySirait)
- **LinkedIn**: [linkedin.com/in/choqypanandasirait](https://www.linkedin.com/in/choqypanandasirait)
