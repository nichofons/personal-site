// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // Public URL, used for the sitemap and canonical/social links. Must match public/CNAME.
  site: 'https://nicofonseca.online',
  integrations: [mdx(), sitemap()],
  server: { port: Number(process.env.PORT) || 4321 },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});
