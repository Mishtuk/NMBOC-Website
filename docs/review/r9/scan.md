# Round 9 scan (scanner, Opus medium, 2026-12-10 ~22:10-22:40)

Read-only scan of `demo/` against the server already running on 127.0.0.1:4321. Nothing under `demo/` was edited and no build
was run. Raw output and the small scripts used are in `.work/r9/scan/` (`test.txt`, `check-site.txt`, `console.txt`,
`links.txt`, `overflow.txt`, `a11y.txt`, `tour-phone.txt`, `hero-perf.txt`, `perf390.txt`, `perf1280.txt`, `chrome.txt`,
`deadcss.txt`, `contrast.txt`, `jsonld.txt`).

**Snapshot warning.** `site.css`, `header.html`, `tour.json`, `stage.js` and `anchor.js` were all written at 22:08, so A1
(header) and C1 (tour cameras) may be mid-edit from checkpoint abafdd8. Every status below is the tree as of about 22:15.

Pages used for the per-page checks (19): the 15 top-level pages (`/`, about, careers, commercial-construction,
facility-maintenance, features, national-accounts, news, privacy, projects, request-a-bid, request-service,
retail-build-outs, tour, 404), plus `projects/burlington-columbia-md`, `brands/burlington`,
`news/6th-annual-fishing-trip` and `where-we-build/maryland`.

## 1. Summary

| Check | Result | Verdict |
|---|---|---|
| `node --test` | 222 tests, 220 pass, 2 fail (`hero-model` blueprint hash, `tour-still` hash: expected) | PASS (as expected) |
| Kit `check-site.mjs`, 19 pages | 1 problem: `/request-service.html overflow at 200% text: page is 20px wider than the window at 390` | FAIL (1) |
| Console errors and failed requests, 19 pages at 1280 and 390 | 0 errors, 0 failed requests, 0 HTTP 4xx/5xx (38 loads) | PASS |
| Broken internal links and assets, all 100 built pages | 10,757 refs, 0 broken targets, 0 missing `#id`; 27 media paths in `data/*.json`, 0 missing; CSS `url()` 0 missing | PASS |
| `img` without `alt`, all 100 pages | 0 | PASS |
| Headings starting with "The" + word, all pages | 0 | PASS |
| `jsonld-check.mjs` | 96 pages, 182 blocks, 0 errors | PASS |
| `contrast.mjs` (token pairs, 6 schemes) | 0 FAIL (the check-site rendered contrast also passed) | PASS |
| `overflow.mjs` at 390 with 200% text, 13 pages | real overflow only on request-service (sw 410). Other hits are inside horizontal scrollers. Tour: 7th stepper label clipped (r=407) | 1 real |
| `a11y.mjs all` | 67 ok, 3 FAIL. All 3 are tool rot: the selectors hit the inert `.tour-pre` copy (S8) | Tool stale |
| `tour-phone.mjs` (390, 360, 768) | page scroll vs orbit OK, pinch OK, building taps 48 px. Phase, walk, pad and zoom read as "0x0, COVERED by site-head": the same tool rot (S8) | Tool stale |
| `hero-perf.mjs` (RTX 5070) | 1280: p90 16.7 ms, 51/74/95 draw calls at phases 3/6/7, 20k/49k/50k triangles. 390: 50/73/94 calls, 5k/29k/30k triangles. LCP reads "0 ms ()" (S9) | No signal: vsync-capped on this GPU |
| `perf.mjs` 390, 4G, CPU 4x | Home LCP 2.24 s (h1), CLS 0.041, TBT 566 ms, 1.73 MB. Tour LCP 3.45 s, CLS 0. Projects LCP 2.68 s. Job page LCP 2.37 s, CLS 0.012. Build-outs LCP 2.27 s | Tour LCP over 2.5 s; Home CLS and TBT |
| `perf.mjs` 1280, no throttle | Home TBT 590 ms, 4.2 MB, 109 requests. Tour TBT 1,007 ms (one 735 ms task). Projects 0 ms TBT | Home and Tour main thread heavy |
| Phone chrome (`chrome.mjs`) | At 390 the floating theme button sits at x 338-386 beside the bar, whose cells end at 334, so it no longer covers Apply. Concept bar is 45 px, two lines. Header is 65 px. Tour canvas top at 390 is 422 | G1 and G19 open |
| Dead CSS (rough grep) | `site.css` 141,718 B, about 13 KB of it comments; 458 classes, 35 unused (about 5.3 KB of rules); 167 `@media` blocks, 43 of them separate `(min-width: 820px)` | Prune later (r8 note) |
| `innerHTML` with data | 9 uses. All are fixed markup or go through `esc()` (`tour/ui.js`). Forms use `textContent` only. 41 form tests | PASS |
| TODO, FIXME, `console.log` in shipped JS and CSS | 0 | PASS |

## 2. Findings

Severity: Blocker = breaks a hard rule or a gate; Should = fix this round; Nice = when the file is next open. Track = owner per
r8 ruling section 7. "none" means r8 assigned no owner; the boss assigns one.

| ID | Page or file | What is wrong | Evidence | Sev | Size | Track |
|---|---|---|---|---|---|---|
| S1 | `src/pages/request-service.html` (+ `.btn-call` in `site.css`) | Sideways scroll at 390 with 200% text (WCAG 1.4.4/1.4.10). This is the kit checker's only failure. Likely cause: the no-wrap call button "Call 24/7: 888-340-6900" (line 17); `SPAN.nobr` ends at r=402 | check-site: "page is 20px wider than the window at 390"; overflow.mjs `sw 410` | Blocker (gate) | S | A |
| S2 | `js/home-core.js:4-10` `coveredBy()` | Phase 1 returns Ground-up only. Build-outs page says 1, 3, 4, 5, 6. Tour panel "Covered by" and Home cards contradict the build-outs page (r8 section 5 fact ruling not applied) | `return n <= 2 ? [construction] : [retail, construction]` | Should | S | B |
| S3 | `about.html`, `careers.html` (D sources) | Visible "Placeholder: ... wording pending" pills and dashed cards: 3 on About (safety, contact, schedule), 2 on Careers. Reads unfinished | `about.html:164` `<span class="ph-tag">Placeholder: safety wording pending</span>`; `.ph-tag` styled visible `site.css:1437` | Should | S | D (CSS rule A) |
| S4 | `js/slides*.js`, `slides-core.js:3` + pages | Auto-advancing photo loops (6.5 s) on Home (7), Tour (8), Careers (2), About, Facility maintenance, Build-outs and **Request service** (1). r8 "Never do" bans auto-advancing slides and says nothing decorative on Request service. Earlier owner-era rulings (refine-2 4.1, D18 call 11) asked for them, so the **judge must rule** | `LOOP_MS = 6500`; `data-play="loop"` counts per page | Should (rule conflict) | M | E (slides), pages per track |
| S5 | `css/site.css:700-702, 1119-1122` | Photo zoom on hover: `.reel-img img` scale 1.06 to 1, and the hover slides, `.hv-l` and gallery thumbs (`--zoom`). This breaks r8 "no photo zoom" and the G4 grep check | `transform: scale(1.06)` ... `:hover ... scale(1)` | Should | S | A |
| S6 | `css/site.css:1463-1467` | Careers role photos drift on a scroll-linked `view()` timeline (parallax) at scale 1.3. r8 bans parallax and motion with no meaning. Reduced motion is honoured | `@keyframes role-drift` | Should | S | A |
| S7 | `js/tour-page.js:215`, `js/home.js:87` | Auto-rotation starts on load on Tour and Home (G13 asks for it off; WCAG 2.2.2 is met only through the Pause button) | `autoRotate: true` in both | Should | S | C (tour-page), B (home) |
| S8 | `tools/qa/a11y.mjs:207-255`, `tools/qa/tour-phone.mjs` | QA tools are stale. They query the first `.tour` / `.tour-views input:checked` / `.tour-step`, which is now the inert `.tour-pre` pre-render, so they report false FAILs ("reading '_stage'", "0x0 COVERED by site-head"). G13's done-when ("`tour-phone` passes") cannot be judged until they are fixed. Scope them to `[data-tour-root]` or `.tour:not(.tour-pre)` | a11y.txt lines 205-211; tour-phone.txt "phase taps 1:6(0x0)" | Should | S | none (suggest E) |
| S9 | `tools/qa/hero-perf.mjs` | LCP probe returns "0 ms ()". Frame times are vsync-capped at 16.7 ms on the Desktop RTX 5070, so the "frame time no worse" gates (G2, G7, G14) cannot be measured here. Needs the Laptop iGPU or a CPU-throttled swiftshader run | hero-perf.txt | Should | S | none (suggest E) |
| S10 | Home and Tour JS (`hero*.js`, `tour/*`) | Main thread is heavy even unthrottled. Home: TBT 590 ms, long tasks 274/281/149 ms, 4.2 MB, 109 requests at 1280. Tour: TBT 1,007 ms (735 ms task at 385 ms). Phone Home: TBT 566 ms at 4x | perf1280.txt, perf390.txt | Should | L | B, C |
| S11 | `src/partials/head.html` | Home CLS 0.041 at 390 (`P.build__foot` and two text rows shift at 2.9 s). This matches a late web-font swap; no font preload exists | perf390.txt shifts; `grep preload head.html` = 0 | Should | S | A |
| S12 | `tour.html` loading still | Tour LCP 3.45 s at 390 on 4G (the `tour-first-light-tall.webp` still) | perf390.txt | Should | M | C |
| S13 | `css/site.css` | 141.7 KB, render-blocking, not minified: about 13 KB of comments; 35 unused classes (strip-emerg, lb-*, menu-1/2, phase-panel, head-band, faq-list ...); 167 `@media` blocks, each a "round N" patch (43 separate `min-width: 820px` blocks); breakpoints mixed (51.25em/68.75em beside 820px/1100px). About 29 KB gzipped | deadcss.txt; section banners "AD2 round", "art review r1-2", "round 3 ..." | Should (later per r8) | L | A |
| S14 | `css/site.css:3, 6, 19` + `fonts/ibm-plex-mono-*.woff2` | Plex Mono `@font-face`, its fallback and `--font-mono` are declared, but `var(--font-mono)` is used 0 times. Dead font file (G20) | grep count 0 | Nice | S | A |
| S15 | `head.html`, `index.html` | No `fetchpriority` or eager hint anywhere; no Instrument Sans preload (G20) | `grep -c fetchpriority index.html` = 0 | Should | S | A, B |
| S16 | `retail-build-outs`, `commercial-construction`, `facility-maintenance` | Load the whole 48 KB `tour.css` for one still band; `still.css` does not exist (G20, C4, D2) | `grep -l css/tour.css` | Should | M | C then D |
| S17 | `partials/footer.html:39`, `site.css:1046-1066` | Floating round theme button still shows below 1100 px: beside the bar at 390, and floating over page content at 820-1099. It is not a fifth bar cell (G1) | chrome.txt: 390 fab [338,792,386,840], 820 fab [756,1116,804,1164] | Should | M | A |
| S18 | `partials/header.html:3`, `site.css:926` | Concept bar wraps to two lines (45 px) at 390 (G19) | chrome.txt `conceptBarLines: 2` | Should | S | A |
| S19 | `site.css:742`, `tour.css:436` | Targets under the 48 px rule: error-summary links `min-height: 32px`; tour panel "Covered by" links 44 px at 1100 and up | file:line | Should | S | A, C |
| S20 | `tour.css:88` | Tour hotspot numeral `font-size: 0.8rem` (12.8 px), under the 14 px floor | file:line | Nice | S | C |
| S21 | `public/data/tour.json` | No building has `cams`, so the r7 K3 per-phase framing code in `stage.js:403-413` never runs (`viewFor()` returns null). This is the open half of r7 item 3 / G2 | `node -e` dump: keys id,name,short,tagline,phases,hotspots only | Should | M | C |
| S22 | `public/index.html` (B sources) | Home still says "Anchor store" on 6 job cards (unconfirmed label), "Covered by" 7 times, "Phase N of 7" 7 times, "Trusted by leading brands", the phone 7 times and "Request service" 12 times (G5, G8, G9) | grep counts | Should | M | B (cards: E) |
| S23 | `projects.html` (E: `fill-photos.mjs`) | Job log "Work" column says "Store project" on every row (unconfirmed); filters are chip rows, not `<select>`s; no `aria-live` count (G15) | `<td class="jl-work"><span class="status">Store project` | Should | M | E |
| S24 | `projects.html` (180 KB) | About 300 inline `style="--fx:50.0%;--fy:50.0%"` and similar, most of them the default value. Drop defaults at build time | inline style tally | Nice | S | E |
| S25 | `tour.html` at 390 with 200% text | 7th stepper button "Ongoing care 24/7" runs to x 407 inside its row (clipped, no page scroll) | overflow.txt | Nice | S | C |
| S26 | `public/tour-dev.html`, `js/tour-dev.js` | Test bench ships in `public/`. It is `noindex`, out of the sitemap and skipped by `build-pages.mjs` `SKIP`, and `shoot-models.mjs` needs it, so it is acceptable. Keep it out of any protected bundle | `build-pages.mjs:15` | Nice | S | C |
| S27 | `tests/hero-model`, `tests/tour-still` | 2 staleness tests red (expected until Final; never update the hash by hand) | test.txt lines 90, 203 | Nice (planned) | M | Final |

Counts: Blocker 1, Should 21, Nice 5.

## 3. r8 G1-G20 status

| G | Item | Status | Evidence |
|---|---|---|---|
| G1 | Finish r7 item 4 (chrome, form, 14 px) | **half** | Done: header theme button at 1100 and up (`site.css:1059-1063`, `chrome-r7.test.mjs` K17 passes), dark Services panel edge and shadow (`site.css:213-215`), error summary takes focus (`forms.js:123`) with one red outline (`site.css:740`), K23/K25 tests pass. Open: floating button still below 1100 and no fifth bar cell (S17); `tour.css:88` 12.8 px (S20) |
| G2 | Finish r7 item 3 (cameras, phase 4 roof) | **half** | Done: phase 4 closed roof with cut-away and ghosted deck (`anchor.js:245-257`); cams code in `stage.js:397-413`. Open: no `cams` data in `tour.json` (S21), so none of the framing done-when items (half-width at 1280, phase 6 storefront, Sunnyside, 390 wings, A4/A5/A6 differ) can be met; frame time not measured |
| G3 | Motion tokens | unbuilt | no `--ease-pen`, `--t-fast`, `--t-mark` or `--t-reveal` in any CSS |
| G4 | Marks move, nothing else does | unbuilt | hover zoom still at `site.css:700, 1119-1122` (S5); no hover-only crop-mark rule |
| G5 | Phase line on job cards | unbuilt | `jobcard-d` still "Anchor store. 7 photos, phases 1 to 3: ..."; no `.pl` component |
| G6 | Services chart | unbuilt | "Three ways we work with you" h2 still there; `coveredBy()` unchanged (S2) |
| G7 | Quieter hero panel, line strengths | unbuilt | lede unchanged; "Open the full tour" and "Skip the build" each twice in HTML; no `.bp-*` weight change |
| G8 | Home five sections, fewer repeats | unbuilt | 7 phase-card h2s + "Three ways" + "Latest jobs" + "four facts" + brand wall; phone 7, "Request service" 12; "Phase N of 7" and "Covered by" on each card |
| G9 | Brand wall and Home finish | unbuilt | "Trusted by leading brands" heading. E1 set the Ross cover field (data part only) |
| G10 | Ghost storefront | unbuilt | no `bp-s` in `blueprint-a.html` or `hero.css` |
| G11 | Footer store drawing | unbuilt | no `tools/elevation.mjs`, no `elev-a.html` partial |
| G12 | Job page phase index | unbuilt | no "Photos by build phase" nav; headings still "Photos from Burlington, Columbia, MD" / "Tour a store like ..."; no "A typical retail store in 3D" caption |
| G13 | Tour controls, no auto-rotation | unbuilt | `autoRotate: true` (S7). Phone model already at y 422 (target 430 or less is met by the canvas top) |
| G14 | Fog, soft trees, sharper desktop | unbuilt (parts exist) | ground already read from `--tour-ground` (`tour/theme.js:6`); fog exists; no desktop-only ratio rise; no before/after frame log in `r8/log.md` |
| G15 | Projects page | unbuilt | chip filters, "Work" column "Store project", no `aria-live`, no `content-visibility` anywhere |
| G16 | Service pages proof sooner | unbuilt | FM `<nav class="jump" aria-label="On this page">` still there; `tour.css` still linked |
| G17 | About and Careers finished | unbuilt | "We do not just build structures" still on About; placeholder pills showing (S3); `features.html` has no phase sentence |
| G18 | Dialog and menu entry transitions | unbuilt | the only `@starting-style` is the canvas fade (`site.css:424`); menu still uses `dd-in` keyframes |
| G19 | Concept bar one line at 390 | unbuilt | two lines, 45 px (S18) |
| G20 | Housekeeping | unbuilt | no preload, no `fetchpriority`, no `.gitattributes`, Plex Mono still declared and unused, no `still.css` |

Counts: built 0, half 2 (G1, G2), unbuilt 18. Only E1 (data for G5, G8, G9) is logged done in `docs/review/r8/log.md`.

### r7 items 3 and 4 against their done-when
- **Item 3 (G2).** Done: phase 4 roof closed with cut-away (K2); per-building, per-phase camera support in code, a glide that
  becomes a cut under reduced motion (`stage.js:397-399`), flash-safe tween kept. Missing: the camera data itself
  (`tour.json` has no `cams`), so the store still frames the default way. Not measured: the store filling half the stage at
  1280, phase 6 landing on the storefront, Sunnyside framing, both wings at 390, and A4/A5/A6 looking different.
- **Item 4 (G1).** Done: K17 header toggle at 1100 and up and the dark mega menu edge; K23 top alignment, error focus with one
  outline, one padding on steps 1-4, forms send nothing (`method="dialog"`); K25 label token 14 px and no monospace dates
  (`chrome-r7.test.mjs`, 7 tests pass). Missing for G1: the floating button below 1100 (round, not a bar cell) and
  `tour.css:88` at 12.8 px. `probe.txt` for the type floor was not found in the tree.

## 4. Ten best cheap wins

| # | Fix | Payoff | Finding | Track |
|---|---|---|---|---|
| 1 | Let the request-service call button wrap below 640 px, or shorten its label there | Kit checker goes to PASS on all 19 pages | S1 | A |
| 2 | Preload `instrument-sans-latin-wdth-normal.woff2` (with `crossorigin`); remove the Plex Mono faces, token and font file | Home phone CLS 0.041 toward 0; one dead font gone | S11, S14 | A |
| 3 | Delete the hover zoom rules (`site.css:700-702, 1119-1122`) | Meets an r8 "Never do"; less motion; G4 grep passes | S5 | A |
| 4 | Delete the `role-drift` scroll parallax (`site.css:1464-1468`); keep a static crop | Meets an r8 "Never do"; one less moving thing on Careers | S6 | A |
| 5 | Change `coveredBy()` per r8 section 5 and add its test | Tour panel, Home and build-outs page agree on the facts | S2 | B |
| 6 | Hide the `.ph-tag` placeholder pills, or drop the empty cards, on About and Careers | Pages stop looking unfinished | S3 | D |
| 7 | Point `a11y.mjs` and `tour-phone.mjs` at `[data-tour-root]` / `.tour:not(.tour-pre)` | 3 false FAILs gone; G13's `tour-phone` gate becomes real | S8 | none (E) |
| 8 | `autoRotate: false` in `tour-page.js:215` and `home.js:87` | Nothing moves on load; G13's rotation part done | S7 | C, B |
| 9 | Below 640 px, make the concept bar sentence itself the link | Header 17 px shorter at 390; G19 done | S18 | A |
| 10 | Error-summary links to 48 px (`site.css:742`); tour hotspot numeral to 0.875rem | Hard-rule 48 px and 14 px floors met everywhere found | S19, S20 | A, C |

One more if there is room: strip CSS comments in `build.mjs`. That saves about 13 KB of render-blocking `site.css` with no
risk, but `build.mjs` has no r8 owner, so it belongs to the Final order.
