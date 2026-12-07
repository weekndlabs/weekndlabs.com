import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://weekndlabs.com',
  output: 'static',
  // The server serves /about from about.html, as it did for the Next export.
  outDir: './out',
  build: {
    format: 'file',
    // /_astro is proxied to the design docs on the server, so the site's own assets cannot live there.
    assets: '_wl',
  },
  compressHTML: false,
});
