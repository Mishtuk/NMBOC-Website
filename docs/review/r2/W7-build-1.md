# W7 build 1: search-ready source (owner item 18, refine-2 section 9)

Branch `worktree-w7-seo` (worktree `.claude/worktrees/w7-seo`; the first worktree was removed mid-run, nothing from it was lost).
Build: `cd demo && KIT=../../Base-Website-Design-Template node tools/build.mjs`. Tests: `node --test` (107 green, 14 new in `tests/seo.test.mjs`).

## What was built
| Part | Where |
|---|---|
| ORIGIN constant `https://www.nmboc.com`, head tags, JSON-LD builders, sitemap, robots.txt, `toPreview()` | `demo/tools/seo-lib.mjs` |
| Job pages `/projects/<slug>.html` (13), state pages `/where-we-build/<state>.html` (4: NJ, NY, MD, PA), `news.html`; markup from data, stamped with the kit's header/footer | `demo/tools/seo-pages.mjs` (run by `build.mjs`), styles `demo/public/css/seo-pages.css` |
| Post-pass: robots (index), canonical, og/twitter, JSON-LD (Organization full on Home + About, WebSite on Home, Service on the 4 service pages, BreadcrumbList on every inner page, Article with ImageObjects on job pages), `sitemap.xml` (29 URLs, `lastmod` = last git commit of the source, job photos as image sitemap entries), `robots.txt` (Allow + Sitemap) | `demo/tools/seo.mjs` |
| Data (facts only from COPY.md, CONTEXT.md, docs/research) | `demo/data/org.json`, `job-meta.json` (CONFIRMED rows of recent-work-2.md; quotes verbatim, checked by a test), `states.json` (unique intros), `news.json` (60 posts from news-posts.md; birthdays carry no names) |
| Titles and meta descriptions per the 9.2 table (<= 60 / <= 155, unique, test-enforced); `head.html` now `index, follow, max-image-preview:large` and canonical on ORIGIN; hand-written JSON-LD removed from Home | `demo/src/pages/*.html` head fields, `demo/src/partials/head.html` |
| Preview: `build-pages.mjs` replaces robots with `noindex`, drops canonical, og/twitter and JSON-LD, skips `sitemap.xml`, writes `Disallow: /`; `OUT` env for tests | `demo/tools/build-pages.mjs`, `tests/seo.test.mjs` (last test) |

## Decisions and deviations (lead to confirm)
- **Brand pages (6.4) not built:** they need W4's brand `url` data and logos. State pages use no brand pages.
- **Ocean City** has no brand (caption names none; the Landmark Cafe link is an inference, a test guards it). Its page is titled "Interior fit-out, Ocean City, NJ".
- Job `datePublished` is the post month (`2026-11`, valid ISO 8601); no invented day.
- Job description: "{name}: {n} photos from {Month YYYY}, by NMBOC, a retail contractor for national brands." (the spec's `{kind}` slot read badly).
- Breadcrumb for service pages is Home > page (no "Services" page exists). "Where we build" in state trails points to About.
- Tour description leaves out the HQ model (W6 not merged); add the clause when it lands.
- Existing pages get BreadcrumbList JSON-LD but have no visible breadcrumb (page bodies are other workstreams); generated pages have one.
- If another workstream adds `src/pages/news.html`, the generator skips its own news page. W5 also needs `data/news.json`: use `demo/data/news.json` (type values: project, event, team, holiday, hiring; `group: "birthday"` entries must not be listed by name).

## Open items for the lead (not done here: other workstreams' files)
1. Link the new pages: Projects card titles -> job pages (call 3C), footer "Pages" column (News, Projects, Where we build), service pages "Recent jobs", Home news/recent work. Today they are reachable from each other and from `sitemap.xml` only.
2. `public/_headers` still sends `X-Robots-Tag: noindex, nofollow, noarchive` on every response (tested in headers.test.mjs). Right for the preview and local server; on the real domain it must be dropped or the whole source stays unindexed. Launch checklist item (not changed: security file).
3. Fact-checker: quotes and months in `job-meta.json`, state intros in `states.json`, and the two descriptions that use "PA, NJ, NY, MD" and "DE" (careers) against COPY.
4. The preview will show client brand names on job pages (jury-r2 call 2 allows it for CONFIRMED rows); it stays noindex.
5. After the first commit, rebuild once so `sitemap.xml` `lastmod` exists for the new pages (untracked files have no commit date).

## Fix 1 (answers docs/review/r2/W7-review-1.md; lead rulings applied)
1. Somers Point: `post` now `DYGW6FMDFR_`, the post that carries the quote.
2. Montgomery Village: the quote is the one contiguous verbatim piece "is officially complete and ready for its grand opening tomorrow!" (no state, no ellipsis). The town and MD come from jobs.json. Test: no quote contains an ellipsis, and each quote must appear word for word in the research row of its own post URL.
3. Ocean City: h1, headline, description, breadcrumb and title all read "Interior fit-out, Ocean City, NJ" (the sourced `kind`).
4. The page label shows the sourced project type only (Ocean City: "Interior fit-out"); otherwise it is `Town ST · Month`. No page says "Anchor store" or "Pad building" (tested). `storeType` still maps the tour building only.
5. noindex pages (404, features, privacy, tour-dev) carry only `<meta name="robots" content="noindex">`: no canonical (tested).
6. Bridgeville month: no change (Oct post, as the reviewer found).
7. Job descriptions now 120-155 chars ("..., by NMBOC, a family-owned retail contractor in Ivyland, PA, for national brands."), enforced by test.
8. `lastmod` is the last git commit date of the page's source, never the build time, and is omitted for untracked files. All 29 read 2026-12-03 only because every source was first committed today; they diverge as files change.
9. `states.json`: `buildModels` now also fails when an intro names a town that belongs to another state (note was false before); tested.
