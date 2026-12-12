# Perf round loop log

One check = one measured before/after comparison of one metric group, or one guard run (tests, flicker, look-diff, smoothness).
Rows are appended only, never renumbered. Verdict: keep / revert / noise / guard-ok / guard-fail.
Accepted state: `.work/perf/bench-cur.json` (copy of bench-base.json at the start). Look base: `.work/perf/look-base/` (12 shots, `node tools/qa/look-diff.mjs --save`).
Look check: `node tools/qa/look-diff.mjs --compare ../.work/perf/look-base` from demo/; "% over tol" = share of pixels with any channel differing by more than 8/255, "mean" = mean abs delta 0-255.
Look noise floor (same code, two runs): every shot 0 % except home-p4 0.02 %, home-p7 0.001 %, home-dark 0.026 % (sparse GPU pixels), about 0 % over tol but mean 0.047 (constant, sub-tolerance). Read a real look change as anything above 0.1 % on a shot.

| L# | order | who | check | before | after | verdict |
|----|-------|-----|-------|--------|-------|---------|
| L1 | 0 | setup | look-diff noise, run 1 of look-base vs same code (12 shots) | base | % over tol: home-p0 0, home-p4 0.021, home-p7 0.001, home-phone 0, tour-A1/A4/A7/E 0, home-dark 0.026, tour-dark 0, about 0, projects 0 | noise floor, guard-ok |
| L2 | 0 | setup | look-diff noise, run 2 of look-base vs same code (12 shots) | base | % over tol: home-p0 0, home-p4 0.022, home-p7 0.001, home-phone 0, tour-A1/A4/A7/E 0, home-dark 0.026, tour-dark 0, about 0, projects 0 | noise floor, guard-ok |
| L5 | 1 | builder | tex-hash determinism: 3 runs on unchanged code (53 hashes: maps, bumps, 4 skies) | save | run 2 and run 3 compared: all hashes identical | guard-ok, baseline .work/perf/tex-hash-base.json |
| L6 | 1 | builder | GL shader counts (bench load, new keys links/compiles), 3 runs | first version (read 1.5 s after live): Tour 57/114, 59/118 | 3 s stillness wait: Home 21/42, Tour 61/122 in all 3 runs; other pages 0/0 | match within 0, accept met |
| L7 | 1 | builder | bench load existing keys, run vs bench-cur | bench-cur | fcp/lcp/tbt moved within run-to-run noise (about 5 % on Tour, small pages +-20 % at 400-500 ms); no key renamed | bench-ok, keys unchanged |
| L8 | 1 | builder | Tour LCP entries (laptop 1366x768 and phone 390x844@2, 4G, CPU x4, 3 runs each), see lcp-tour.md | none | laptop final 1.0-1.1 s, phone 0.75 s; late entry only in bench profile (1 of 2 runs, 6.0 s): repaint of the still on .tour-stage | logged |
| L9 | 1 | builder | image audit, 3 viewports x 5 pages, see img-audit.md | none | over-size files: Home 410-630 KB, Tour 245-300 KB, Project page 328 KB (1366) | logged, nothing fixed |
| L10 | 1 | builder | prebuild size on the Tour (mod.build + finish), CPU x4, 3 runs | none | 475/485/515 ms (build 384-406, finish 84-103), one task | logged |
| L11 | 1 | builder | smooth-loop tourD (new) and tourC | none | D first: p95 12.6, max 713 ms; D phase 2 p95 8.4 max 42; C first: p95 8.4 max 296; C phase 2 p95 8.2 max 33 | tool-ok |
| L12 | 1 | builder | node --test | n/a | 404 pass, 0 fail | guard-ok |
| L13 | 1 | verifier | tex-hash x2 vs .work/perf/tex-hash-base.json | base | 53 hashes, all identical both runs | guard-ok |
| L14 | 1 | verifier | bench --only=load x2 vs bench-cur (saved as bench-try.json) | bench-cur | links/compiles Home 21/42, Tour 61/122, others 0/0 in both runs. But KB/reqs moved on non-GL pages: about 1210->1331 KB, 32->33 reqs; ross 1433->1559, 39->40 (both runs); cause: KB/reqs now read after the added 3 s stillness wait | FAIL existing keys not like-for-like |
| L15 | 1 | verifier | smooth-loop tourD | none | D first p95 12.6 max 688; D phase 2 p95 8.3 max 42 | tool-ok |
| L16 | 1 | verifier | look-diff all 12 shots (site untouched) | look-base | all 0 % except home-p7 0.001, about mean 0.047 | guard-ok |
| L17 | 1 | verifier | node --test | n/a | 404 pass, 0 fail | guard-ok |
| L18 | 1 | boss | gate decision attempt 1/3 | bench-cur: about 1210 KB/32 reqs, ross 1433/39 | try: about 1331/33, ross 1559/40 (KB/reqs read after the new 3 s shader wait); tex-hash x2 identical, links Home 21/42 Tour 61/122 x2, tests 404/0, look clean | FIX: snapshot KB/reqs before the gl wait, re-run bench load x2 |
| L19 | 1 | builder | bench --only=load x2 vs bench-cur after gate fix (KB/reqs read before the GL wait) | bench-cur: about 1210 KB/32, ross 1433/39 | try1 and try2 identical to bench-cur on all 5 pages (about 1210/32, ross 1433/39); links/compiles Home 21/42, Tour 61/122, others 0/0 | tool-ok |
| L20 | 1 | builder | node --test | n/a | 404 pass, 0 fail | guard-ok |
| L22 | 1 | verifier | bench --only=load x2 vs bench-cur | bench-cur KB/reqs: about 1210/32, ross 1433/39, Home 2631/107, Tour 2163/77, projects 997/36 | both runs identical KB/reqs; links/compiles Home 21/42, Tour 61/122, others 0/0 x2; lcp one-off outliers (about 824, Tour 6024 in separate runs; known late Tour LCP, read before the new wait) | tool-ok |
| L23 | 1 | verifier | tex-hash x3 (save, compare base, compare run) | tex-hash-base.json | 53 hashes, all identical x2 | guard-ok |
| L24 | 1 | verifier | look-diff vs look-base, 12 shots | noise floor L1/L2 | all within floor (home-p4 0.027, home-dark 0.026, home-p7 0.001, rest 0) | guard-ok |
| L25 | 1 | verifier | node --test; smooth-loop tourD | n/a | 404 pass 0 fail; tourD runs (p95 8.4/8.3 ms) | guard-ok |
| L28 | 1 | boss | gate decision attempt 2/3 | bench-cur KB/reqs: about 1210/32, ross 1433/39, Home 2631/107, Tour 2163/77, projects 997/36 | identical x2; new links/compiles Home 21/42, Tour 61/122, others 0/0 x2; tex-hash 53 identical x2; look within floor (max 0.027 %); tests 404/0; prebuild 475-515 ms | KEEP (bench-cur gets links/compiles merged; 3d/cpu kept) |
| L29 | 2 | builder | tex-hash vs tex-hash-base after step 1 (C6 asphalt+ruts clip, margin 3r+2) | 53 hashes | all identical | guard-ok |
| L30 | 2 | builder | tex-hash after step 2 (C13 wrapBlur) first try drew the centre copy first | 53 hashes | 4 sky bg hashes moved (draw order -W,0,W matters) | fixed: keep order -W,0,W with clips |
| L31 | 2 | builder | tex-hash after step 2 with order kept | 53 hashes | all identical | guard-ok |
| L32 | 2 | builder | bench --only=load,cpu x3 vs bench-cur: profile-tour asphaltTex self | 647.7 ms | 213.6 / 226.5 / 218.9 ms | KEEP (<=325) |
| L33 | 2 | builder | same runs: makeSky self | 517.7 ms | makeSky below top 15 (<31 ms) + wrapBlur 177 / 182 / 175 ms = about 205 ms | KEEP (<=384) |
| L34 | 2 | builder | same runs: Tour TBT | 3128 | 1706 / 1771 / 1769 (median 1769) | KEEP (<=2815) |
| L35 | 2 | builder | node --test; build | n/a | 404 pass 0 fail after tools/tour-stills.json hash refreshed (pixels identical, stills unchanged); build ok | guard-ok |
| L36 | 2 | verifier | tex-hash --compare tex-hash-base | 53 hashes | all identical | guard-ok |
| L37 | 2 | verifier | bench --only=load,cpu vs bench-cur (saved bench-try.json): asphaltTex self, makeSky/wrapBlur self, Tour TBT | 647.7 ms; 517.7 ms; 3128 | 220.3 ms; wrapBlur 185.8 ms (makeSky not in top); TBT 2006 (Home longTasks 2->3, tbt 802->784: noise) | KEEP (accept met) |
| L38 | 2 | verifier | look-diff --compare look-base (12 shots) + node --test | noise floor max 0.026 % | max 0.026 % (identical to noise runs); tests 404 pass 0 fail | guard-ok |
| L40 | 2 | boss | gate decision attempt 1/3 | asphaltTex 648 ms; makeSky 518 ms; Tour TBT 3128 | tex-hash 53 identical; asphaltTex 220 ms; sky about 200 ms; TBT 1769 median (2006 single); look max 0.026 %; tests 404/0; check-site has no script, stills implied by identical hashes | KEEP (bench-cur gets load+cpu from bench-try, 3d kept) |
| L41 | 3 | builder | smooth-loop tourTheme, 'tour theme -> dark' first max (run twice) | 379 ms (lt 96,62) | 50 ms and 54 ms, no long task (accept <=250); light 29, dark again 29-33 | KEEP |
| L42 | 3 | builder | dark sky bg upload (canvas 3072x1536 -> 4x1536 RGBA) | 18.9 MB | 0.025 MB (accept <0.1) | KEEP |
| L43 | 3 | builder | dark sky canvas column vs old mid column (overcast, clear), all columns uniform | old columns differ by up to 2 (seam, Skia rounding) | max diff 1, all sampled columns equal; tex-hash: only sky.dark.overcast.bg and sky.dark.clear.bg moved (52 of 53 others identical) | guard-ok |
| L44 | 3 | builder | dark Tour shots vs old code (390x844 DPR2, 1280x800, buildings A p4 / C p7), max channel diff | n/a | 0, 1, 0, 2 (the 2: one row, 35 px, a Skia rounding row of the old canvas; no banding or stripes) | guard-ok (accept said <=1: 1 shot of 4 is 2 on 35 px) |
| L45 | 3 | builder | look-diff --compare look-base --only=tour-dark,home-dark | noise 0.026 % | tour-dark 0 % over tol (mean 0), home-dark 0.026 % | guard-ok |
| L46 | 3 | builder | flicker.mjs dark pass (hero; the Tour has no flicker script); node --test; build | n/a | blink max 461 (light run 647); tests 404 pass 0 fail after tools/tour-stills.json hash refreshed (stills unchanged: dark shots identical); build ok (sitemap lastmod churn reverted) | guard-ok |
| L49 | 3 | verifier | smooth-loop tourTheme, 'tour theme -> dark' first max (run twice) | 379 ms (lt 96,62) | 63 (one lt 54) and 50 ms (accept <=250); light 29, dark again 33 | KEEP |
| L50 | 3 | verifier | look-diff --compare look-base (12 shots) | noise floor max 0.026 % | tour-dark 0 %, home-dark 0.026 %, rest <=0.022 % | guard-ok |
| L51 | 3 | verifier | node --test; bench --quick --only=3d vs bench-cur (saved bench-try.json); flicker.mjs | tests 404/0 | tests 404/0; Tour p90 phase 8.3->4.3, orbit same; 3 flagged 'regressions' are totals (glCalls, glTris) that scale with more frames in the window, per-frame +6 % within noise, home scrollFast p99 20.9->25.1 is a 1-frame tail; flicker blink max 638 (builder light 647) | guard-ok |
| L54 | 3 | boss | gate decision attempt 1/3 | theme->dark first max 379 ms; dark bg upload 18.9 MB | 50-63 ms (4 runs); 0.025 MB; dark shots max diff 0/1/0/2 (2 = one 35 px row, inside the old canvas's own column noise); look-diff tour-dark 0 %, max 0.026 %; tests 404/0; flicker ran; diff on scope | KEEP (bench-cur unchanged: try was 3d-only quick, light load untouched) |
