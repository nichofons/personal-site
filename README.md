# Personal site

A static personal site for a software engineer, built with [Astro](https://astro.build).
Live at **[nicofonseca.online](https://nicofonseca.online)**, deployed to GitHub Pages on every push to `main`.

## Run it locally

Needs Node.js 18.20+ (20 LTS or newer recommended).

```sh
npm install
npm run dev      # http://localhost:4321 (drafts visible)
npm run build    # production build in dist/ (drafts hidden)
npm run preview  # serve the production build
```

## Where to edit

| What | File |
|---|---|
| Name, tagline, status badge, email, links | `src/site.config.ts` |
| Domain (sitemap, canonical URLs, social cards) | `astro.config.mjs` → `site`, and `public/robots.txt` |
| Resume | add `public/resume.pdf` |
| Home page sections and their order | `src/pages/index.astro` (menu links: `src/components/Header.astro`) |
| Work case studies | `src/content/work/*.md` |
| Projects | `src/content/projects/*.md` |
| Blog posts | `src/content/blog/*.md` |
| Colors and fonts | `src/styles/global.css` (CSS variables at the top) |

Every content file has `draft: true` in its frontmatter. Drafts show in `npm run dev`
with a DRAFT label and are left out of `npm run build`. Set `draft: false` to publish.

## 4-week plan

1. **Week 1:** fill in `site.config.ts` and the About page, add `resume.pdf`, deploy.
2. **Week 2:** write the 2–3 case studies in `src/content/work/`.
3. **Week 3:** build `reqtrace`, then fill in `src/content/projects/reqtrace.md` and add a demo GIF.
4. **Week 4:** write the blog post, add `public/og.png` (1200×630), run Lighthouse, launch.

## Deploy (free)

Push this folder to a GitHub repo, then connect it to one of these:

- **Cloudflare Pages:** framework preset "Astro", build command `npm run build`, output `dist`
- **Vercel** or **Netlify:** both detect Astro automatically

Then add your custom domain in the host's dashboard.

## Launch checklist

- [ ] `site` in `astro.config.mjs` and `public/robots.txt` point to the real domain
- [ ] `public/resume.pdf` and `public/og.png` exist (uncomment the `og:image` tag in `src/layouts/Base.astro`)
- [ ] At least one work case study, one project, and one post have `draft: false`
- [ ] Lighthouse ≥ 95 on mobile; checked on a real phone
- [ ] URL added to resume, LinkedIn, GitHub profile, and email signature

## To-do

- [ ] Touch up the wording of the ISBVI case study, especially the "Key decision" section
  (`src/content/work/isbvi-assistive-technology.md`)
- [ ] Build a project that simulates how brailler key presses get transcribed to text,
  e.g. an interactive six-key brailler in the browser that shows each chord as a braille
  cell and the transcribed character; link it from the ISBVI case study
