import { defineConfig } from 'astro/config';

// Static site for GitHub Pages (user site: served from the domain root).
export default defineConfig({
  site: 'https://andresstb1.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
