# R4 B8 full regression QA (2026-12-05)

Built pages: 94 HTML files in demo/public excluding tour-dev.html (the jury brief said 37; the site has grown).

| Check | Result |
|---|---|
| Rebuild (`KIT=V:/BaseWebsiteTemplate node tools/build.mjs`) and `node --test` | PASS, 185 of 185 |
| Kit check-site on every page (6 batches of 16) | First run: 2 batches FAIL on 14 job pages (identical "Related work" h2 across pages). Fixed in demo/tools/seo-pages.mjs ("Related work to <job name>"), rebuilt, re-run: all 6 batches PASS |
| Internal links and assets (href, src, poster, srcset starting with /) over 95 built HTML files | PASS, 7441 refs, 0 broken |
| Console errors (Home, tour, projects, job, news, brand) at 1600 | PASS, none; no horizontal overflow at 1600, 768, 320 |
| Screenshots 320, 768, 1600 of Home, projects, news, job | Reviewed, nothing broken. Note: the news-page video poster is cropped tightly (NMBOC logo and tagline clipped) at 768; cosmetic, source is the Instagram thumbnail |
| Edge headless 158 (EdgeCore msedge.exe) on Home and tour | PASS, title ok, WebGL canvas present, no console errors, no overflow |

Build also refreshed sitemap.xml lastmod dates (committed).
