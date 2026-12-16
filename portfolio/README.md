# Khoa.dev Portfolio

Static-exported, bilingual (`EN`/`VI`) developer portfolio and engineering case-study site for **Lê Văn Khoa** (`khoazandev`), built with Next.js 16 App Router, React 19, TypeScript, and Framer Motion.

[![Deploy Next.js site to Pages](https://github.com/khoazandev/khoazandev/actions/workflows/nextjs.yml/badge.svg)](https://github.com/khoazandev/khoazandev/actions/workflows/nextjs.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19.2-20232A?logo=react&logoColor=61DAFB)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

## Live Demo

- **Production (GitHub Pages):** [https://khoazandev.github.io/khoazandev/](https://khoazandev.github.io/khoazandev/)

## Preview

![Portfolio OpenGraph preview](./public/og-image.png)

<!-- TODO: add full-page desktop/mobile screenshots of the homepage and a /projects/<slug> case study -->

## Key Features

- **Portfolio Landing Page (`app/page.tsx`):** Hero, work experience timeline, tech-filterable projects grid (`PROJECT_FILTER_TECHS`), skills matrix, education & awards, and a client-side `mailto:` contact section.
- **Static Case-Study Pages (`app/projects/[slug]/page.tsx`):** Dedicated SSG pages (`dynamicParams = false`) for 9 projects with Overview (Challenge/Solution, KPI metrics, capabilities), Architecture (data flow, tech stack & rationale, engineering highlights), and copyable Setup & Walkthrough sections. Public repos link to GitHub; private repos display a non-linked **Private Repository** badge.
- **Bilingual `EN` / `VI` & Dark / Light Theme:** Persisted via `localStorage` with cross-tab synchronization (`useSyncExternalStore`) and safe in-memory fallback when storage is restricted.
- **Interactive Navigation & UX:** Bilingual, accent-insensitive `Ctrl/⌘ + K` command search (`SearchOverlay.tsx` + `lib/search.ts`) across both the landing page and case studies, floating local Q&A widget (`LiveChat.tsx`), reduced-motion-aware session-once preloader (`Preloader.tsx`), canvas `ParticleField`, `TiltCard`, custom glassmorphic `404` (`app/not-found.tsx`), and pointer-fine `CustomCursor`.
- **Per-Route Social Metadata & SEO:** Root and per-project OpenGraph / Twitter Card tags + canonical links generated statically from `app/lib/metadata.ts`, paired with `trailingSlash: true`, `app/robots.ts`, and `app/sitemap.ts`.

## Architecture

```mermaid
flowchart TB
    subgraph Data["Single Source of Truth"]
        PD["app/data/projectDetails.ts<br/>9 Projects · Filters · Slugs"]
        I18N["app/i18n.ts<br/>EN / VI Dictionary"]
        META["app/lib/metadata.ts<br/>Root & Per-Project OG/Twitter"]
    end

    subgraph App["Next.js 16 App Router (output: 'export', basePath: '/khoazandev')"]
        LAYOUT["app/layout.tsx<br/>THEME_INIT_SCRIPT · ThemeProvider · LocaleProvider"]
        HOME["app/page.tsx<br/>Landing · Filterable Projects · SearchOverlay · LiveChat"]
        SLUG["app/projects/[slug]/page.tsx<br/>generateStaticParams · ProjectDetailView"]
    end

    subgraph CICD["GitHub Actions (.github/workflows/nextjs.yml)"]
        VERIFY["build job (contents:read, pages:read)<br/>npm ci → lint → node:test → next build"]
        OUT["portfolio/out/ static artifact"]
        DEPLOY["deploy job (pages:write, id-token:write)<br/>GitHub Pages"]
    end

    PD --> HOME
    PD --> SLUG
    PD --> META
    I18N --> LAYOUT
    META --> LAYOUT
    META --> SLUG
    LAYOUT --> HOME
    LAYOUT --> SLUG
    App --> VERIFY --> OUT --> DEPLOY
```

### Directory Layout

```text
portfolio/
├── app/
│   ├── components/
│   │   ├── CustomCursor.tsx       # Pointer-fine interactive cursor
│   │   ├── LiveChat.tsx           # Local quick Q&A portfolio widget
│   │   ├── LocaleProvider.tsx     # EN/VI external store + <html lang> sync
│   │   ├── ParticleField.tsx      # Canvas background particles
│   │   ├── Preloader.tsx          # Reduced-motion & session-once intro
│   │   ├── ProjectDetailView.tsx  # Full-page case study layout
│   │   ├── SearchOverlay.tsx      # Bilingual Cmd/Ctrl+K command palette
│   │   ├── ThemeProvider.tsx      # Dark/Light external store + meta theme-color
│   │   └── TiltCard.tsx           # 3D hover tilt container
│   ├── data/
│   │   └── projectDetails.ts      # Single source of truth for all 9 projects
│   ├── lib/
│   │   ├── metadata.ts            # Static OG/Twitter & canonical metadata builders
│   │   ├── preloader.ts           # Preloader display & session gating logic
│   │   ├── search.ts              # Bilingual, accent-insensitive command search index
│   │   └── theme.ts               # Theme parser & inline head FOUC script
│   ├── projects/[slug]/page.tsx   # SSG route (generateStaticParams)
│   ├── globals.css                # Theme tokens and responsive styles
│   ├── i18n.ts                    # EN/VI translations and context hook
│   ├── layout.tsx                 # Root layout, fonts, head scripts & providers
│   ├── not-found.tsx              # Custom bilingual glassmorphic 404 page
│   ├── page.tsx                   # Main portfolio page
│   ├── robots.ts                  # Static robots.txt generator
│   └── sitemap.ts                 # Static sitemap.xml generator
├── public/                        # Static images, SVG favicon & EN/VI PDF CVs
├── tests/
│   └── portfolio.test.mjs         # Built-in node:test unit & security suite
├── eslint.config.mjs              # ESLint 9 + eslint-config-next rules
├── next.config.ts                 # Static export & /khoazandev basePath
└── package.json
```

## Tech Stack

- **Framework & Runtime:** Next.js `16.5.1` (App Router, `output: "export"`, `trailingSlash: true`), React `19.3.1`, TypeScript `5`
- **UI & Animation:** Framer Motion `12.37.0`, `react-icons` `5.7.0`, custom CSS tokens (`app/globals.css`), `next/font/google` (`Space_Grotesk`, `JetBrains_Mono`)
- **Quality & Testing:** ESLint `9` (`eslint-config-next/core-web-vitals` & `typescript`), Node.js built-in `node:test` + `typescript` transpiler
- **CI/CD & Hosting:** GitHub Actions (Node 22), Dependabot (`.github/dependabot.yml`), GitHub Pages

## Technical Highlights & Trade-offs

1. **Zero-FOUC Theme Hydration & Storage-Safe External Stores:** `app/lib/theme.ts` injects a synchronous inline script (`THEME_INIT_SCRIPT`) in `<head>` before React hydrates so light-mode visitors never see a dark flash; `ThemeProvider` and `LocaleProvider` use React 19 `useSyncExternalStore` with `try/catch` in-memory fallbacks so private/sandboxed browsers never crash on blocked `localStorage`.
2. **Single Source of Truth for Static Export:** Project cards, tech-filter pills, `Cmd/Ctrl+K` search results, `/projects/[slug]` SSG pages, and per-project OpenGraph tags all read from `app/data/projectDetails.ts` (`dynamicParams = false`), preventing data drift between landing and detail views and avoiding any backend runtime.
3. **Motion & Repeat-Visit Restraint:** `app/lib/preloader.ts` automatically bypasses the 320 ms preloader when `prefers-reduced-motion` is enabled or after the first load in a browser session (`sessionStorage`), preserving fast back-navigation between case studies and the homepage.
4. **Hardened CI/CD Supply Chain & Least Privilege:** Both `.github/workflows/nextjs.yml` and `.github/workflows/readme-stats.yml` pin every remote GitHub Action to a full 40-character commit SHA, declare top-level `permissions: {}`, isolate read-only `build`/`generate` jobs from write-scoped `deploy`/`commit` jobs, and validate generated profile SVGs against XSS payloads (`<script`, `onload=`, `javascript:`, `<foreignObject`, `on*=`) before committing.
5. **Zero-Dependency Test Harness:** `tests/portfolio.test.mjs` runs directly on Node's built-in `node:test` + `node:vm` + the project's `typescript` compiler to verify inline FOUC script execution, preloader gating, project data & private-repo link hygiene, 100% EN/VI i18n parity, profile SVG safety, and CI workflow hardening without adding a separate test framework.

## Local Development

No environment variables or backend services are required (the site exports statically and contact actions use `mailto:`).

```bash
cd portfolio
npm ci
npm run dev
```

Open [http://localhost:3000/khoazandev](http://localhost:3000/khoazandev) (configured via `basePath: "/khoazandev"` in `next.config.ts`).

To produce the static export in `portfolio/out/`:

```bash
npm run build
```

## Testing & Quality

Run all checks from `portfolio/`:

```bash
npm run lint   # ESLint (Core Web Vitals + TypeScript rules)
npm test       # Node test suite (tests/portfolio.test.mjs)
npm run build  # TypeScript check + Next.js static export
```
