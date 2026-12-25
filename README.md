# Portfolio

Personal software engineering portfolio built with Astro and TypeScript.

This repository contains the static-first foundation for Duncan De Vlaminck's
software engineering portfolio. The site includes Home, Work, project, About and
Contact pages, two interactive planning demos, SEO
metadata, structured data, accessibility checks, cross-browser smoke tests, and
Cloudflare Pages deployment documentation.

## Tech Stack

- **Astro 6** provides the static site framework and file-based routing from
  `src/pages/`.
- **TypeScript** uses Astro's strict configuration so components and content can
  grow with type checking from the start.
- **Bun 1.3.9** is the package manager and script runner for local development
  and CI installs.
- **Biome** handles formatting and linting with a single project configuration.
- **Playwright** runs cross-browser smoke coverage across Chromium, Firefox,
  and WebKit desktop and mobile-sized viewports.
- **Lighthouse** powers repeatable accessibility and performance audits for the
  generated static routes.
- **GitHub Actions** validates pull requests and pushes to `main` by installing
  dependencies, running CI checks, building the site, and running the launch
  quality gates.
- **Static output** is configured in `astro.config.mjs`, keeping the site simple
  to host on static platforms.

## Local Setup

Use Node.js `>=22.12.0` and Bun `1.3.9`.

```sh
bun install
bun run dev
```

The development server runs from the repository root. Astro prints the local
URL in the terminal after `bun run dev` starts.

Coding agents use the skills listed in `apm.yml`. To install them, get the
[APM CLI](https://microsoft.github.io/apm/getting-started/installation/) and run:

```sh
apm install --frozen
```

## Project Structure

```text
/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── demos/
│   ├── i18n/
│   ├── layouts/
│   ├── pages/
│   └── styles/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

Astro exposes routes from `src/pages/`. Shared page shells belong in
`src/layouts/`, reusable UI belongs in `src/components/`, global styles belong
in `src/styles/`, and the planning demos live in `src/demos/planning/`. Each project
has its own page in `src/pages/[...locale]/projects/`, with its links and tech stack in
`src/data/projects.ts`.

## Languages

English is at `/`, Dutch at `/nl/` and French at `/fr/`. One set of pages in
`src/pages/[...locale]/` renders all three, with copy from `src/i18n/en.ts`, `nl.ts` and
`fr.ts`. The type of `en.ts` applies to the other two, so the build fails when a
translation is missing. Each language has its own CV in `public/cv/`, listed in
`src/data/cv.ts`. Change all three when the CV changes.

To add a language, add a copy file, list it in `src/i18n/index.ts` and `astro.config.mjs`,
add its home page to the script budgets in `scripts/performance-audit.mjs` and its folder to
`scripts/validate-json-ld.mjs`, and make a sharing image.

## Development Commands

Run commands from the repository root:

| Command                            | Action                                                |
|:---------------------------------- |:------------------------------------------------------|
| `bun install`                      | Install dependencies                                  |
| `bun run dev`                      | Start the local Astro development server              |
| `bun run check`                    | Type-check Astro and TypeScript files                 |
| `bun run lint`                     | Lint the project with Biome                           |
| `bun run format`                   | Format the project with Biome                         |
| `bun run format:check`             | Check Biome formatting without writing                |
| `bun run check:ci`                 | Run Biome CI checks and Astro type checks             |
| `bun run build`                    | Type-check and build the static site                  |
| `bun run validate:structured-data` | Validate JSON-LD in generated HTML                    |
| `bun run test:cross-browser`       | Build and run the Playwright cross-browser smoke gate |
| `bun run audit:accessibility`      | Build and run Lighthouse accessibility audits         |
| `bun run audit:performance`        | Build and run Lighthouse performance audits           |
| `bun run audit:performance:ci`     | Run the performance audit against an existing build   |
| `bun run preview`                  | Preview the built site locally                        |

## Deployment

The site deploys from `main` to Cloudflare Pages as a static Astro build. The
Pages project uses `bun install --frozen-lockfile && bun run build` as the build
command and `dist` as the build output directory. Deployment settings and
verification steps are documented in [`docs/deployment.md`](docs/deployment.md).

## Architecture Notes

- Static output is configured explicitly in `astro.config.mjs`.
- TypeScript uses Astro's strict configuration.
- Visual foundations are documented in [`docs/design-system.md`](docs/design-system.md).
- SEO metadata and JSON-LD structured data are generated from shared profile
  and project content.
- The repository currently has no blog, CMS, backend, authentication, or
  deployment adapter. Cloudflare adds its Web Analytics script to the
  production domain, so the repository has no analytics code.
- Documentation should stay useful for both humans and coding agents. Rules for
  coding agents are in [`AGENTS.md`](AGENTS.md).
- Do not include private client, employer-sensitive, or non-public project
  details in this repository documentation.
