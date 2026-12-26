# Deployment

This portfolio deploys to Cloudflare Pages from the GitHub repository
`DeVlaminckDuncan/portfolio`.

## Cloudflare Pages Project

| Setting | Value |
| :-- | :-- |
| Project name | `portfolio` |
| Git provider | GitHub |
| Repository | `DeVlaminckDuncan/portfolio` |
| Production branch | `main` |
| Build command | `bun install --frozen-lockfile && bun run build` |
| Build output directory | `dist` |
| Root directory | repository root |
| Build caching | enabled |
| Production deployments | enabled |
| Preview deployments | all non-production branches |
| Production URL | `https://duncandevlaminck.be` |
| Additional custom domain | `https://www.duncandevlaminck.be` |
| Pages hostname | `https://portfolio-a8o.pages.dev` |

The project uses Astro static output. `astro.config.mjs` sets `output: "static"`,
and `bun run build` writes the deployable site to `dist`. The Cloudflare Pages
build command installs dependencies explicitly before running the repository
build script because Pages does not expose a separate install-command field in
the project API.

## Build Environment

Configure these variables in both the production and preview Pages
environments:

| Variable | Value | Purpose |
| :-- | :-- | :-- |
| `BUN_VERSION` | `1.3.9` | Matches the repository `packageManager` setting. |
| `NODE_VERSION` | `22.16.0` | Pins the Cloudflare Pages build image to the Node 22 runtime line. |

## Pages that don't exist

Cloudflare Pages answers an unknown address with HTTP 404 and the nearest `404.html`, so
`/nl/` and `/fr/` need their own copy. Without a `404.html` in the root of `dist/`, Cloudflare
shows the home page with HTTP 200 instead.

`src/pages/[...locale]/404.astro` makes the three pages. Astro writes the Dutch and French ones
to `404/index.html`, and a small integration in `astro.config.mjs` moves them to `404.html`.
`astro preview` always shows the English page, so check the other two on a preview deployment.

## Web Analytics

Cloudflare adds the Web Analytics script to every page on `duncandevlaminck.be`. The
repository has no analytics code. Adding the script to the layout as well would count
each visit twice.

Local builds, preview deployments and `portfolio-a8o.pages.dev` have no analytics
script.

The Content Security Policy in `public/_headers` allows the two Cloudflare hosts that
the script uses. Keep them there while analytics is on.

To change the setting, open Web Analytics in the Cloudflare dashboard and select the
site. An API token needs the Account Settings permission: Read to view the
setting, Write to change it.

## Custom Domain

Cloudflare DNS is authoritative for `duncandevlaminck.be`. The Pages project has
these custom domains attached and active:

| Domain | DNS record | Target | Proxy |
| :-- | :-- | :-- | :-- |
| `duncandevlaminck.be` | `CNAME` | `portfolio-a8o.pages.dev` | enabled |
| `www.duncandevlaminck.be` | `CNAME` | `portfolio-a8o.pages.dev` | enabled |

`https://duncandevlaminck.be` is the main address. A redirect rule in the Cloudflare
zone, "Redirect www to the apex domain", sends every `www` request there with HTTP 301
and keeps the path and query string. Keep the `www` DNS record proxied, because the rule
only runs on proxied traffic.

The apex `TXT` record with `v=spf1 -all` is unrelated to Pages and should stay
in place unless email policy changes.

## Verification

Before pushing deployment changes, run:

```sh
bun run check:ci
bun run build
```

After pushing to `main`, check that:

- the latest Cloudflare Pages production deployment succeeds;
- `https://duncandevlaminck.be` returns HTTP 200;
- `https://duncandevlaminck.be/nl/test-404` shows the Dutch 404 page with HTTP 404;
- `https://www.duncandevlaminck.be/about/?a=1` redirects to
  `https://duncandevlaminck.be/about/?a=1` with HTTP 301;
- a page on the production domain, opened in a browser, loads
  `static.cloudflareinsights.com/beacon.min.js` once.

## Troubleshooting

- If Cloudflare cannot connect to the repository, reinstall or update the
  Cloudflare Workers & Pages GitHub App and grant access to
  `DeVlaminckDuncan/portfolio`.
- If dependency installation uses an unexpected package manager or version,
  confirm `BUN_VERSION` is set in both production and preview environments and
  that the build command still starts with `bun install --frozen-lockfile`.
- If the build succeeds locally but fails on Pages, compare the Pages build log
  against `bun run build` output and confirm the build output directory remains
  `dist`.

## References

- [Cloudflare Pages Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Cloudflare Pages build image](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Cloudflare Pages GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)
