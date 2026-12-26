# Portfolio

Duncan De Vlaminck's portfolio site: static Astro, managed with Bun.

## Boundaries

- This repository is public, and so are its pull request previews. Keep to details about clients and employers that are already public. Use invented data in demos, and crop customer data out of screenshots.
- `main` is production: every push to it deploys to https://duncandevlaminck.be. Work on a branch and open a pull request.
- The site stays fully static. Contact happens through email and LinkedIn links.
- Published CVs leave out the birthdate, phone number and home address.

## Checks

Run these before you push. CI runs them too, along with the Lighthouse audits:

1. `bun run check:ci`
2. `bun run test:cross-browser`, which builds the site first

Scripts ending in `:ci` test the existing `dist/`, so build before you run one.

When you change `scripts/check-case-collisions.mjs`, also run `node --test tests/check-case-collisions.test.mjs`. CI skips that test.

## Languages

The site is in English, Belgian Dutch and Belgian French. The copy is in `src/i18n/`, and `en.ts` sets the shape. Change all three files when you change copy. A missing translation fails the type check, an outdated one doesn't. Pages in `src/pages/[...locale]/` render every language, so build internal links with `href` from `useLocale`.

## Constraints that fail late

- **External hosts.** The Content Security Policy in `public/_headers` applies only on Cloudflare, so a blocked script, font, image or embed still works in local development. Self-host the asset, or add its host to the policy in the same change.
- **Client-side JavaScript.** `scripts/performance-audit.mjs` fails any route that exceeds its script budget, which is a few kilobytes at most. Build with HTML and CSS first. When a feature needs more, raise the budget in the same pull request and give the reason.
- **Analytics.** Cloudflare adds the Web Analytics script to pages on `duncandevlaminck.be`. Don't add one to the repository, or visits are counted twice.
- **File names.** Duncan works on Windows and CI runs on Linux. Match the case of existing paths exactly.

## Writing

Before you write or edit site copy or documentation, read `.claude/skills/unslop/SKILL.md` and apply its rules. If the file is missing, run `apm install --frozen` first. Without the `apm` command, run `uvx --from apm-cli apm install --frozen`.

## Agent skills

`apm.yml` lists the skills and pins each one to a commit in its original repository. APM writes them to `.claude/skills/`, which git ignores. To change a skill or its version, edit `apm.yml`, run `apm install`, and commit `apm.yml` with `apm.lock.yaml`.

The hooks in `.claude/settings.json` run Impeccable's design checks after each edit to a UI file and at the end of a turn. They do nothing until the skill is installed. Settings and exceptions are in `.impeccable/config.json`. Update Impeccable through `apm.yml`, not with `npx impeccable update`.

## Documentation

Update the matching file when your change makes it wrong:

- `PRODUCT.md`: read before design work. It says who the site is for and what must stay.
- `docs/design-system.md`: read before changing colours, type, spacing or themes.
- `docs/accessibility.md`: read before changing navigation or interactive elements. It lists the manual checks.
- `docs/performance.md`: read before adding images or scripts.
- `docs/cross-browser-testing.md`: read when a Playwright test fails in one browser only.
- `docs/deployment.md`: read before changing Cloudflare settings, domains or analytics.
