// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // TODO: replace with your real domain before deploying (used for sitemap + social cards)
  site: 'https://example.com',
  integrations: [mdx(), sitemap()],
  server: { port: Number(process.env.PORT) || 4321 },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});
