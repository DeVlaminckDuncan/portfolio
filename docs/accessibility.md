# Accessibility

This portfolio treats accessibility as part of the static build quality gate.
The current pass covers semantic structure, keyboard navigation, readable
contrast, and automated Lighthouse checks across every generated route.

## Baseline

The baseline is measured with Lighthouse 13.3.0 against Astro preview
output from `bun run build`.

| Route | Accessibility |
| :--- | ---: |
| `/` | 100 |
| `/about/` | 100 |
| `/contact/` | 100 |
| `/projects/` | 100 |
| `/projects/codifly-web-and-mobile-delivery/` | 100 |
| `/projects/m-v-events-mobile-app/` | 100 |
| `/projects/optimus-erp-platform/` | 100 |
| `/404.html` | 100 |

The audit covers the Dutch and French versions of these routes too.

## Audit Command

Run the repeatable accessibility audit from the repository root:

```sh
bun run audit:accessibility
```

The command builds the site, starts `astro preview`, audits every generated
`index.html` and `404.html` page in `dist/` with Lighthouse, and writes JSON reports to
`.lighthouse/accessibility/`.

The audit fails when any route has a Lighthouse accessibility score below 100.
This intentionally catches semantic regressions such as skipped heading levels,
missing accessible names, and form or link labeling issues.

Lighthouse requires a local Chrome or Chromium browser. If the command cannot
find a browser, install Chrome/Chromium locally and rerun the audit.

## Manual checks

Automated checks do not replace manual review. For accessibility passes, verify:

- the skip link appears on keyboard focus and moves focus to the main content;
- focus outlines are visible on every background colour;
- the Optimus theme switch and the extracted fields on the Optimus page work with
  the arrow keys, because both are radio buttons;
- the larger Optimus screenshot closes with Escape, the Close button and a click,
  and focus returns to the button that opened it;
- both planning demos work without dragging: tap a job and then a cell, or focus a
  job and press an arrow key. Enter on a job names the arrow keys, and Enter on a skill
  plans it on Tuesday. A selected job can also go to a day that already has jobs;
- on a phone, hold a job and drag it in both demos. Swiping must still scroll the page,
  and holding must not select text. Check this on a real iPhone, because the browser
  tests only send real touches in Chromium;
- the line under each demo announces what changed, in the language of the page;
- each page has one `h1`, followed by headings in order.

## Contrast

Text needs at least 4.5:1. Black text on Codifly's own blue (`#0a78f2`) is hard to
read, so the Codifly page uses white text on a darker blue.

| Pair | Contrast |
| :--- | ---: |
| Black on orange | 6.83:1 |
| Black on white | 19.44:1 |
| Black on grey | 17.21:1 |
| Muted on white | 8.45:1 |
| White on black | 19.44:1 |
| White on Codifly dark blue | 6.09:1 |
| M&V yellow on charcoal | 8.24:1 |
| Black on Optimus blue | 8.71:1 |
| White on cancelled green | 5.14:1 |
| Focus blue on white | 3.98:1 |
