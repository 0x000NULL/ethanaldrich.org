# ethanaldrich.org

[![Test Suite](https://github.com/0x000NULL/ethanaldrich.org/actions/workflows/test.yml/badge.svg)](https://github.com/0x000NULL/ethanaldrich.org/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[ethanaldrich.org](https://ethanaldrich.org)

![The subway map: four coloured lines of stations, with an identity card and a departure board of recent posts](docs/screenshot.jpg)

My personal site. It's an interactive subway map in the style of the Tokyo Metro map. Education, career, projects and side interests are the lines, and milestones and case studies are the stations. The trains show what's "now serving" (in progress) and the service alerts are announcements. You can click a station to read its case study, pan and zoom the map, or use the keyboard.

It's built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and Zustand. The map is inline SVG that I wrote by hand, with a geometry layer that doesn't touch the DOM. There are no charting or animation libraries.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server (localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start the production server (`PORT` env, default 3000) |
| `npm run lint` | ESLint |
| `npm run test` / `test:run` | Vitest (watch / single run) |
| `npm run test:coverage` | Coverage report (90% gate) |
| `npm run test:e2e` | Playwright E2E |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build:resume` | Regenerate `public/resume.pdf` from `resume/resume.html` |

## How it works

The code is in layers, from the bottom up:

1. Data (`src/data/subway/`): the config for lines, stations, transfers, trains and alerts. Everything else reads from it. A `validateConfig()` check enforces octolinear (0/45/90°) geometry and clean interchanges.
2. Geometry and logic (`src/lib/subway/`): octolinear path math, pan/zoom transforms and the train animation reducer. None of it touches the DOM and it's all unit tested. It doesn't use SVG `getPointAtLength`, so server rendering is deterministic.
3. Render (`src/components/subway/`): inline SVG for the lines, roundel stations, peanut interchanges and trains.
4. Interaction (`src/hooks/`): drag-pan and wheel-zoom, station panels, and a roving-tabindex map for screen readers.
5. Simulation: animated trains, service alerts and a "Now Departing" board of recent posts. All of it respects reduced motion.

Every blog post and station also gets a statically generated page that crawlers can read and you can link to (`/blog/<slug>`, `/station/<code>`, and `/?station=<code>` to open it on the map).

The blog reads MDX from `src/content/blog/`. Station case studies read MDX from `src/content/stations/`.

## Deployment

It deploys to DigitalOcean App Platform (`.do/app.yaml`) on every push to `main`. CI (`.github/workflows/test.yml`) runs unit tests with coverage, Playwright E2E, lint, typecheck, build and `npm audit` on Node 20. Production dependencies have to stay free of high and critical advisories for the build to pass. Dependabot watches npm and the Actions.

See [`SECURITY.md`](./SECURITY.md) for how to report a vulnerability.
