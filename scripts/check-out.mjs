// Checks the built site in out/ against what the server and the live site expect.
// Run after `npm run build`; `npm test` does both the unit tests and this.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { GUIDES } from '../lib/guides.js';

const OUT = new URL('../out/', import.meta.url).pathname;
const fail = [];

// Every path weekndlabs.com served before the move, as the file the server maps it to.
const PATHS = [
  'index.html', 'guides.html', ...GUIDES.map((g) => `guides/${g.slug}.html`), 'about.html', 'philosophy.html', 'privacy-policy.html', 'terms-of-service.html', '404.html',
  'opengraph-image', 'llms.txt', 'robots.txt', 'sitemap.xml', 'manifest.webmanifest',
  'icon.png', 'apple-icon.png', 'favicon.ico', 'logo.svg', 'logo.png', 'v1mr6wtmmvtzehhxezjvbx28ft3832ew.txt',
];
for (const p of PATHS) if (!existsSync(join(OUT, p))) fail.push(`missing out/${p}`);

// /design is the server's proxy to the design docs: the site must not answer it itself.
for (const p of ['design', 'design.html', 'design/index.html', '_astro']) {
  if (existsSync(join(OUT, p))) fail.push(`out/${p} exists, but the server proxies that path elsewhere`);
}

const og = existsSync(join(OUT, 'opengraph-image')) ? readFileSync(join(OUT, 'opengraph-image')) : Buffer.alloc(0);
if (og.subarray(1, 4).toString() !== 'PNG' || og.readUInt32BE(16) !== 1200 || og.readUInt32BE(20) !== 630) {
  fail.push('opengraph-image is not a 1200x630 PNG');
}

// Split so this file never holds a marker itself.
const MARKERS = ['[' + 'email:', '[' + 'REDACTED]', '[' + 'secret:', '[' + 'CONTEXERE', '[' + 'OMNI'];
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
for (const file of walk(OUT).filter((f) => /\.(html|txt|xml|js|css|json|webmanifest|svg)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  const rel = file.slice(OUT.length);
  if (text.includes('/_astro')) fail.push(`${rel} references /_astro`);
  for (const m of MARKERS) if (text.includes(m)) fail.push(`${rel} holds a redaction marker`);
  if (/[\u2013\u2014]/.test(text) && /\.(html|txt)$/.test(rel)) fail.push(`${rel} holds an em or en dash`);
}

const sitemap = existsSync(join(OUT, 'sitemap.xml')) ? readFileSync(join(OUT, 'sitemap.xml'), 'utf8') : '';
for (const page of ['/', '/guides', ...GUIDES.map((g) => `/guides/${g.slug}`), '/about', '/philosophy', '/privacy-policy', '/terms-of-service']) {
  if (!sitemap.includes(`<loc>https://weekndlabs.com${page}</loc>`)) fail.push(`sitemap.xml does not list ${page}`);
}

if (fail.length) {
  console.error(fail.map((f) => `FAIL ${f}`).join('\n'));
  process.exit(1);
}
console.log(`out/ ok: ${PATHS.length} paths, no /_astro, no markers, sitemap lists ${6 + GUIDES.length} pages`);
