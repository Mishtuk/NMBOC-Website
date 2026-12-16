# Q3b final check (2026-12-16)

Checker only. No site code, data, photo or built page was changed. Branch desktop-3d at HEAD ef2ce05 (Q3b B1 + B2; B3 was reverted at its gate), fresh build. Before = 10b4be7 (git worktree, removed). Scripts and raw output: `V:/Temp/claude-code/q3b/` (metrics.mjs, perfsum.mjs, static-bytes.mjs, owner-shots.mjs, perf/*.jsonl, checks/*). Log rows L151 to L165 in loops.md (the brief says L145, but the log already ended at L150).

## Verdict

- Variety: met. Top photo 17 pages -> 8, photos on 8+ pages 12 -> 4, none on more than 10, top 40 hold 42.0 % of slots (was 53.0 %), distinct photos 144 -> 161, distinct photos on the 85 job-card slots 20 -> 52.
- Speed: first-view cost unchanged. LCP element and time within run spread on all 10 pages measured; image bytes equal on 7 of 10, +2.5 % to +5 % on 3.
- Open findings: 2 small job pages go over the +12 % image-byte line on a full-page static count (Lake Grove 1280 +21.7 %, Brick 1280 +13.4 %); one old kit failure (facility-maintenance keyboard, same as before Q3).
- Gates: build exit 0, `node --test` 474/474, contrast 0 FAIL, a11y all ok, jsonld exit 0, overflow 0 of 100, kit check-site 99 of 100 pages.

## 1. Build and tests

`KIT=V:/BaseWebsiteTemplate node tools/build.mjs` in demo/: exit 0. `node --test`: 474 pass, 0 fail (brief said 463; tests were added in Q3 and Q3b). The built tree equals HEAD except sitemap.xml lastmod and CRLF-only re-saves; I restored those (git checkout), so `git status` shows only HANDOFF.md and the 8 brands/*.html CRLF entries that were already there, plus untracked docs/review/q3b/.

## 2. Usage counter, 100 pages

Method: node V:/Temp/claude-code/q3/usage.mjs (menu, footer, og, hidden gallery tiles left out; template slides counted). The before side is the same script pointed at a 10b4be7 worktree; it gives the brief's numbers exactly.

| measure | before (10b4be7) | now (HEAD) |
|---|---|---|
| most repeated photo | sunnyside p5-3, 17 pages | 8 pages (4 photos tie: brick p5-1, bridgeville p6-1, howell p3-1, lake-grove p2-1) |
| photos on 8+ pages | 12 | 4 |
| photos on more than 10 pages | 6 | 0 |
| top 12 hold | 134 slots (25.4 %) | 84 (15.8 %) |
| top 40 hold | 280 (53.0 %) | 224 (42.0 %) |
| distinct photos shown | 144 | 161 |
| page-photo slots | 528 | 533 |
| distinct photos on the 85 job cards (job, state, news pages) | 20 | 52 |
| distinct on all 130 card slots | 29 | 65 |
| library photos on no page body | 23 | 6 (5 small upscaled portraits kept out on purpose, build-lift-red-wall) |
| photos per page | median 2, max 53 (tour) | median 2, max 57 (tour) |
| same-page doubles | 110 | 110, same set, 0 new |

The 110 doubles are hero+section (25) and slide+section (75) echoes that exist on the job and brand pages in both builds, plus 10 other roles; none are new. One is a real card double: /news/ross-project-in-lake-grove-ny.html shows the job's only photo as the post picture and the job card (Lake Grove has one usable photo; known and exempt).

Top photos, before -> now: sunnyside p5-3 17 -> 7, howell p3-1 15 -> 8, parsippany p4-1 12 -> 6, bridgeville p6-1 11 -> 8, montgomery p6-1 11 -> 7, somers p3-1 11 -> 4, brick p5-1 10 -> 8, bridgeville-2 p4-1 10 -> 5, columbia p3-1 10 -> 5, fivebelow-gaithersburg-wall 9 -> 5, cheektowaga p6-3 9 -> 4, lake-grove p2-1 9 -> 8. Two rose: brick p4-2 6 -> 7 and howell p2-1 6 -> 7 (jobs with 2 to 3 usable photos). 8 is the planner's proven floor (plan.md section 3).

Pages with a different photo set: 37 (90 photos added to a page, 85 dropped). Photos per group before -> now: top 240 -> 245, projects 144, brands 85, news 32, where-we-build 27 (unchanged counts; job and state pages got different photos, top-level pages got a few more).

## 3. Speed (headless Chrome, 4x CPU, 4g, cache off, 12 s; before on 4322 from the 10b4be7 worktree, after on 4321; both GZIP=1; runs interleaved, order flipped on rep 2)

Tool: demo/tools/qa/perf.mjs through the scratch copy perf-img.mjs (adds an image-byte counter, probe and throttle unchanged). Medians. 390x844 x3, 1366x768 x2.

| vp | page | side | LCP ms (runs) | LCP element | KB | image KB | img req | req |
|---|---|---|---|---|---|---|---|---|
| 390 | / | before | 1332 (1332/1376/1316) | H1 | 619 | 0 | 0 | 50 |
| 390 | / | after | 1356 (1356/1388/1352) | H1 | 619 | 0 | 0 | 50 |
| 390 | /projects.html | before | 1400 (1440/1400/1400) | p.lede | 472 | 289 | 13 | 35 |
| 390 | /projects.html | after | 1376 (1376/1360/1404) | p.lede | 472 | 289 | 13 | 35 |
| 390 | /projects/ross-howell-nj.html | before | 1536 (1472/1552/1536) | howell-p3-1-960 | 491 | 328 | 7 | 28 |
| 390 | /projects/ross-howell-nj.html | after | 1460 (1372/1464/1460) | howell-p3-1-960 | 491 | 328 | 7 | 28 |
| 390 | /news.html | before | 1328 (1296/1352/1328) | p.lede | 462 | 298 | 12 | 33 |
| 390 | /news.html | after | 1360 (1372/1360/1348) | p.lede | 462 | 298 | 12 | 33 |
| 390 | /news/ross-project-in-howell-nj.html | before | 1704 (1732/1704/1672) | howell-p2-1-960 | 317 | 160 | 2 | 22 |
| 390 | /news/ross-project-in-howell-nj.html | after | 1688 (1712/1688/1672) | howell-p2-1-960 | 317 | 160 | 2 | 22 |
| 390 | /where-we-build/new-jersey.html | before | 1392 (1376/1392/1392) | somers-point p2-4-960 | 285 | 122 | 4 | 25 |
| 390 | /where-we-build/new-jersey.html | after | 1360 (1356/1360/1384) | somers-point p2-4-960 | 292 | 129 | 4 | 25 |
| 390 | /brands/ross-dress-for-less.html | before | 1760 (1760/1816/1736) | howell-p3-1-960 | 442 | 271 | 6 | 29 |
| 390 | /brands/ross-dress-for-less.html | after | 1804 (1864/1772/1804) | howell-p3-1-960 | 442 | 271 | 6 | 29 |
| 1366 | / | before | 1416 (1436/1396) | H1 | 2776 | 2133 | 51 | 102 |
| 1366 | / | after | 1442 (1424/1460) | H1 | 2793 | 2150 | 51 | 102 |
| 1366 | /projects.html | before | 5748 (5752/5744) | columbia-p3-1-1600 | 1103 | 921 | 11 | 33 |
| 1366 | /projects.html | after | 5758 (5768/5748) | columbia-p3-1-1600 | 1103 | 921 | 11 | 33 |
| 1366 | /projects/ross-howell-nj.html | before | 1394 (1432/1356) | P | 916 | 753 | 10 | 31 |
| 1366 | /projects/ross-howell-nj.html | after | 1392 (1392/1392) | P | 953 | 790 | 10 | 31 |

Reading: every LCP element is the same file or text block on both sides, so no LCP image lost priority or size; times are within the run-to-run spread (brands/ross +44 ms, runs overlap; Home 1366 +26 ms). CLS 0 at 390 and 0.017 / 0.001 at 1366, same both sides. Image bytes equal on 7 of 10 rows; +7 KB (NJ state, 390), +17 KB (Home 1366), +37 KB (Howell 1366, +4.9 %). Left alone: /projects.html LCP 5.7 s at 1366 on the 1600 px columbia lead, same file both sides.

Static image bytes on all 100 pages (every shown img, smallest rung >= css width x 2, at 390 and 1280; a worst case where every lazy picture loads): 37 pages differ; 35 are within +12 % at both widths (largest rise +11.4 % about.html at 390, many fall, up to -22.6 %). All-page totals +0.5 % at 390, +1.3 % at 1280. Over the line:

| page | width | before KB | after KB | delta |
|---|---|---|---|---|
| projects/ross-lake-grove-ny.html | 1280 | 373 | 454 | +81 KB, +21.7 % |
| projects/homegoods-brick-nj.html | 1280 | 683 | 775 | +92 KB, +13.4 % |

Cause: their related cards moved to photos shown in a wider card slot (somers-point p2-1 at 527 px, 1600 rung on Lake Grove; somers-point p2-5 at 524 px on Brick). Measured on load (no scroll): Lake Grove image KB 230 -> 230 (1366) and 120 -> 120 (390); Brick 525 -> 555 (+5.7 %) and 309 -> 309; LCP unchanged. The cards sit below the fold and are lazy, so a visitor pays the extra only by scrolling to the bottom of these two small pages. A fix would be a lighter card photo or the 960 rung on those two slots (boss decision; not done here).

## 4. Kit and QA tools

- check-site.mjs on every built page in 5 batches of 20 (V:/Temp/claude-code/q3b/checks/batch-0?.log): batches 2 to 5 PASS; batch 1 FAIL, one page: /facility-maintenance.html keyboard @390 and @1280, "Tab never reached: a 'request a bid'; a 'sales@nmboc.com'" (links in a closed FAQ answer). Identical to Q3 final.md; not an image issue; still open.
- demo/tools/contrast.mjs: exit 0, 0 FAIL. demo/tools/qa/a11y.mjs all: "all ok", exit 0. demo/tools/qa/jsonld-check.mjs: exit 0, 96 pages, 143 blocks.
- demo/tools/qa/overflow.mjs (390 px, text 200 %) on all 100 pages: scrollWidth equals the viewport on 100 of 100.

## 5. Screenshots for the owner

`.work/q3b/owner/` (1280x900 viewport, full page, lazy pictures loaded, reduced motion): 1-home.jpg, 2-projects.jpg, 3-job-howell.jpg, 4-job-brick.jpg, 5-news-howell.jpg (news post with its "See this job" card), 6-state-new-jersey.jpg. I viewed 3 to 6: every picture loaded, no empty frame, no console error. The Howell job page, its news post and the New Jersey page now each show different pictures for Related work, See this job and Photos from New Jersey instead of the same few.

## 6. Left clean

4322 server stopped, worktree .work/wt-q3b removed (only the main tree and the old locked agent worktree remain), no headless Chrome left, server 4321 untouched, nothing committed or pushed, branch desktop-3d.

Not checked: dark theme and 390 px shots (not asked), the viewer behaviour (Q4), Home and projects screenshots only measured, not eyeballed.
