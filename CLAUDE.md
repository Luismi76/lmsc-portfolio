# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio and educational platform at **lmsc.es**, built with Astro 5, Tailwind CSS, and TypeScript. Uses a Brutalist design aesthetic (hard borders, offset shadows, no border-radius, high contrast). Content is managed through Decap CMS (git-gateway backend) and Astro Content Collections.

## Commands

- `npm run dev` — Start dev server (localhost:4321)
- `npm run build` — Production build to `./dist/`
- `npm run preview` — Preview production build locally
- `npm run test` — Run tests with Vitest

## Architecture

**Rendering**: Hybrid — static pages are prerendered, API routes run as Vercel serverless functions.

**Content Collections** (`src/content/config.ts`): Three collections validated with Zod schemas:
- `proyectos` — Portfolio projects (title, excerpt, tech[], image, demo/repo URLs, status: online|offline)
- `blog` — Blog posts (title, excerpt, pubDate, tags[], cover, draft flag)
- `cursos` — Courses (title, resumen, duracion, nivel, requisitos[])

Content lives in `src/content/{collection}/` as markdown files.

**Pages** (`src/pages/`): File-based routing. Dynamic routes `[slug].astro` use `getStaticPaths()` to generate pages from content collections. Blog filters out drafts.

**Layout**: Single `BaseLayout.astro` wraps all pages. Provides slots for `nav`, `footer`, and default content. Includes inline theme-detection script to prevent flash, OG/Twitter meta tags, and a toast notification system.

**API**: `src/pages/api/contact.js` — POST endpoint for contact form using Resend. Requires `RESEND_API_KEY` env var. Uses honeypot field for bot prevention. This route has `prerender = false`.

**CMS**: Decap CMS config at `public/admin/config.yml`. Admin UI at `/admin` (rewritten by Vite middleware in `astro.config.mjs`). Local backend enabled for development.

## Styling

Tailwind with class-based dark mode. Theme colors use HSL CSS custom properties defined in `src/styles/globals.css`. Key custom utility classes:
- `.brutal-border`, `.brutal-shadow`, `.brutal-card`, `.brutal-btn`, `.brutal-btn-secondary`, `.brutal-content`

All styling follows the Brutalist design system: 2-4px solid borders, hard offset shadows (no blur), zero border-radius, bold contrast.

## Path Alias

`@` maps to `./src` (configured in tsconfig.json).

## Language

Site content and UI are in **Spanish**.
