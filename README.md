# weekndlabs.com

The site behind [weekndlabs.com](https://weekndlabs.com). Open-source
infrastructure for agents: Contexere for context and secrets, Selat for the
credentials they hold, and Heimsense for the models they call.

Everything the lab ships is listed on the site itself and in
[github.com/weekndlabs](https://github.com/weekndlabs). This README does not
repeat the catalog, because a copy of it here goes stale the moment the shelf
grows. The one copy is `lib/products.js`.

[Read the commitment to open source](https://weekndlabs.com/philosophy)

## The stack

- **Framework**: [Astro](https://astro.build) 5, static output. Every page is
  plain HTML; the only client JS is the motion layer of the design kit below.
- **Design**: the pages are built with
  [taste-skill](https://github.com/Leonxlnx/taste-skill) (MIT). Its kit files
  live unchanged in `public/assets/`, the palette and type tokens sit in
  `src/layouts/Base.astro`, and `public/assets/pages.css` holds the few rules
  the inner pages add. `.taste-skill/waivers.json` lists the gate findings
  judged false on the home page, each with its reason.
- **Pages**: `src/pages/`. One layout, `src/layouts/Base.astro`, carries the
  head, nav, footer and the JSON-LD graph for every page.
- **Facts**: `lib/site.js` (company, contact, the JSON-LD graph and `llms.txt`)
  and `lib/products.js` (the catalog). Pages import them rather than repeat
  them.
- **Static files**: `public/` holds the icons, the manifest, `robots.txt`,
  `sitemap.xml` and `opengraph-image`, a 1200x630 PNG with no extension because
  that is the path the site has always served it at. `scripts/og.html` is its
  source and says how to render it again.

## Local development

Node 22.

```bash
npm ci
npm run dev
```

Then open [http://localhost:4321](http://localhost:4321).

## Checks

```bash
npm run build
npm test
```

`npm test` runs the unit tests in `lib/` and then `scripts/check-out.mjs`
against the built `out/`: every path the site serves exists under the name the
server expects, nothing references `/_astro`, no redaction marker made it into
a page, and the sitemap lists the five pages. Both run on every pull request
and on pushes to `main` (`.github/workflows/ci.yml`).

## Deployment

The build writes a static site to `out/`, with `build.format: 'file'` so
`/about` is `out/about.html`. It is served from our own server behind
Cloudflare. That server redirects `www`, serves pages without the `.html`
suffix, and proxies `/design` and `/_astro` to the design docs. Because
`/_astro` belongs to that proxy, Astro's own assets are built into `/_wl/`
instead (`build.assets` in `astro.config.mjs`), and the site has no `design`
page of its own.

Merging to `main` does not deploy. The owner deploys from the infra repo, which
builds `origin/main` with `npm ci && npm run build`, checks `out/index.html`,
and swaps the new `out/` in, keeping the previous one for rollback. There is no
Worker any more, so do not run `wrangler deploy`: the Worker still exists for
rollback, and redeploying it with routes would take the traffic back.
