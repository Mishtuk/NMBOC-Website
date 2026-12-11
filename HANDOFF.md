# NMBOC website project: handoff (always current)

**Read order for a new session:** `CONTEXT.md` -> this file -> board (`node tools/board.mjs read 5`) ->
`DECISIONS.md` -> `PROPOSAL.md`.

- Repo: https://github.com/Mishtuk/NMBOC-Website (PRIVATE), Desktop path `V:\NMBOCWebsite`
- Commit rules: see `CONTEXT.md` (Alex Mishtuk, no AI attribution).
- Team agents: `.claude/agents/`. Research: `docs/research/`. Reviews: `docs/review/`.
- **Keep this file current.** Update "Now working on" and "Status" after every milestone.

## Current task
- **Task:** D15 concept revamp in `demo/` (kit Flagship tier, local only): new design, real nmboc.com photos, 3D walk-around tour through 7 build phases of 3 building types.
- **Done when:** designer `DESIGN.md` + `COPY.md`, coder build, art-director review 1 + one revision, kit check-site exits 0, shots at 390/1280 light and dark, HANDOFF updated.
- **Out of scope:** any public URL or preview deploy (hard rule 1), contacting anyone, client names or logos on the 3D buildings.
- Still open for the owner: read `GAMEPLAN.md` + `docs/review/reevaluation.md`, approve or change D7, D9, D11, D13.

## Status
- Stage: 0, proposal (before kit stage 1). No gates passed.
- Gift doc for the company: `docs/pitch/website-ideas.md` **v8** (2026-11-25 Laptop: 4 ideas after the planner re-evaluation; v6 accuracy pass, v7 header-phone fix + peer counts, `docs/review/writer-pass-2.md`; PDF still v5, rebuild after the jury). Before that v5 (humble, business-casual rewrite by the writer, 5/5 team vote in `docs/review/team-vote.md`); formal PDF `docs/pitch/NMBOC-Website-Ideas.pdf` built by `python tools/make-pdf.py [--date "December 2026"]`. Earlier: v4 after 3 review loops (`docs/review/gift-review-1..3.md`); last scores clarity 9, tone 8, persuasiveness 8, accuracy 8.
- Research done (2026-11-24): `docs/research/site-audit.md`, `competitors.md` (12 sites), `presence-and-buyers.md`. PROPOSAL.md v1 written.
- Known gaps: LinkedIn, Blue Book, Levelset blocked (403); phone-width screenshot looked clipped but headless Chrome on Windows can't render 390px reliably, so check on a real phone before claiming any mobile layout bug.
- Preview: none. Live: none (and nothing goes public, see CONTEXT rule 1).
- **2026-12-06 Laptop (owner): preview taken offline (D27).** `am-concept-d15` is private, Pages off. Before showing or hosting any build: `node demo/tools/build-pages.mjs` then `node tools/protect-pages.mjs` (needs `cd tools && npm install --no-save --no-package-lock esbuild@0.24.2` once). Next for the owner: Cloudflare account for a login-gated link (optional).
- Owner starts at NMBOC on 2026-11-30. 60-day review is around 2027-01-29. Nothing is shown to the company before then.

## Now working on
- **2026-12-10 night Desktop ROUND 9 (owner, before bed: full review team, fix 3D models, critique every page, judge + 5 jurors + mediator decide, no questions, work all night).** Branch **`desktop-r9`** (not main, so the Laptop's unpushed r8 A1/C1 work is safe). Backup of the folder before the pull: `V:\Backups\NMBOCWebsite-2026-12-10`. Brief: `docs/review/r9/brief.md` (team, models, order of work). r8 ruling stands (its G items are built, not re-voted). Files as they land: `docs/review/r9/{models-review,scan,critique-pages,candidates,mediation,ruling,orders,log}.md`, `jury/*.md`; shots `.work/shots/r9-before/`, `.work/shots/r9-models/`. Server already on 127.0.0.1:4321. DONE + pushed (2026-12-11 06:50, 231/233 tests, only the 2 staleness tests red): reviews (models-review 37 defects, scan, critique-pages 83 findings); Q1 QA tools edb97aa; 3D models M-A + M-B ecc328d (A/B/C cameras, ghost roof deck, black SUV, solid trees, ground token, HQ trees, real-store towns, shimmer E 1837->301, F 1228->349, G 1523->182); r8 A1+A2 5856727 (G1, G3, G4, G18-G20, phase-dot CSS; markup contract in r9/log.md "A2"). Work stalled about 23:05-06:45 (session paused, probably the usage limit). RUNNING: workflow jury (5) -> mediator -> judge -> boss (`jury/*.md`, `mediation.md`, `ruling.md`, `orders.md`); r8 orders B1 (hero), C2 (3D look + elevation tool), E2 (job cards, job page, Projects), D1 (About, Careers). NEXT: boss orders.md wave table; then r8 C3, B2, C4, A3, D2, G10 kill test, Final (stills + hashes), designer review. Open small: delete unused Plex Mono font file; tour hotspots "a11y hot" recheck after 3D edits; Home 390 LCP 2.46 s (font preload vs CSS). Resume: read `docs/review/r9/log.md` and `git status`; uncommitted files belong to the order named last in the log.
- **2026-12-10 Laptop ROUND 8 (owner: "eye catching but not over bearing and simple yet complex"; then "do research and ... use a judge and 7 jury subagents to decide what is good and bad").** Laptop owns demo/, DESIGN.md, COPY.md. Read in order: `docs/review/r8/brief.md`, `ruling.md` (judge: 20 build items G1-G20, cap of 4 new visible things, fact ruling: build-outs cover phases 1, 3, 4, 5, 6; section 7 = tracks, file ownership, order table), `orders.md` (boss, per-order briefs for A2 onward). Inputs: `direction.md` (designer, Fable high; prototype in `.work/r8/proto/`, shots `.work/shots/r8/`), `advisor-look.md`, `advisor-build.md`, `docs/research/r8-restrained-design.md`, `r8-evidence.md`, `candidates.md` (32), `jury/*.md` (7 jurors). Round 7 checkpoint abafdd8 (items 3, 4 half built). PAUSING (owner 2026-12-10: get to a pause point, resume shortly): no new orders start. E1 DONE 919a438. Still finishing, then the lead commits each: A1 header/chrome (Opus high), C1 tour cameras (Opus high), boss `orders.md`. Check `docs/review/r8/log.md` and `git status` to see which of these landed; uncommitted files under A1 or C1 paths are that order unfinished or uncommitted. Rules: one working tree, coders never run git, lead commits source paths per order. RESUME with wave 2 per the ruling table: A2, C2, B1 (after A1 and C1), then E2, D1, C3, B2 -> C4, A3, D2 -> designer kill test for the ghost storefront -> Final (full build, blueprint, 21 stills, all tests) -> designer review, one fix pass. The 2 staleness tests stay red until Final; no hash by hand. OWNER QUESTIONS (do not block): ruling.md section 6.
- **2026-12-08 Laptop ROUND 7 (owner: heavy work now, judge + jury pick 10, high effort on detail).** Laptop owns demo/ until "DONE r7" on the board. Files: `docs/review/r7/candidates.md` (art director Opus high, K1-K25), `jury.md` (Haiku 5 lenses), `ruling.md` (judge Opus high: 10 items, two tracks, at most 2 builders: tour/3D 1->3->7->10, pages 2->4->5->6->8->9). DONE: item 2 Home hero 05c4fe8. RUNNING: item 1 tour page (Opus high), item 4 header/menu/form (Sonnet high). Resume: read ruling.md, build the next unbuilt item per track, commit only that item's paths. Laptop builds: `KIT=C:/Users/alexm/projects/Base-Website-Design-Template node tools/build.mjs` (kit CRLF fix 4381b9b). Extra found: desktop CLS ~0.02-0.07 from the late web font (not preloaded), fix in the shared head at the end.
- **2026-12-08 Laptop (owner: animation must play on the laptop, 3D less taxing): 3D render cost DONE.** Cause: hero drew at DPR 1.5 (2473x1434 canvas) on the laptop iGPU (AMD Radeon integrated) at 26/27/34 ms (phases 0/4/7), so the watchdog dropped to stills. Fixes (hero.js, tour/stage.js): pixel budget `pickRatio()` (hero 1.8 MP max 1.5, tour 2.4 MP max 2, chosen once at load), a slow-GPU tier from 4 timed warm-up renders (>20 ms: lower ratio + 1024 shadow map), shadow map redrawn only when casters change, watchdog ignores hidden/throttled frames and lowers the ratio instead of dropping to stills (stills only if p90 > 40 ms). Real laptop Chrome after: 13/16/19 ms; GL stays on through a scroll. Trade-off: lines a little softer on 1.5x screens (ratio 1.07). Not done (changes the look slightly): replace the env map with a light probe (~3.5 ms), cheaper ground plane (~4 ms). Drawing hash 618fc04903d1 and tour-stills hash updated by hand; rebuild on Desktop (Laptop kit copy adds blank lines). New agents: perf-optimizer (sonnet/high), qa-runner (haiku/low), visual-check (sonnet/medium); boss + advisor now medium effort, mediator haiku/low.
- **2026-12-07 Desktop ROUND 6 (owner feedback on to-do items 7, 4 and r5 list).** Brief `docs/review/r6/brief.md` (T1 tour layout + buttons, T2 vibrant buildings, T3 first-load swap, T4 per-store models, T5 Home latest jobs scattered/smaller, T6 Home careers sizing + Careers depth, T7 site buttons). Boss writes `docs/review/r6/orders.md`; researcher writes `docs/research/store-refs/` (Chrome in use by it); builds follow the orders; log `docs/review/r6/log.md`. Resume: read orders.md + log.md, run the next unbuilt order.
  DONE + pushed: 1e276cd (T1 tour layout, T2 clear-day 3D, T3 hero first paint, T5 jobs stagger, T6 careers), cc26b9c (T7 buttons), c054491 (tour first-load still, HQ clear-day). Tests 191/191, check-site PASS on 14 pages.
  2026-12-07 late: pushed 441e366 (Ocean City F, Sunnyside to 8, dark brighter), aaf1a45 (Home ad-2), 37f5195 (Staten Island G, real-store views). Art review 2: 0 Blockers (Home 4, Tour 4, Careers 4.5, Buttons 4.5). ad-2 #5 DONE 4513f01 (tour controls in markup, CLS ~0; 193 tests). ROUND 6 BUILT; waiting on the owner's look. Small open: tour panel photo still arrives with JS; ?phase=N / v=walk links show the default hint until JS. Next if asked: more store models (data/jobs.json), a 3rd art review. Owner to-do items 14-20 added to docs/TODO.md.
  2026-12-07 night: ALL of the below COMMITTED + pushed 43a2f24 (191/191 tests, check-site PASS). Home hero = skeleton line drawing from the current model, no swap, no hero image download (desktop FCP 416->392 ms, 3D live 2.9->2.6 s). RUNNING: tour-builder (ad-1 items 5/8, b/c stills, picker aria-pressed, Sunnyside to 8, store #2 Ocean City). NEXT: store #3 Staten Island, then art director re-review (ad-2). Note: Claude-in-Chrome rAF runs at 2 fps when its window is hidden; not a site bug, measure in headless.
  (history) 2026-12-07 later (all done except the hero): owner rejected the jobs stagger -> aligned cards with real-data descriptions + crisp sizes (brief "Owner correction on T5"); ad-1 Blockers 2-4 + Shoulds fixed; Sunnyside model E (7.5/10, opens from its Project models card); owner wants the Home hero back to the SKELETON line-art look from the updated model + faster load (brief "Owner change on the Home hero"). Opus hero coder resumed after the usage reset; when it reports: node --test green -> commit all -> tour-builder: ad-1 items 5, 8, b/c stills reshoot, picker aria-pressed, Sunnyside to 8, stores #2 Ocean City and #3 Staten Island.
  (older) RUNNING: tour-builder T4 store model #1 Ross Sunnyside NY (+ tour-stills staleness test); art director review -> docs/review/r6/ad-1.md. NEXT: fix ad-1 Blockers/Shoulds, then store models #2 Ocean City (facade inferred) and #3 Staten Island.
- **2026-12-07 Desktop: owner to-do `docs/TODO.md` ALL 13 ITEMS BUILT.** Done: 3, 4, 9-12. Built, waiting on owner's look: 1 (HQ 8.0), 2 (A/B/C 8.1), 5 (only brands with real job photos clickable; 12 plain logos until photos exist; no public photos of NMBOC work for them), 6 (speed, numbers in docs/review/todo-6-speed.md; 4G phone slightly slower), 7-8 (tour stepper + recent projects), 13 (services mega menu). Optional polish: A side-view car, excavator slab, soil streaks; unused .ph-tag CSS.
- **2026-12-04 Desktop (owner: take over, keep working unattended, as many refinement loops as possible).**
  Desktop owns round 2. W5 copy prep done (`docs/design/copy-r2.md`, fact-check PASS, 07f9438). Running: W2 review 2
  (Opus/medium). Pipeline: W2 until PASS (3+ rounds) -> W3 -> W4 -> W5 -> close-out L12-20 -> jury -> extra loops.
  Desktop has an hourly heartbeat that restarts the next step if idle. PREVIEW (owner 2026-12-04): publish to
  am-concept-d15 every 5 finished loops (build/fix/review = 1 loop) from a committed tests-green state, plus the last loop.
  Loop counter (round 2, Desktop): 32 done, ROUND 2 COMPLETE (final preview 5694f94).
  Round 3 (Desktop, 2026-12-04): owner requests in docs/design/owner-requests-r3.md (HQ model from Earth/Maps refs, phase timeline line+dots, news reels, AI logo upscale, asymmetric layouts, security, Build-as-you-scroll hero). Running: builder timeline+reels (main), HQ model (worktree), logo upscale, AD audit -> docs/review/r3/audit-1.md, security review -> docs/review/r3/security.md. Next: merge HQ, fix audit-1 + security Fix-now, then Build-as-you-scroll hero, then review loops; preview every 5 loops. Loop counter (round 3): 20 DONE. AD review-3 4.3/5 (from 3.9), "more AD loops = churn after this"; final fixes 44c79dc (phone hero shows the model, eager still) + 36f4d15 (S3-3..N3-4; D22 closes before/after). 154 tests, kit check clean on all 37 pages. Final preview 20da56f (noindex, CSP). WAITING ON OWNER: (1) OK to browse NMBOC Instagram in owner's signed-in Chrome for older brand photos (logged-out route blocked; 640px only -> upscale); (2) real-phone check; (3) is the "in construction" store list OK to show (security review M3). Open minor: tour 390 first building switch 7-pt luminance jump; hero phase cards captions have no confirmed job data. Effort rule: Opus high only for detail-critical (Home hero, header, final pass); lean elsewhere.
  Round 4 (Desktop, 2026-12-05) DONE, preview fe6e776 (source 3da9f00): Home 3D flicker fixed at the root (depth pre-pass, fixed draw order, faces behind edges, no DPR flip, lot stripes as one texture; meter demo/tools/qa/flicker.mjs, phones about -55%, 1440 mostly thin-line motion left); hero framing clears the phase card (roof ring 167-283 px clear); lots per docs/research/parking-lots.md on anchor/inline/pad; phase-7 NMBOC service van + handyman (scroll-driven on Home, once on tour, end state for reduced motion); HQ rebuilt from owner photos (downloads/refs/hq, D24: old HQ limits retired, logos/wording kept, never Google imagery); Home spine removed; Instagram lede removed; need-cards ~355 px; brand viewer finished-first, +Michaels/TJ Maxx/CAVA/Petco (16 brands still no photos); tour phase bar bigger + docked panel tidy. 158 tests, kit check PASS. OWNER ANSWERS 2026-12-05: Instagram in signed-in Chrome OK (read-only, brand photos; agent running); in-construction store list OK; phone check later by owner; HQ: green lawns, corner monument sign (downloads/refs/hq/112834-corner-sign.png), flagpole by the left entrance DONE 4014202, preview 3eef023; owner said HOLD major work until the usage reset (2026-12-05 ~14:40). NEXT SESSION: (a) a season switch in the colours UI: snow look + Christmas look (flagpole lights, blow-mold Santa sled + reindeer with lights, steady/slow lights only); (b) Instagram brand photos pass 4: method + stop point in docs/research/brand-photos.md (nothing fetched yet).
  Round 4 LOOP (owner away, "judge and jury" decides, no questions; docs/review/r4/): seasons switch DONE (default in demo/public/js/theme-init.js `const SEASON`, D26); HQ grass/sign/flagpole DONE; Instagram pass 5 DONE (+Five Below 4, dd's 2, Starbucks 1; 13 brands have no NMBOC post). Batch 1 (jury.md) ALL DONE: facts box, service-page blocks, forms panel, loading colours (--ph), footer nationwide line, trust row (founding 2001 per CONTEXT), careers wording (no live postings), 404, a11y audit (6 fixes; slider has no Pause by owner's design), phone perf (CLS 0 on projects/tour; job-page LCP ~3.0 s on local HTTP/1.1, re-measure live). Batch 2 (jury-2.md): related links, JSON-LD checker (0 errors), og images (32/34), alt text, dark sweep (0 fails), proofread, projects brand/state filters DONE; tour phone controls IN PROGRESS. Preview 82891ac (source d1e79cf). Open flags for owner: features.html "built to WCAG 2.2 AA" wording; "Retail construction" vs "Ground-up retail construction" naming; restaurant-pad details in ground-up phases. Batch 3 (jury-3.md): hero captions (phase 1 reverted: skid-steer shows another firm, noLead), wording flags, news pages (55 /news/*), job-page LCP (live: Burlington 3.07 s, others pass; next lever a 720w hero variant), Five Below Staten Island job + brand page (Gaithersburg/dd's/Starbucks skipped: captions don't confirm NMBOC) DONE. RESUMED after reset: B7 kept (tour switch max luma jump 7 -> 2.4, c4ff2e7); B8 QA gate PASS on all 94 pages (2d4d169). Preview 25f311e (source 2d4d169): 94 pages, all noindex + CSP, 0 JSON-LD/og/canonical. Batch 4 (jury-4.md): news filters DONE, Home reels already auto-pick newest 8 (test added), poster focal needs owner call. Jury verdict: STOP the loop (low returns). FINAL preview f52bfc2 (source e9a1cad), 94 pages, 188 tests. Owner summary + open questions: docs/review/r4/summary.md. Loop stopped, heartbeat cron deleted; restart only on a new owner brief.
  Detail pass 2026-12-05 (owner: "make the building as detailed as possible"): Home hero store (anchor.js) gets real
  structure (HSS columns + plates, Warren joist girders, open-web joists, deck, tilt-up joints + pipe braces, truck crane),
  real RTUs (kit.js rtuUnit: curb, louvres, fans, panels, economizer) with gas/conduit runs, exhaust fans, hatch, skylights,
  drains, coping/cornice/pilasters, storefront doors, canopy lights, bollards, FDC, rear dock (levelers, seals, bumpers,
  canopy, truck), compactor, enclosure, ladder; cars (sedan/SUV/pickup, paints as vertex colours on the scheme's wall
  colour) and shade trees (bare in snow) for all lots; HQ roof per docs/research/hq-roof-spec.md. Phones build without
  sub-pixel parts (Builder.fine). Refs: docs/research/store-detail.md. Open: flipbook stills media/model-a-* predate it.
- **2026-12-04 07:00 EST, Laptop -> Desktop: handover done. Desktop owns demo/, DESIGN.md, COPY.md (board 11:51Z).** Round 2: W1 PASS, W6 3D PASS (merged), W2 header
  build 1 + review 1 (FIX: 2 Blocker, 6 Should, 3 Nice) + **fix 1 done and committed** (all 11 items; see
  `docs/review/r2/W2-build-1.md` "fix 1"; demo `node --test` 123/123, check-site PASS on all pages in `.work/w2/`).
  **NEXT: W2 review 2** (art director, `docs/review/r2/W2-review-2.md`), then W3 images -> W4 brands -> W5 pages.
  W7 search-ready status: check its worktree (`.claude/worktrees/`, untracked, Laptop only). Run tests from `demo/`
  (root `node --test` fails on a path). Live https://mishtuk.github.io/am-concept-d15/ = refine-1 L10 progress build
  (2026-12-03 21:20 UTC); no round-2 work published yet; publishing stays the owner's call.
- **2026-12-03 22:25 UTC, Laptop: continuing Desktop's refine round 2 (owner).** Desktop (15:54-17:04 local) did
  refine-1 loops 7-11 (L10 published a progress build to am-concept-d15; L10 art review 4.4/5, L11 fixed all 21),
  then round 2 planning: owner's 24 items (`docs/design/owner-requests-r2.md`), plan `docs/review/loop-plan-r2.md`
  (W1-W7, each build -> review -> fix until PASS), spec `docs/design/refine-2.md` (amended with
  `docs/research/design-inspiration-r2.md` + `competitors-r2.md`; Paramount Realty = what-NOT-to-do), jury D18
  (`jury-r2.md`), research `recent-work-2.md` + `news-posts.md`. Refine-1 loops 12-20 are the round-2 close-out.
  Running now: W1 build (main tree), W6 3D (worktree), W7 search-ready (worktree), and a Chrome photo pass for 4 new
  job posts (Landmark Cafe Ocean City NJ, HomeGoods Woodbridge NJ, Ross Lake Grove NY, unnamed glass post) into
  downloads/media/social2/. Next on Track A after W1 PASS: W2 header -> W3 images -> W4 brands -> W5 pages.
  Reviews go to `docs/review/r2/<W>-review-<n>.md`.
- **PAUSED 2026-12-03 evening (Laptop, owner: "find a stopping point"). Refine round 1 (D19) loops 0-6 DONE, loop 7
  PARTIAL. All committed; `node --test` 93/93. Laptop releases demo/, DESIGN.md, COPY.md (claim on the board first).**
  How the loops run: `docs/review/loop-plan-r1.md` (table) + `docs/review/loop-brief.md` (shared instructions; each
  loop agent gets a one-line prompt "Read and follow loop-brief.md. You run Loop N. Focus: ..."). Results/open items
  per loop: `docs/review/loop-log-r1.md`. Lead commits after each loop (author Alex Mishtuk, no AI lines).
  Done: L0 bigger logo (phone mark crop) + retail-only copy; L1 Colors (0 contrast fails); L2 slideshows/viewer;
  L3 tour (live CDP tests); L4 text items; L5 art director r1-1 = 4.0/5, 21 findings (`art-direction-r1-1.md`);
  L6 all 21 fixed (65px phone header, no duplicate photos, fit-to-width 3D camera, outline brand masks).
  L7 partial: fixed bid "Other" step check; NOT yet: check-site on all 14 (run request-a-bid first), keyboard on
  tour controls, slideshow/viewer keyboard re-run, 200% zoom visual, focus-ring contrast in dark + Terracotta.
  NEXT: finish L7, then L8-L20 per plan (L10 = art director 2 + publish a progress build to am-concept-d15),
  then the jury, then publish final + board post.
  Owner rules from this session (also in CONTEXT): conserve tokens (Sonnet/medium loops, Opus only for art director,
  short prompts, lead doesn't re-verify); open questions go to a JURY, not the owner: now 5 lenses voted by ONE
  Haiku/low agent in one call (D21, `docs/review/jury-r1.md` for the format); retail-only copy; owner sends feature
  requests mid-run -> relay to the running agent.
  Tools: true-390 screenshots `node demo/tools/qa/shots.mjs` (CDP helper `demo/tools/qa/cdp.mjs`); headless
  --window-size=390 lays out at ~500 wide. Laptop-only (gitignored): `.work/sources-keep/` (logo/brand sources for
  `demo/tools/brand-masks.mjs`), `.work/*.mjs` probes. Live site https://mishtuk.github.io/am-concept-d15/ still shows
  the PRE-round build; publish = `node demo/tools/build-pages.mjs` then commit+push `.work/pages` (noreply email).
- **(superseded by the entry above) PAUSED 2026-12-03 (Laptop, owner: "find a good stopping point"). Refine round 1 (D19), all committed, tests 93/93.**
  Built since the handoff below: Colors control (10 palettes), text/format pass, photo slideshows (side arrows,
  drag/swipe, Pause), real NMBOC logo, brand-logo walls (Home + National accounts), tour transitions + idle glide back,
  plain scroll zooms the 3D model (passes to the page at the limits; zoom kept, only a drag glides back), photo viewer
  (same job by phase + Related work; old lightbox removed), 14 job cards on Projects, same-job hover, tour-panel job
  photos, "Other"/"Something else" choices open a required text box (hidden + disabled otherwise).
  NOT yet run on this build: kit check-site on 14 pages; Projects grid at 390 by eye; hover/drag/reduced motion in a
  real browser. Live site (am-concept-d15) still shows the PRE-round build.
  RESUME ORDER: (1) carry-ins in `docs/review/loop-log-r1.md` (header logo too small; retail-only copy pass, incl. the
  owner question: rename commercial-construction.html -> retail-construction.html?); (2) check-site all pages;
  (3) loops 1-20 per `docs/review/loop-plan-r1.md` (progress publish at loop 10); (4) jury of 20; (5) publish.
  Owner questions open: Middletown PA "retail store" = strip-center (B) or anchor (A)? Page rename OK?
- **2026-12-03 16:10 UTC, Laptop -> Desktop HANDOFF: refine round 1 (D19).** Plan + order: `docs/review/loop-plan-r1.md`.
  Done and pushed: refine-1 spec (`docs/design/refine-1.md`), 10 site palettes (`demo/public/css/palettes.css`), tour
  scene transitions + idle glide back (js/tour/transition.js), real NMBOC logo (`demo/public/media/brand/`), 27
  transparent brand-logo masks (`media/brands/`, `data/brands.json`), 80 Instagram job photos in 14 jobs
  (`data/jobs.json`, media.json `job` field; originals deleted, logo sources in `.work/sources-keep/` on Laptop only).
  IN PROGRESS on Laptop (do not touch demo/ until Laptop posts "released" on the board): a Sonnet coder building
  refine-1 = Colors control on every page, text/format items, photo slideshows (side arrows, drag/swipe, keys,
  Pause/Play), Projects hover phase cycling, real logo in header/footer, logo wall in "Trusted by leading brands"
  (Home) + a row on National accounts. One prefs test fails until that coder updates cleanScheme.
  NEXT for Desktop after "released": (1) job features from loop-plan "Queued before loop 1" (click a photo -> that
  job's photos by phase + Related work; Projects hover uses same-job phases; tour panels show job photos per building
  and phase; gaps: building B has 1 job photo, C has none in phases 1-3 and 6, phase 7 none -> fall back to nmboc.com
  photos); (2) loops 1-20 exactly as the plan table (one agent per loop, Sonnet medium; Opus art director at 5/10/15/20;
  progress publish at loop 10); (3) jury of 20 Haiku jurors on "more loops?"; (4) publish final via build-pages.mjs ->
  am-concept-d15; (5) board post. Owner open question: "Middletown PA retail store" typed strip-center (building B), unconfirmed.
- (nothing claimed on demo/) **2026-12-03 Desktop: "until it is perfect" loops 5-8 DONE. Art director 5.0/5, all 14 pages at 5.0, no design items open.**
  Path: AD5 4.4 (strict 5.0 bar, 34 items) -> AD6 4.7 (15) -> AD7 4.8 (6) -> AD7 re-check **5.0** (`docs/review/art-direction-5..7.md`).
  QA sweep 0 bugs (`docs/review/qa-5.md`). `node --test` 59/59; kit check-site exit 0 on all 14 pages. Shots `.work/shots/loop7`, `loop8`.
  Shooter: waits for image decode; pages over 8100 px are cut (one Chrome capture repeats the header past ~8000 px).
- **D17 LIVE (2026-12-03, Laptop):** https://mishtuk.github.io/am-concept-d15/ (public, noindex, concept bar, no JSON-LD).
  Separate public repo `Mishtuk/am-concept-d15` holds ONLY the built site. This repo is private again (owner, after
  `docs/review/public-repo-check.md`). Update the live site: `node demo/tools/build-pages.mjs`, then in `.work/pages`
  commit (user.email = the noreply address) and push to that repo. Never push this repo's docs or history there.
  F33 done (owner: "business casual"): one pay line above the role list + matching FAQ. Laptop released demo/.
- Result: 14 pages in `demo/` (Home with the 3D model as hero, 3 service pages with 3D stills + "Turn on 3D view", National
  accounts, Virtual tour with Play all phases and phase-7 hotspots -> prefilled Request service, Projects with lightbox and a
  fact-checked 4-row Recent work log, Request service (911 first, call-first), 4-step Request a bid, About, Careers with
  Field/Office filter and "Pay: to be confirmed by NMBOC", About this concept (features, palette chooser, facts to confirm),
  Privacy note, 404). Harbor Navy, light/dark.
- Evidence: `node --test` 58/58; kit check-site exits 0 on all 14 pages (incl. 320px, 200% text, reduced motion); security
  review 0 open FAILs (`docs/review/security-concept.md`); art director 3.5 -> 4.0 -> 4.3 -> **4.5/5, no blockers**
  (`docs/review/art-direction-1..4.md`); shots `.work/shots/final/` (local, gitignored). DESIGN.md + COPY.md are as-built.
- Decisions: D16 (20/20 jury in the owner's place, `docs/review/jury-d16.md`). Plan: `docs/review/d15-plan-2.md`.
- Not verified (needs the owner): a real phone and a real GPU (all WebGL checks ran on SwiftShader).
- Run it: `cd demo`, `npm install`, `npm run vendor`, `npm run build`, `npm run serve` -> http://127.0.0.1:4321/ (local only).
- Optional next (owner's call): AD4 "nice" items (Careers static right column); a second jury/owner look at the copy;
  anything shown at work still follows D4/D7/D11 and the owner's call (hard rule 1: never public).

### D15 state at pause
- Done: DESIGN.md + COPY.md (designer, Opus/high); 3D tour in `demo/public/js/tour/` (3 buildings x 7 phases, orbit/walk, hotspots, theming, WebGL fallback; shots in `.work/shots/tour/`); research `docs/research/online-presence-2.md`; all 147 nmboc.com images in `downloads/media/nmboc/` (90 MB, index.json); palette options in `docs/design/palettes/`.
- Social: `docs/research/social-posts.md` (154 IG captions, ~24 project posts, FB About). **No social photos saved:** Chrome silently blocked the multiple downloads; owner must click Allow for downloads from instagram.com, then resume from https://www.instagram.com/nmboc_/p/DWW-oBeleDZ/ (Mar 26 2026).
- Partial: coder has the foundation (fonts, partials, full `site.css`, theme JS) but no pages yet; exact to-do list in `docs/review/coder-pause-1.md`.
- Waiting on owner: **palette pick** (docs/design/palettes/README.md; lead recommends Harbor Navy); designer's open questions (open roles/pay/benefits).

### D15 resume order
1. Apply the palette pick to DESIGN.md + demo CSS (lead).
2. photo-editor (Sonnet/medium, `.claude/agents/photo-editor.md`): contact sheets -> `demo/public/media/*.webp` + `demo/public/data/media.json`, include `downloads/media/social/`. **Then delete the originals in `downloads/media/` (owner: conserve disk space; web versions live in GitHub).**
3. coder (Sonnet/high) finishes pages, wires photos and the tour, applies COPY.md's tour.json edits, check-site exits 0, `node --test` green.
4. art-director (Opus/medium) -> `docs/review/art-direction-1.md`; coder applies one revision round.
5. security-reviewer (Sonnet/high) -> `docs/review/security-concept.md`; fix fails.
6. Final shots 390/1280 light/dark to the owner; HANDOFF + board.
- Agents in `.claude/agents/` load only when a session starts in this folder; from elsewhere spawn general-purpose with the role file, model and effort from the CONTEXT team table.

## Next up
0. **Owner's website to-do list: `docs/TODO.md` (13 items, 2026-12-06). Work it first, top to bottom; 3D HQ realism is item 1.**
1. 5-juror vote on gift v8 (owner rule before a PDF rebuild), after `docs/review/factcheck-v8.md` says READY | owner: Desktop or Laptop | done when: `docs/review/jury-3.md` 5/5.
2. Rebuild the PDF (`python tools/make-pdf.py`); the current PDF is STALE (v5 text; the note is now 4 ideas) | owner: Desktop (Laptop has no Python).
2a. Bring `request-service-form.md`, `careers-template.md` and `site-requirements.md` in line with v6 (form = later step behind the gates) | owner: writer (Sonnet/high).
3. Owner learns the P1 list in `GAMEPLAN.md` at work (yes/no or names only) | owner: owner.
4. Fetcher (Haiku) re-checks the live site the week before P2 | owner: either machine.
5. Demo from the kit only on a GAMEPLAN trigger (Launch tier, one Request Service page + phone action bar) | owner: boss.

## Waiting on the owner
- [ ] Answers to the open questions in `CONTEXT.md` (learned at work, after 2026-11-30).
- [ ] Decide the terms before showing anything (GAMEPLAN recommends: a favor toward the raise; after a yes, the work goes on the clock).
- [ ] Approve or change D7 (default handover first half of January).

## Later list
- Private demo site (kit stage 1-3), Cloudflare Access preview only.

## Log (newest first)
- 2026-12-03 Desktop (overnight, owner asleep): D15 finished. Boss plan, 20/20 jury (D16), designer amendment, photo-editor (56 photos), tour-builder 3D look pass, coder slices 1-5, fact-check, security review, 4 art-director rounds to 4.5/5, DESIGN/COPY synced to as-built. Efficiency research in docs/research/agent-efficiency.md.
- 2026-12-02 Laptop: owner asked for a Flagship-level concept revamp with a 3D phase tour (D15). Added `demo/` scaffold (three r170 + sharp, local-only server), `tools/fetch-media.mjs`, agents tour-builder, art-director, photo-editor, security-reviewer; team table updated.
- 2026-11-26 Laptop: owner asked to keep job material out of this repo. docs/job/, the job-* agents and docs/review/factcheck-job.md moved to the private repo Mishtuk/work (guide/, .claude/agents/, review/) and removed here. Older log lines below mention docs/job as history only.
- 2026-11-25 Laptop: owner job onboarding guide in docs/job/ (self-contained, movable to the owner's planned AI-helper repo). New agents job-researcher, job-writer, job-teacher (Sonnet/high). Research (docs/job/research/: role and day-to-day from 10+ postings, ServiceChannel provider guide 2026, trades/issues/terms with a 79-term glossary, company and clients), 9 guides (README start-here, day-one cheat sheet, job overview, work-order lifecycle, call intake with a 911-first box, company, glossary, questions to ask, first 90 days), practice set (10 lessons, 16 scenarios, 87 flashcards). Fact-checked (docs/review/factcheck-job.md): safety fixes applied (911-first list, no breaker coaching, gas calls from outside, no promises before facts).
- 2026-11-25 Laptop (record): the 2026-11-24 Desktop audit sent single GET requests to /wp-json/wp/v2/users, /xmlrpc.php, /readme.html and /wp-login.php (no login, no form submits, no edits). Allowed then, forbidden now by hard rule 9a; per proposed D13 nothing shown may mention them.
- 2026-11-25 Laptop (round 3): four planner agents (buyer, company, builder, red team; Sonnet/high) scored every proposal item (`docs/review/proposal-items.md`, `planner-*.md`); strategist (Opus/high) reconciled them (`docs/review/reevaluation.md`). Result: PROPOSAL v6 = showable version (security, playbook, demo, private items moved to GAMEPLAN); lead is now the 24/7 number + Request Service button to a call-first page, the form is a later step behind four gates (who answers after hours, how requests arrive, email delivery test because DMARC is strict, privacy page); gift v8 = 4 ideas, 115 lines. Proposed D9 (terms: hourly, so web work is on the clock), D11 (demo only when NMBOC asks), D13 (what may be shown). Fact-check v8 in docs/review/factcheck-v8.md.
- 2026-11-25 Laptop (round 2): whole-site crawl docs/research/site-crawl.md (12 pages; kit check-site FAIL 78 problems / 12 pages; header has NO phone, 11 of 12 pages no CTA button; 7 unsupported claims; no privacy page; 4 indexable empty archive pages; second 2.93 MB logo + 3.19 MB PNG), peer-scorecard.md (10 similar contractors measured the same way), security.md (passive: apex https->http redirect + no HSTS, lookalike domains unregistered, Yoast 28.9 update, DMARC already reject; www is on WP Engine's network so headers go at WP Engine). PROPOSAL v5, gift v7 (header-phone claim fixed, peer counts), GAMEPLAN security-in-person section. New hard rule 9a (10 s between requests, passive only) after the crawl drew Cloudflare 429s. Fact-check v5 in docs/review/factcheck-v5.md.
- 2026-11-24 Desktop: owner said continue to 100% weekly. Added docs/pitch/request-service-form.md (plain-English starting point for the service team, from site-requirements §3). Then docs/pitch/careers-template.md (careers page, 2-minute apply form, Service Technician post, JobPosting note). Then docs/pitch/google-titles.md (7 pages, lengths checked). Then docs/pitch/logo-alt-text.md + docs/pitch/README.md (index: hand over the note first, the rest only on a yes). Then docs/pitch/big-clients-template.md. All 5 ideas now have a ready starting point ; idea 2 has docs/pitch/speed-and-access-checklist.md (technical steps + CSS for the site maintainer).
- 2026-11-24 Desktop (weekly ~95%, final): gift idea 2 now "Faster, and easier for everyone to use" (adds fonts, keyboard focus outline, link names, zoom from the kit comparison); PROPOSAL v3 has a kit-standards section; PDF rebuilt (6 pages, clean breaks). Gift state: 5 ideas, minor items in docs/pitch/minor-notes.md, juries in docs/review/. Rebuild PDF: `python tools/make-pdf.py [--date "December 2026"]`; check pages: `python tools/pdf-preview.py`.
- 2026-11-24 Desktop: compared nmboc.com with the kit's standards via kit check-site --live (FAIL, 28 problems / 4 pages; passes layout, contrast, headings) -> docs/research/kit-standards-comparison.md. Kit repo untouched. Weekly ~95%: Desktop stopped.
- 2026-11-24 Desktop: PDF page breaks fixed (each idea kept whole, closing questions + thanks on one page; 6 pages). Check pages with `python tools/pdf-preview.py` (needs pypdfium2 + Pillow) -> .work/preview.png.
- 2026-11-24 Desktop: gift cut to 5 significant ideas (minor items -> docs/pitch/minor-notes.md), 5-juror vote (docs/review/jury-2.md), Careers count corrected to 7 confirmed, PDF rebuilt. Weekly ~94%: Desktop stops here.
- 2026-11-24 Desktop: PDF design refined (navy cover band, numbered idea badges, small uppercase labels, outline icon cards, lighter tables, ideas start on page 2, print colours kept).
- 2026-11-24 Desktop: PDF gets an untitled visual overview (7 icon cards, inline SVG) under the intro; card lines live in tools/make-pdf.py CARDS.
- 2026-11-24 Desktop: removed 'At a glance' table and 'When' timing (owner: condescending); friendly idea list, closing as questions + thanks; PDF rebuilt.
- 2026-11-24 Desktop: owner said v4 sounded arrogant -> writer rewrite (humble, business casual), 5-reviewer vote to 5/5 APPROVE, PDF rebuilt.
- 2026-11-24 Desktop: review loops 2 and 3 applied -> gift v4; final handoff at ~92% weekly.
- 2026-11-24 Desktop: review loop 1 (`docs/review/gift-review-1.md`, 60 notes) applied -> gift v2 (84925e3).
- 2026-11-24 Desktop: round 1 research (site-requirements.md, lighthouse.md with real scores), gift doc `docs/pitch/website-ideas.md` (plain-English, owner asked), PROPOSAL v2, D6 (not day one; weeks 2-4).
- 2026-11-24 Desktop: three research files + PROPOSAL.md v1 (8 themes, 4 phases, presenting playbook).
- 2026-11-24 Desktop: repo created (private), board issue #1 pinned, kit agents + templates copied, CONTEXT/CLAUDE/README/HANDOFF written, three research subagents started.
  Round 4b (Desktop, 2026-12-05/06): owner said "jury decides my questions" -> docs/review/r4/jury-5.md. Done: 768w phone hero variants (tools/media-768.mjs; Burlington hero 141->95 KB at Lighthouse phone); job pages Five Below Gaithersburg MD, dd's DISCOUNTS Cheltenham PA, Starbucks Galloway NJ (captions re-read in Chrome, all NMBOC's own) + brand pages; slugs drop apostrophes; Facebook/LinkedIn pass 6: no usable brand photos; 9/11 cover -> NMBOC building photo; phone Home hero redesign (intro first, pinned model + crossfading caption, no text under the model; eaeb02a, ae69239); national-accounts own examples row; 3D detail pass (store phases, real RTUs, cars/trees tinted per scheme, HQ roof per docs/research/hq-roof-spec.md from Google Earth refs in downloads/refs/hq/maps; 00b04ac); stills re-shot. Kit check PASS all 100 pages, 189 tests. Preview f4100e6 (source 1d8cd0e). Open: desktop flicker meter +8-10% from thin detail in camera motion (phone in range); shoot-stills "posters" step expects the old HQ Home stage (posters unused).
  NEXT (owner reminder list, do later, not now): docs/design/owner-requests-r5.md (logo wording + font match, tour layout, buttons site-wide + walk hint, per-store high-detail models from Maps/Earth refs, Home black SUV with logo, smaller Home careers images, deeper Careers page, no AI-generated images).
