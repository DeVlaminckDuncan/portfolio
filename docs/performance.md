# Performance

The site is static. Pages load one small script that prefetches internal links. The
home page also loads the planning demos, and pages with Optimus screenshots have a
few inline lines that open the larger view. Production builds may include the
approved Cloudflare Web Analytics beacon when
`PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` is configured in Cloudflare Pages.

## Baseline

Measured with Lighthouse 13 against Astro preview output from `bun run build`.

| Route | Performance | LCP | TBT | CLS | Script | Total size |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- |
| `/` | 99 | 2.0 s | 0 ms | 0 | 7.3 kB | 204 KiB |
| `/projects/` | 100 | 1.9 s | 0 ms | 0 | 1.4 kB | 170 KiB |
| `/projects/optimus-erp-platform/` | 100 | 1.7 s | 0 ms | 0 | 1.4 kB | 127 KiB |
| `/about/` | 99 | 2.0 s | 0 ms | 0 | 1.4 kB | 151 KiB |

## Audit Command

Run the repeatable performance audit from the repository root:

```sh
bun run audit:performance
```

The command builds the site, starts `astro preview`, audits every generated
`dist/**/index.html` route with Lighthouse, and writes JSON reports to
`.lighthouse/`.

CI runs the same budget audit against the `dist/` directory created by the
earlier build step:

```sh
bun run audit:performance:ci
```

Use this CI-only variant only after `bun run build` has already produced
`dist/`. It skips the extra build while preserving the same route discovery,
Lighthouse threshold, approved runtime byte budget, and report output. The audit
performs one discarded Lighthouse warm-up pass before scoring routes to reduce
first-run variance on shared CI runners.

The default audit runs without the production analytics token. It fails when:

- any route has a Lighthouse performance score below 90;
- a home page transfers more than 8 kB of client-side JavaScript;
- any other route transfers more than 1.5 kB of client-side JavaScript.

The home page has its own budget because the planning demos are the main proof of
work on the site. They have no framework or library.

Lighthouse requires a local Chrome or Chromium browser. If the command cannot
find a browser, install Chrome/Chromium locally and rerun the audit.

## Assets and JavaScript

Build with HTML and CSS first. The theme switch and the email example are radio
buttons with `:has()`, so they need no script. Add client-side JavaScript only when a
feature can't work without it and the audit still passes.

The planning grids are rendered at build time by `src/demos/planning/render.ts`. The
browser uses the same functions after a change, so the first view needs no script. The page
gives them their words as JSON, so the script is the same size in every language.

Leave `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` unset for local development, preview
deployments and audits, so the budget measures the site's own scripts.

Images live in `src/assets/` and go through `astro:assets`, which converts them to
WebP and sets their size. Give large images `widths` and `sizes`. Only the portrait,
logos and screenshots near the top use `loading="eager"`.

The Archivo font is self-hosted from `@fontsource-variable/archivo`. The Content
Security Policy in `public/_headers` blocks fonts from other hosts.

Reference: [Astro image documentation](https://docs.astro.build/en/guides/images/).
