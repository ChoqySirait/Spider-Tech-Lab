<p align="center">
  <img src="public/LogoChoqy.png" alt="Spider-Tech Lab Logo" width="240" />
</p>

# Spider-Tech Lab

**Personal Web Portfolio — Choqy Pananda Sirait**

A personal web portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS. Designed with a Spider-Man-inspired visual identity featuring switchable **Classic Suit** (crimson and navy) and **Symbiote** (monochrome dark) themes, centralized portfolio data modules, and interactive UI components.

---

## Quick Navigation

- **Live Portfolio**: [portfolio-sdrhana.vercel.app](https://portfolio-sdrhana.vercel.app)
- **GitHub**: [github.com/ChoqySirait](https://github.com/ChoqySirait)
- **LinkedIn**: [linkedin.com/in/choqypanandasirait](https://www.linkedin.com/in/choqypanandasirait)
- **Resume PDF**: [CV_Choqy_Pananda_Sirait.pdf](public/CV_Choqy_Pananda_Sirait.pdf)
- **Contact**: [WhatsApp](https://wa.me/6282175305291) · `choqypenandasirait@gmail.com`

---

## About the Project

**Spider-Tech Lab** showcases the academic background, software engineering projects, leadership experience, and technical credentials of **Choqy Pananda Sirait**, an Information Systems student at Institut Teknologi Del (IT Del). The site balances a distinctive themed presentation with clean separation between static content modules and UI rendering components.

---

## Website Features

- **Classic Suit & Symbiote Dual Themes**: Persistent light/dark theme switching via `ThemeContext` (`useSyncExternalStore` + `localStorage`).
- **Theme-Aware Spider Logo**: Responsive navbar brand using `public/LogoChoqy.png` with CSS alpha-masking (`#C71936` in Classic Suit, `#E7E9EF` in Symbiote).
- **Portfolio Carousel & Detail Modal**: Category-filtered project showcase (`All`, `Cybersecurity & AI`, `UI/UX & Product Design`, `Fullstack & Systems`) with accessible project detail modals and external repository/prototype links.
- **Homepage & Current Focus**: Clear hero calls to action (`Explore Projects`, `Download CV`, `Contact Me`) and a `Current Focus` section highlighting active learning areas.
- **Resume & Experience Timeline**: Horizontal card carousel for organizational leadership and mentoring experience.
- **Certifications Grid & Preview Modal**: Responsive 1/2/3-column grid with an accessible in-page certificate preview modal (`View Certificate`) and external verification links (`Verify Credential`).
- **Direct WhatsApp & Email Contact**: Centralized contact helper routing primary contact actions and form submissions to WhatsApp, alongside one-click email copying and homepage email access.
- **Interactive Portfolio Console (`[>_]`)**: SpiderTerminal v3 with whitelisted commands (`help`, `whoami`, `skills`, `projects`, `experience`, `education`, `resume`, `contact`, `github`, `theme`, `theme toggle`, `clear`, `exit`), clickable quick commands, in-session command history (`↑`/`↓`), and `Tab` autocomplete.
- **Global Navigation & Accessibility**: Sticky navbar, global footer, skip-to-content link, scroll-aware Back to Top button, and `prefers-reduced-motion` support across animations.

---

## Screenshots and Visual Preview

Verified production UI screenshots are not yet included in the repository and will be added once captured from the live deployment.

---

## Technology Stack

Verified against `package.json`:

| Technology | Version | Role |
| :--- | :--- | :--- |
| **Next.js** | `16.3.4` | App Router framework, metadata API, image optimization |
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
│   ├── certifications/    # Certifications grid & accessible preview modal
│   ├── components/        # Reusable UI components (ClientShell, Footer, BackToTop, SpiderTerminal, TiltCard, etc.)
│   ├── contact/           # WhatsApp contact form & email copy card
│   ├── context/           # ThemeContext provider
│   ├── portfolio/         # Project carousel & detail modal
│   ├── resume/            # Experience & leadership carousel
│   ├── layout.tsx         # Root layout & global SEO metadata
│   ├── opengraph-image.tsx# Dynamic 1200x630 Open Graph social preview
│   ├── robots.ts          # Search engine indexing rules
│   └── page.tsx           # Homepage hero section
├── data/                  # Centralized portfolio content modules
├── types/                 # TypeScript interfaces for portfolio content
├── lib/                   # Shared utilities (WhatsApp & email contact helpers)
├── public/                # Static assets (logo, project images, CV PDF, certificates)
└── docs/                  # Internal engineering handoff documentation
```

---

## Getting Started

### Prerequisites

- **Node.js** (tested on `v24.22.1`)
- **npm** (tested on `11.19.1`)
- **Git**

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
