# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Paul Bernard's personal developer portfolio — a static marketing site built with **Astro 5** + **Tailwind CSS v4**, output as static HTML/CSS and served by nginx in Docker. Designed to deploy on **Dokploy** via the bundled `Dockerfile`.

## Commands

```bash
npm install        # install deps
npm run dev        # dev server at http://localhost:4321
npm run build      # static build → ./dist
npm run preview    # serve the production build locally
```

There is no test suite or linter configured. Verify changes by building and viewing in a browser.

## Architecture

- **Content is decoupled from presentation.** All copy, links, projects, tags, and the tech stack live in `src/data/site.ts` as typed `const` objects. Components import from it and render — so routine content edits touch only that one file, never the components.
- **Pages compose components.** `src/pages/index.astro` is the single page; it stacks `Hero`, `About`, `Work`, `Strengths`, `Experience`, `Stack` and `Contact` inside `src/layouts/Layout.astro`. `Logo.astro` renders a project logo on a small tile.
- **Design tokens live in `src/styles/global.css`** under Tailwind v4's `@theme` block. Neutrals carry a trace of violet and there is one accent. Reusable `@layer components` classes (`.section`, `.split`, `.btn`, `.link`, `.tech`) build on them. Re-theme by editing tokens, not individual components.
- **Images go through `astro:assets`.** Source files in `src/assets/` (portrait) and `src/assets/logos/` are rendered with `<Image>`. Logo keys in `site.ts` map to imports in `Logo.astro`.
- **Fonts are self-hosted** through Fontsource (Mona Sans, JetBrains Mono), imported in `Layout.astro`.

## Design

- The idea: show how the work flows. Each main project has a one-line `flow` in `site.ts`, the real path through that system. Everything else stays quiet.
- The accent is only for actions, links, the arrows in a flow and the headline highlight. No gradients, glows, glass or chips.
- Group with space, then a hairline. Avoid cards.
- Mono type is only for technology names and flows.
- Keep project descriptions to three short sentences at most.
- Engineering strengths describe what an employer gains, without naming technologies.

## Conventions / gotchas

- **Responsive grids must declare an explicit base column** (e.g. `grid-cols-1 md:grid-cols-3`). A bare `grid` with only a `sm:`/`lg:` column definition falls back to an implicit auto-sized column that can overflow the container on mobile. `html, body { overflow-x: clip }` in `global.css` is a backstop, not a substitute.
- Set the production domain in `astro.config.mjs` (`site:`) — it drives canonical and Open Graph URLs, `robots.txt` and `sitemap.xml`.
- A new page needs its path added in `src/pages/sitemap.xml.ts`. Structured data about Paul is built in `Layout.astro` from `site.ts`.
- `public/social-card.jpg` (link previews) is a picture of the headline and photo, so redo it when either changes.

## Deployment (Dokploy)

`Dockerfile` is multi-stage: `node:22-alpine` builds the static site, `nginx:1.27-alpine` serves `/dist` using `nginx.conf` (gzip, asset caching, security headers, port 80). In Dokploy use build type **Dockerfile**, exposed **port 80**, add a domain for auto-HTTPS. No env vars or runtime services. See `README.md` for full steps.

- `portfolio-base.html` is the original single-file prototype, kept for reference only; excluded from the Docker build via `.dockerignore`.
