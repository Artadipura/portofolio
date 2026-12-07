import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel exposes the production domain at build time, so canonical URLs stay correct without a hard-coded host.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = productionHost ? `https://${productionHost}` : 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
