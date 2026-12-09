import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site URL (canonical URLs, OG tags and the sitemap). Change it if a custom domain is added.
export default defineConfig({
  site: 'https://gitika123.github.io',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  prefetch: true,
});
