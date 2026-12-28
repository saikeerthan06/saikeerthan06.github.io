# Sai Keerthan’s portfolio

A static Astro portfolio with a short animated introduction, filterable project carousel and grid, internship and hackathon stories, and contact details. The [original interactive design](docs/portfolio-design-v1.html) preserves the first version.

## Local development

Use Node 24.10.0 and pnpm 11.8.0. From the project root, run:

```sh
./portfolio.sh up     # Start in the background and print the local URL
./portfolio.sh down   # Stop this project's Astro dev server
```

The first start installs dependencies if Astro is missing. Open the printed URL
(normally http://127.0.0.1:4321/). You can close the terminal and run the stop
command later. To see server logs, run `pnpm exec astro dev logs`.

### Checks and tests

```sh
pnpm check
pnpm build
pnpm exec playwright install chromium firefox webkit
pnpm test:e2e
```

The browser suite serves the production build on port 4322. It covers desktop Chromium, Firefox and WebKit, an iPhone viewport in WebKit, and a tablet viewport. To test a repository subpath, set `SITE_BASE=/portfolio/` for both the build and the tests. Use `pnpm preview` to inspect the output interactively.

## Editing the portfolio

- The sun and moon switch defaults to light mode and saves the visitor’s choice in `localStorage` under `sai.theme`. Shared colours live in `src/styles/global.css`. Use `card.darkImage` for alternate artwork or `:root:target` on an SVG with `id="dark"` for a second palette.
- Edit the introduction and contact links in `src/pages/index.astro`. The portrait and project artwork live in `src/assets/`.
- Each file in `src/content/projects/` supplies the card, preview dialog and standalone detail page for one project. Its filename is its URL slug. Use `order` for the homepage position, `card` for the cover treatment and short description, and `preview` for the compact case study. The Markdown body and gallery appear at the standalone URL.
- Set each project's `topics` to one or more of `ai`, `software`, `data` and `hardware`, for example `topics: [ai, software]`. Both layouts share these filters. The `category` field is the more specific label shown on the card. Filter names and order live in `src/data/projectTopics.ts`.
- Edit Experience & Activities in `src/data/activities.ts`. Keep entries newest first, grouped by year. The first entry opens in Gallery. Timeline uses the category, organisation, role and date to build its filters and rows. Short stories expand inline. For longer stories, set `page` to a site-relative route and use `story` for the timeline preview. The Flexxon story lives in `src/pages/experience/flexxon.astro`.
- Edit the four project logos and three miniatures in the `satellites` list in `src/components/Entrance.astro`. The animation in `src/scripts/entrance.ts` moves the About portrait into place. It plays once per tab. A click, scroll or Escape skips it. Direct links and reduced motion go straight to the page. **Replay entrance** shows a still scene for visitors who prefer reduced motion.
- More information about the artwork and project descriptions is in [the source notes](docs/content-sources.md).

## GitHub Pages

The [release workflow](.github/workflows/pages.yml) checks the source, builds once, serves that output to Playwright, and deploys the tested directory from `main`. Select **GitHub Actions** as the repository’s Pages source. Pull requests run the same checks. Failed browser runs retain their reports for seven days.

The workflow derives `SITE_ORIGIN` and `SITE_BASE` from the repository. An account site is served at the root and a project site under its repository name. The canonical URL and preview image use those settings. Update `public/portfolio-preview.jpg` to change the social sharing image.
