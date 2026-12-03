# W7 review 1: search-ready source (refine-2 section 9)

Reviewer: read-only. Built with `KIT=<Base-Website-Design-Template> node tools/build.mjs`, ran `node --test` (107 green), ran `node demo/tools/build-pages.mjs` and inspected `.work/pages`.

**Verdict: NEEDS FIXES (4 must-fix, 4 should-fix). No security finding. Preview is clean.**

## Checked and fine
- Titles 15-59 chars (limit 60), descriptions 44-144 (limit 155), all unique across 32 pages; JSON-LD parses on every page (0 bad); Organization (full on Home and About), WebSite (Home), Service (4 service pages), BreadcrumbList (inner pages), Article + ImageObject (jobs). No geo, rating, priceRange. Org facts match COPY.md (phone, sales/service email, 4 sameAs, 2001, address). `</` escaped in ld+json.
- Canonical and og:url on `https://www.nmboc.com`; `sitemap.xml` has 29 URLs, valid XML with image namespace; `robots.txt` = Allow + Sitemap.
- Preview (`.work/pages`): all 32 html pages `robots=noindex`, 0 ld+json, 0 canonical, 0 og/twitter, 0 `www.nmboc.com`, no `sitemap.xml`, `robots.txt` = `Disallow: /`, `tour-dev.html` skipped. PASS.
- Security: every data string goes through `esc()` (also escapes `{`); external links `rel="noopener noreferrer"`, only on click; only Instagram/LinkedIn/Facebook https hosts are accepted for news; job `post` must match the nmboc_ Instagram regex; no outside requests at load; no scripts added by generated pages.
- Privacy: no staff first names in news.json, news.html, job pages or state pages (grep of 12 sampled names plus Folz, Tees, Josh, Brett: 0 hits). Birthday rows collapse to "Team birthday(s)"; Boss's Day and flag-placing titles name nobody.
- Facts verified verbatim: 12 of 13 quotes, all 13 months, towns, brands (Ocean City brand null, correct), all 4 state intros, 60 of 60 news dates and URLs against news-posts.md, careers "PA, NJ, MD and DE" (COPY.md l.231, 245, 264), projects "PA, NJ, NY, MD".

## Fix list

### Must fix
1. `demo/data/job-meta.json` (anchor-somers-point-nj line, the `post` and `quote` pair): the quote "Work is underway at the Somers Point Ross location." belongs to post `DYGW6FMDFR_` (recent-work-2.md row: quote 2 pairs with post 2; social-posts.md: DYGW6FMDFR_ = May 8, 8 photos saved), but the file links `DY2iStZFht7` (the "taking shape ... across all phases" post, May 27, video only, 0 photos). Fix: set `"post": "https://www.instagram.com/nmboc_/p/DYGW6FMDFR_/"` (month stays 2026-05).
2. `demo/data/job-meta.json` (anchor-montgomery-village-md `quote`): not word-for-word. Source: "The Burlington store in Montgomery Village, PA, is officially complete and ready for its grand opening tomorrow!" File replaces ", PA," with " ...". The ellipsis is an honest edit of a suspected caption typo, so this is acceptable only if the lead accepts it; otherwise quote the full sentence and let the page state MD in the label. Decide and log it (recent-work-2.md already flags it for the owner).
3. `demo/tools/seo-pages.mjs` line 49 (`const name = m.brand ? ... : \`${j.storeType}, ${town}, ${st}\``) (line 50 `lead` already uses `m.kind`): the Ocean City page h1, Article headline and description say "Pad building, Ocean City, NJ" and the label says "Pad building", but the title says "Interior fit-out, Ocean City, NJ" and recent-work-2.md states the type is the caption-backed "interior fit-out" only; "pad building" is not in any source. Fix: when `m.brand` is null and `m.kind` is set, build `name` from `m.kind` capitalised (`Interior fit-out, Ocean City, NJ`), so h1, headline, description, title and breadcrumb agree.
4. `demo/tools/seo-pages.mjs` line 91 (`jobLine`, uses `j.storeType`): every job page label reads "Anchor store · Town ST · Month" but recent-work-2.md says project type is CONFIRMED for 0 of 13 and "never inferred from a brand". The same label is visible on the page next to the quote. Fix: show `m.kind` when present, otherwise drop the type segment (`Town ST · Month`); keep `storeType` only for the tour building mapping. (The Projects page already uses "Anchor store" brand-neutral captions from jobs.json; that is W-other's call, but the new indexable pages should not repeat an unsourced claim.)

### Should fix
5. `demo/tools/seo.mjs` (headTags in `demo/tools/seo-lib.mjs` lines 86-87): `noindex` pages (404, features, privacy, tour-dev) still get `<link rel="canonical">`. A canonical on a 404 or noindex page sends mixed signals. Fix: in `headTags`, return only the robots tag when `robots === ROBOTS_NOINDEX` (drop the canonical).
6. `demo/data/job-meta.json` (anchor-bridgeville-pa `month` "2026-10"): fine for post De2ACsjG0D_ (Oct 23) but recent-work-2.md says "Sep-Oct"; keep, just confirm the photo set is the Oct post (it is: 5 photos). No change needed unless you also list the Sep post; noted for the fact log only.
7. Job meta descriptions are 96-111 chars; refine-2 9.2 asks 120-155. Fix: extend the template in `seo-pages.mjs` line 51 with a sourced clause, for example append " Retail build-outs, new stores and maintenance across PA, NJ, NY and MD." only if you want the length; otherwise note the deviation (not a ranking risk).
8. `sitemap.xml` `<lastmod>` is 2026-12-03 on all 29 URLs because nothing is committed yet (open item 5). Rebuild after the first commit and recheck that unchanged pages keep their own dates.

## Reminders (not defects)
- `public/_headers` still sends `X-Robots-Tag: noindex, nofollow, noarchive` (line 9): must be removed on the real domain or nothing is indexed. Keep on the launch checklist.
- Generated pages are not linked from Projects, footer or services yet (open item 1): search crawlers get them only through the sitemap until W-other links them.
- `states.json` `_note` says the build fails if an intro names a town that is not one of the state's jobs; no such check exists in `buildModels`. Either add it or reword the note.
