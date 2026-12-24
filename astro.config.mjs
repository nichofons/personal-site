// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  // Public URL, used for the sitemap and canonical/social links. Must match public/CNAME.
  site: 'https://nicofonseca.online',
  integrations: [mdx(), sitemap()],
  // These were separate pages before the home page became a single page. Keeps old links working.
  redirects: {
    '/work': '/#work',
    '/projects': '/#projects',
    '/about': '/#about',
  },
  // Keep spaces between text and links that sit on separate lines. Astro 7's default ('jsx') drops them.
  compressHTML: true,
  server: { port: Number(process.env.PORT) || 4321 },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});
