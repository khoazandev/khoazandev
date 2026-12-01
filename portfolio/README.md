# Khoa.dev Portfolio

Personal portfolio website for **Lê Văn Khoa**, built with **Next.js 16**, **React 19**, **TypeScript**, and **Framer Motion**. The site is configured as a fully static export (`11` prerendered pages) deployed to GitHub Pages.

## Features

- Responsive portfolio landing page with hero, career timeline, filterable projects, skills, education & awards, and contact sections.
- **Dedicated Project Case Study Pages** (`/projects/[slug]`) for all 8 projects featuring Overview (Challenge vs. Solution, KPI Metrics, Key Capabilities), Architecture (System Data Flow, Tech Stack & Rationale), and copy-ready Setup & Usage Guides.
- Bilingual **English / Vietnamese (`EN` / `VI`)** toggle persisted in `localStorage`.
- **Dark / Light** theme toggle persisted in `localStorage`.
- Bilingual `Ctrl/⌘ + K` command search overlay linking directly to sections and project case study pages.
- Floating local assistant widget with quick Q&A chips and keyword matching.
- Custom OpenGraph / Twitter Card preview (`public/og-image.png`) and branded SVG favicon (`public/favicon.svg`).
- Static export deployment through GitHub Actions and GitHub Pages.

## Tech Stack

- **Framework:** Next.js 16 App Router (`output: "export"`)
- **Runtime:** React 19
- **Language:** TypeScript 5
- **Animation:** Framer Motion 12
- **Icons:** React Icons
- **Deployment:** GitHub Pages

## Getting Started

Install dependencies:

```bash
npm ci
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000/khoazandev
```

## Available Scripts

```bash
npm run dev     # Start the local development server
npm run build   # Build and export the static site (11 pages)
npm run lint    # Run ESLint
```

After `npm run build`, the exported static files are written to `out/`.

## Project Structure

```text
portfolio/
├── app/
│   ├── components/
│   │   ├── CustomCursor.tsx       # Pointer-fine interactive cursor
│   │   ├── LiveChat.tsx           # Quick Q&A portfolio widget
│   │   ├── ParticleField.tsx      # Canvas particle background
│   │   ├── Preloader.tsx          # Initial load reveal
│   │   ├── ProjectDetailView.tsx  # Full-page case study layout
│   │   ├── SearchOverlay.tsx      # Bilingual Cmd/Ctrl+K search
│   │   ├── ThemeProvider.tsx      # Persistent dark/light theme
│   │   └── TiltCard.tsx           # 3D tilt hover wrapper
│   ├── data/
│   │   └── projectDetails.ts      # Bilingual case studies for 8 projects
│   ├── projects/[slug]/
│   │   └── page.tsx               # SSG route for /projects/<slug>
│   ├── globals.css                # Global styles and theme tokens
│   ├── i18n.ts                    # EN/VI translation dictionary
│   ├── layout.tsx                 # Root layout, OG metadata & locale store
│   └── page.tsx                   # Main portfolio landing page
├── public/
│   ├── avatar.jpg
│   ├── CV_LeVanKhoa.pdf           # English CV
│   ├── CV_LeVanKhoa_VI.pdf        # Vietnamese CV
│   ├── favicon.svg                # Branded site icon
│   ├── og-image.png               # 1200x630 OpenGraph social card
│   ├── project-ielts.png
│   └── project-smarthire.png
├── next.config.ts                 # Static export and GitHub Pages config
└── package.json
```

## Deployment

The app is configured for static export:

```ts
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/khoazandev",
  images: {
    unoptimized: true,
  },
};
```

On pushes to `main`, `../.github/workflows/nextjs.yml` installs dependencies, builds the app from the `portfolio/` directory, uploads `portfolio/out`, and deploys it to GitHub Pages.

## Notes

- Public asset references include the `/khoazandev` base path for GitHub Pages.
- Internal navigation uses `next/link` without prefixing `/khoazandev` manually (handled by `basePath`).
- Contact messages are sent through a `mailto:` link, so no backend service is required.
