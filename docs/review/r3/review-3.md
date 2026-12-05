# Round 3 art-direction review 3 (2026-12-05)

Reviewer: art director, judged the way the owner would. Read-only: no site files changed. Main at 90cd563 (0e34cc2 + HANDOFF).
Evidence:
- Full pages: `.work/shots/qa/<page>-<1280-light|390-light|1280-dark>-<n>.jpg` (`node demo/tools/qa/shots.mjs "" "" 1280-light,390-light,1280-dark`). 0 console errors, no horizontal scroll on any page; only small target is the honeypot input (expected).
- Extras: `.work/shots/r3rev3/*.jpg` from `node .work/r3rev3-extra.mjs`: generated pages (projects/homegoods-brick-nj, brands/marshalls, where-we-build/maryland), open Services dropdown, tour viewport 1280/390, Home hero at 0% / 45% / 92% of the hero and 3 points after it (1280 and 390), reduced-motion Home.

## Score

| Area | Score | r2 | Why |
|---|---|---|---|
| Look | 4.3 / 5 | 3.9 | Hero still the best thing (blueprint to finished store, steady lighting, care popovers on the storefront). The rest now has photos in every page head, a dark facts band, the spine line and draw-on rules. Upscaled photos hold up at 1280. |
| Design | 4.2 / 5 | 3.7 | RBO, GU, FM, Careers, Latest jobs and generated pages are now rails / offset pairs; nothing is a centred stack any more. Left weak: the same 27-logo wall on Home, About and NA, and Projects captions. |
| Code | 4.3 / 5 | 4.2 | view() timelines guarded, view transitions in, no overflow. Fallback still image still `loading="lazy"` (r2 S-R11 not done). |
| Function | 4.4 / 5 | 4.3 | Header, dropdown, news slider with 8 dots, tour side panel, hotspots, filters, forms all work. |
| **Overall** | **4.3 / 5** | 3.9 | |

**Two sites?** Mostly no longer at 1280. The spine line and the rail rules carry the hero's drafting look down the page, and the first section after the hero ("Three ways", home-1280-92) sits in the same grid as the hero card. The remaining gap is the phone: at 390 the first screen is all text (home-390-0) and the model only appears after a scroll, so the "amaze" is hidden exactly where most people will open it.

**Owner test.** Jumbled: no (RBO fixed). Barren: no (generated pages have photo heads and full galleries). Centred: no page reads as one centred column. Dull: much less; still same-y in the logo walls and the 4-up grids. Business-appropriate: yes, with one photo risk (S3-3).

## Review-2 items: landed?

| Item | Result | Evidence |
|---|---|---|
| B-R1 RBO jumbled | Pass | All bodies at one left edge, 5-cell phase row, P4 photos; H 2,756 (target ≤ 2,800). rbo-1280-light-0 |
| B-R2 Generated pages | Pass | P2 photo heads (eager, fetchpriority high, ~32% of viewport + text), 3D tour pair, brand gallery lead photo spans 2x2. projpg-1280-0, brand-1280-0 |
| B-R3 Tour controls gutter | Pass | Tour info panel docked as a right column; controls inside the canvas column. tour-vp-1280 |
| B-R4 Motion W1 + W2 | Pass | `animation-timeline` rules present, rail marks draw on (home-1280-92 vs full-page capture mid-state). |
| S-R1 Careers band | Pass | Photo about 64% of first view, panel clear of the worker. careers-1280-light-0 |
| S-R2 Ground-up | Pass | Seven phases as P1 rail with numbered rows. gu-1280-light-0 |
| S-R3 FM lower half | Pass | P2 pair + rails. fm-1280-light-0 |
| S-R4 Latest jobs P1, no mono status | Pass | Rail + table, status in body font; only dates mono. |
| S-R5 Facts one size | Pass | Four `dd` all 35.84 px; About facts on one row. |
| S-R6 Named captions | Half | 0 "NMBOC job photo". Projects grid line 1 is still the status ("Finished"), and some cards fall back to "Retail interior"; hero phase cards 1-5 say "Real NMBOC job" with no store. Hint line still on its own row. |
| S-R7 News controls | Pass (replaced) | Drag slider with 8 dots, no buttons. home-1280-after2600 |
| S-R8 Initials ghost text | Pass | Clean two-letter frames. about-1280-light-0 |
| S-R9 Careers FAQ rail | Pass | All `.rail-body` at x=446. |
| S-R10 View transitions | Pass | `@view-transition` rule present; project pages carry `view-transition-name`. |
| S-R11 Fallback still eager | **Fail** | `index.html` line 109 `.build__still img` still `loading="lazy"`, no fetchpriority. |
| N-R1 Before/after | Not built | No range input on project pages. |
| N-R2 Projects lead card | Pass | Sierra card 2x2. proj-1280-light-0 |
| N-R3 Brackets | Pass, 1 leftover | Galleries clean; NA 390 still brackets the facts box (not an image). na-390-light-0 |
| N-R4 Request service duplicate | Pass | One emergency line. |
| N-R5 About states | Not checked by eye | |
| N-R6 Spine line | Pass | Dot per rail H2, line in the 16 px gutter, never over text. home-1280-after900 |
| N-R7 Services dropdown | Pass | Panel under the rule, thumbnails, two-line items, no clash with the hero card. dropdown-1280 |
| r2 B7 leftover: tour "Building" label mono | **Fail** (2nd review) | tour-vp-1280, tour-vp-390 |

Count: 19 pass, 1 half, 2 fail, 1 not built, 1 not checked.

## Fix list

"Shots" = `node demo/tools/qa/shots.mjs "" <key> 1280-light,390-light,1280-dark`, judged by eye. Items marked **(detail)** need pixel judgement: give them to the stronger model.

### Blocker

None. Nothing on the site would embarrass the owner in front of the bosses.

### Should

**S3-1. Phone hero shows the model in the first screen** (index.html `#build` hero, site.css hero rules under 820 px) **(detail)**
- Now: at 390x844 the first screen is eyebrow, H1, lede, buttons, 911 box, links; no model, no photo (home-390-0). The owner's "grasp the reader" moment starts only after a scroll.
- Change: at < 820 px put the sticky model frame (or the `model-a-6` still before WebGL is ready) above the hero copy as a band of `min(42svh, 360px)`, then H1, lede and the two buttons. Move the 911 box and "Open the full tour / Skip the build" below the buttons as one quiet row, or into the first phase card. Keep the sticky behaviour that already works at 45% (home-390-45).
- Accept: at 390x844 light and dark, ≥ 30% of the first viewport is the model or still, the H1 and "Request service" are still above the fold, and the scroll build still runs. Reduced motion: the still shows.

**S3-2. Fallback still eager (r2 S-R11, carried over)** (demo/public/index.html line 109 and its source template)
- Change: on the `.build__still img`, remove `loading="lazy"`, add `fetchpriority="high"`.
- Accept: grep shows no `loading="lazy"` on that img; with reduced motion emulated, a shot 100 ms after load shows the still.

**S3-3. No other company's branding as a page's lead photo** (tools/seo-pages.mjs head-photo pick; brands/marshalls.html is the case found)
- Now: the Marshalls brand page head and gallery lead is a worker in a "CARR & DUFF" hoodie. On a page that says "Our work for Marshalls" that reads as another contractor's job.
- Change: add an exclude list in the photo data (e.g. `noLead: true` on that slug) and skip excluded photos when picking the head / lead photo; fall back to the next newest. Check all generated heads and the Home/About/Careers bands for third-party logos on clothing or vehicles.
- Accept: no page head, gallery lead or band photo shows another company's name; Marshalls head shows an NMBOC crew or the finished store.

**S3-4. Captions say the store, everywhere (finish r2 S-R6)** (projects-core.js caption builder; index.html hero phase cards)
- Change: Projects card line 1 = store name ("Sierra"), line 2 = "Bridgeville, PA · Finished · 6 photos". Loose photos without a job: "Phase n · Phase name", never "Retail interior". Hero phase cards: "Real NMBOC job · Brand, Town ST" on every phase that has a job (phase 6 already does). Move the Projects hint ("Open a card to see every photo...") into the filter legend or drop it.
- Accept: every Projects card's first caption line is a brand or a phase name; every hero phase card names its job or says only "Real NMBOC job" when no job data exists; Projects head ≤ 220 px tall at 1280.

**S3-5. Tour picker label and phase number match the site** (tour.html "Building" label; tour panel number)
- Change: "Building" label → body font, 600, step--1, `--muted`, no mono, no letter-spacing. Panel number "6" → "06" in the same numeral style as the Home phase cards.
- Accept: 0 mono elements on tour.html outside code; panel numeral matches Home's "04" style.

### Nice

**N3-1. Logo wall once, not three times** (about.html "Who we work for", national-accounts.html) - Home keeps the full wall. About drops it (its "Retail we serve" photo tiles already say this); NA keeps 8 logos + "and more". Accept: the full 27-logo grid appears on one page.

**N3-2. NA facts box without brackets** (national-accounts.html) - brackets are for the one hero image; remove them from the stats box. Accept: no `[data-frame]`/bracket on a non-image.

**N3-3. Project page: head photo not repeated in the gallery** (seo-pages.mjs project template) **(detail)** - the head photo is also the third gallery photo directly below (projpg-1280-0). Either skip it in the gallery or keep it and choose a different head. Accept: no photo appears twice in the first 1.5 viewports.

**N3-4. Before/after (r2 N-R1)** - build only if at least 3 jobs have both a phase-1 and phase-6 photo of the same view; otherwise close it as "not enough material" in DECISIONS. Accept: either the slider on those pages or a one-line decision.

## Is this churn yet?

Yes, after this list. The site is at 4.3 and every review-2 blocker landed. S3-1 (phone hero) and S3-3 (photo risk) are the only items an owner would notice; the rest is finish. Do S3-1 to S3-5 in one loop, re-shoot, and stop art-direction loops there. Further score now comes from owner feedback and real content (more jobs with photos, the Ivyland HQ model reviewed by the owner), not from another review pass.

## Order for the builder

S3-2 (2 min), S3-5, S3-4, S3-3, S3-1 (stronger model), then Nice. After each: shots for that page (1280-light, 390-light, 1280-dark) and `split-phrases.mjs`; at the end check-site on all pages and a reduced-motion pass.
