# Portfolio V1 implementation and release workflow

The [approved interactive design](portfolio-design-v1.html) is the visual target. It opens with the sections visible for review. Choose **Replay entrance** to see the intended first visit. Use this file for comparisons and give subsequent design revisions their own filenames. The exported reference has SHA-256 `d2c064ec9cab105334cb931794be0a0caa9d24abd9887c1cd513777a04e7b5f1`.

## What the design fixes

| Surface | What to preserve |
| --- | --- |
| Entrance | The cobalt **MADE YOU** sculpture on a raised cream panel. Dragging rotates it, and the button completes the turn. At 90° it reads **LOOK**. The full button-driven turn takes about 980 ms, the word holds for 390 ms, and the panel recedes over 1,760 ms as the signature and page rise. |
| About | A short first-person introduction on the left and Sai’s portrait on the right. On a narrow screen, the name and portrait share the top row, with the paragraph underneath. |
| Projects | One manually controlled horizontal row. Preserve the artwork crops, rounded card proportions and glimpse of the next card. Selecting a card opens a large, sharp dialog over the blurred homepage. Dismissal returns to that card and reading position. |
| Experience & Activities | The introduction stays in place while a visitor changes the photograph and its caption. Current images show projects and serve as gallery stand-ins until event photos and accurate captions are supplied. |
| Contact | The visible email address and the LinkedIn and GitHub links end the page. |

The copy is provisional. The editable content and the visual reference have separate jobs, so replacing event photos or refining a paragraph need not change the layout.

## Build in three reviewable passes

1. **Get the page right at rest.** Keep Astro’s static output, TypeScript, CSS and Markdown project collection. Build About, Projects, Experience & Activities and Contact in order. Compare typography, line breaks, spacing, portrait crop and project cards at phone and desktop widths. Check the serif on Windows and Android as well as macOS. If a system fallback materially changes the composition, choose and test a suitably licensed, self-hosted face.
2. **Connect the work to real URLs.** Reuse the static project pages, the link handler in `src/scripts/dialog.ts` and its focus, history and error recovery. Style the existing native dialog to match V1, including the visible backdrop on phones. Preserve standard links for new tabs, direct project visits and JavaScript-disabled browsing. Keep both vertical scroll and the card row’s horizontal position on dismissal. Use the same project record for the card, dialog and standalone page. Give activities a small ordered collection of image, alt text and caption records.
3. **Tune the entrance on the finished layout.** Use a first-paint still of the sculpture and enhance it with the reference geometry once the renderer is ready. Draw during interaction, animation and resizing. Offer the same completion via drag, tap or keyboard. If graphics initialisation fails, expose the portfolio immediately. With reduced motion, use the settled state or an immediate reveal. Returning from a project should restore the visitor’s place. Reserve image dimensions and drive the visual movement with transforms and opacity where practical. Production pages can use the actual browser viewport for dialog placement.

## Verify what a visitor sees

- Use Astro’s image pipeline for the portrait and artwork, including responsive sizes for the actual card and dialog widths. Prioritise the first visible artwork, defer below-fold photos and load full project detail on demand. Inspect a cold production load on a throttled phone. Profile the turn and full-screen blur on a real device for dropped frames, especially inside LinkedIn’s browser.
- Run `pnpm check`, build once, then run `pnpm test:e2e` against that build. Update the existing timeline assertions to match V1 and retain tests for direct links, keyboard dismissal, Back/Forward, failed fetches and reduced motion. Add checks for a partial drag, the quarter-turn reveal, swipe and return to a later card, caption changes, and keyboard focus inside and after the modal.
- Compare screenshots at repeatable states on the same pinned browser, OS and fonts. Capture the initial sculpture, settled About section, project row and open dialog at phone and desktop widths. Add a tablet wrapping check. Record the actual turn and reveal once on a phone because endpoint screenshots cannot show a hitch between them. Review image differences before updating the baseline. [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots)
- For performance, aim for LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile when field data is available. Before launch, use throttled lab runs and interaction traces to identify regressions. The deliberate pause on **LOOK** is part of the animation. Measure how quickly the first frame responds to input independently of that pause. [Core Web Vitals](https://web.dev/articles/vitals)

## Ship to GitHub Pages

1. **Choose the address.** A public account-site repository named `saikeerthan06.github.io` gives the shortest LinkedIn URL if that account site is available. Set Astro’s `site` to the HTTPS origin and use the root base. A public project repository also works. For a repo named `portfolio`, use the same origin and `base: '/portfolio'`. GitHub Free includes Pages for public repositories. [GitHub Pages site types](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Astro Pages configuration](https://docs.astro.build/en/guides/deploy/github/)
2. **Exercise the deployed path locally.** Use Astro’s configured base in the project URL helper, home and return links, navigation anchors that point home, and favicon. A test production build on December 8 generated all six pages at a sample `/portfolio` base. The generated asset URLs used the prefix, while 13 distinct handwritten URLs still pointed at the domain root. Check emitted HTML and serve the build under the chosen prefix, including a hard reload on a project URL and a missing page.
3. **Promote the tested build.** Put the source under Git, set the repository’s Pages source to **GitHub Actions**, and use the committed lockfile and consistent Node/pnpm versions in CI. On pull requests run the checks and attach screenshot differences for review. On a push to the release branch, build once, serve that `dist/` for tests, upload that same directory as the Pages artifact, then deploy it from a dependent job using the `github-pages` environment. Keep Pages write and OIDC permissions on the deploy job. A failed check should leave the last successful release live. [GitHub Pages workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
4. **Check the public link before adding it to LinkedIn.** Include an absolute canonical URL, Open Graph URL, title, description and a static preview image in the generated HTML. Use Sai’s name and the distinctive sculpture in the homepage share image. Open the homepage and a direct project link from a phone, check the sharing preview, and confirm images and contact links at the public address. To roll back, redeploy a known-good artifact while retained, or rebuild its tagged commit through the same workflow. [Open Graph metadata](https://ogp.me/)

## Before V1

The original prototype implemented the earlier year-timeline layout. Its type checks passed on December 8 and its static build produced the homepage, four standalone project pages and a 404. The V1 reference above records the approved redesign.
