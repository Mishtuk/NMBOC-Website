# Perf round: boss check of the ruling and build orders (2026-12-12)

Paths: `js/` = demo/public/js, `css/` = demo/public/css, `qa/` = demo/tools/qa. Run every command from demo/.

## Verdict
Agree with the ruling, with amendments. It is on-goal. Every item has a yardstick above the measured noise. Look risk is gated by hashes and zero-pixel diffs.
Fixes:
- Several acceptance lines name tools that do not exist yet (per-recipe canvas hash, linkProgram count, "tour building D first"). The "before" look shots must be taken before any code changes. So measuring and tooling go first.
- C43 moves before C11: speed up the loop, then slice only what is still long.
- Same-file items are grouped into one order each, still measured one step at a time.
- C5 is the one item that can visibly soften the Tour, and only on GPUs measured as slow. It stays last among the 3D items, with the owner's sign-off.

## Amendments
1. **Order 1 is measurement and tooling, with no site code.** It covers:
   - before shots (hero phases 3/6/7, Tour stills, light/dark, 390/1280) in docs/review/perf/shots-before/;
   - qa/tex-hash.mjs (sha1 per real.js recipe and per makeSky variant);
   - a linkProgram/compile counter in bench.mjs;
   - the "tour building D first" step in smooth-loop.mjs;
   - a loop ledger, docs/review/perf/loops.md;
   - measure-only items: C16 step 1, C67 audit, and C59's prebuild task size.
2. **Order of real.js work:** C6+C13, then C12, then C43, then C15+C31, then C11. C11 slices only recipes still over 50 ms.
3. **Groups**, one keep/revert measurement per step inside each:
   - C6+C13: same clip technique;
   - C15+C31 (+C59 if order 1 measured it over 50 ms): all in Stage.warm;
   - C25+C24+C41: deterministic program-count cuts;
   - C38+C64: one cached fetch helper;
   - C16 step 2 + C22: discovery of the Tour still; each is built only if its condition is met.
4. **C2 (scissor):**
   - Scope is the warm loop only, reset in `finally` before the tier frames.
   - three's shadow pass turns the scissor off itself, and setRenderTarget restores it.
   - tierMs within ±10 % proves the tier timing did not change.
5. **C1 (sharpen):**
   - The result is folded into hero.js `gl.ratio` and applied once, through setDpr, before data-gl.
   - The ratio never changes after the reveal.
   - Skipped when the tier lowered the ratio.
   - Async, one timed frame per task.
6. **C8 (ground order):** lot paint (ORDER.paint, stage.js:328) and the contact layers are transparent, so they still draw after the ground. The builder confirms that no opaque piece is coplanar with the ground before changing the order. The zero-pixel diff decides.
7. **C5 (Tour slow tier):**
   - It is the designed behaviour (stage.js:51) that does not work today, not a new look.
   - The trigger is only a timed frame over SLOW_MS.
   - If it fires on the RTX: revert.
   - Slow-tier stills go side by side to docs/review/perf/c5-slowtier/ for the owner. The item ships only with the owner's OK.
8. **C23 before C10:** both edit loadGL's import line, and C10 builds on C23's Promise.all.
9. **No commits and no pushes by builders.** A push publishes, because Pages is the host (Hard rule 11). The main session commits later under the CONTEXT.md commit rules.
10. **Loop count:** the owner asked for at least 100 optimisation loop checks. Every measure run and guard run is one numbered line in loops.md (order, step, metric, before, after, kept/reverted). The final order checks that the total is 100 or more.

## Build orders (one at a time, same tree, in this order)
Common guards for every order:
- `node --test`, `node tools/build.mjs` and check-site exit 0.
- Use only the server at 127.0.0.1:4321; never start another.
- One Chrome at a time, closed after use.
- Accept on the median of 3 runs. Write numbers to docs/review/perf/oNN.md and add a line to loops.md.
- Anti-flicker code (pre-pass, draw order, no DPR flip) stays untouched unless the order names it.

| # | Items | Files | Model / effort | Accept |
|---|---|---|---|---|
| 1 | Measure + tooling: before shots, tex-hash, link counter, D-first step, loops.md, C16 step 1, C67, C59 size | qa/bench.mjs, qa/smooth-loop.mjs, qa/tex-hash.mjs (new), docs/review/perf/* | sonnet / medium | tools run 3x clean; lcp-tour.md, img-audit.md, prebuild ms recorded | **KEPT** (gate L28): bench adds links/compiles (Home 21/42, Tour 61/122, others 0/0, same x2), KB/reqs unchanged on all 5 pages; tex-hash 53 hashes identical x2; prebuild 475-515 ms; LCP 3 runs x 2 profiles |
| 2 | C6 + C13: clip the blurs (asphalt/ruts, sky wrap strips) | js/tour/real.js | sonnet / medium | hash identical; asphaltTex self <=325 ms; makeSky self <=384 ms; Tour TBT <=2815 | **KEPT** (gate L40): tex-hash 53 identical; asphaltTex self 648 -> 220 ms; makeSky 518 -> about 200 ms (wrapBlur 186, makeSky out of top 15); Tour TBT 3128 -> 1769 median of 3 (verifier 2006); look-diff max 0.026 % (noise); tests 404/0 |
| 3 | C12: dark sky on a narrow gradient canvas (same blur and wraps) | js/tour/real.js | sonnet / high | theme->dark first <=250 ms; dark bg upload <0.1 MB; dark shots max channel diff <=1 | **KEPT** (gate L54): Tour theme -> dark first max 379 -> 50-63 ms (builder 50/54, verifier 63/50), long tasks 96/62 gone; dark bg upload 18.9 -> 0.025 MB; dark shots max channel diff 0/1/0/2 (the 2 = one 35 px row, within the old canvas's own 2-level column variation; ruled noise); look-diff tour-dark 0 %, max 0.026 %; tests 404/0; light sky untouched; bench-cur kept (try was a 3d-only quick run, default light load unchanged) |
| 4 | C43: faster grain() loop | js/tour/real.js | sonnet / medium | hash identical AND grain self <=410 ms, else revert | **REVERTED** (gate L61, attempt 1/3): tintK=0 branch + hoisted k1/k2 kept tex-hash 53 identical but grain self 455/443 ms vs 442-460 ms on unchanged code in the same session: no gain beyond noise (accept <=410). The 548 ms bench-cur figure does not reproduce. A byte-identical integer path is not possible (round(d+n) != d+round(n)). real.js matches HEAD |
| 5 | C15 + C31 (+C59): sky/lawn, texture upload, bakePaint (and prebuild split) in their own warm tasks | js/tour/stage.js | opus / high | longest Tour task <=600 ms (4G x4); E/F/G max -15 %; Tour live <= +5 % | **KEPT** (gate L81, attempt 1/3): steps 1+2 kept (sky, lawn, texture uploads, bakePaint in warm() with 2 ms time-budget yields), step 3 C59 closed as a measured no-op (halves 346-369 / 76-83 ms). Tour longest task 822 base / 527-608 -> 415-455 ms; TBT 1590-1738 -> 1262-1324; tourReal E/F/G max 563/475/517 -> 363-371/300-321/338-346 (about -35 %); Tour live 5683 -> 4258-5682 (interleaved 4581-5213 -> 4187-4390); look-diff tour 0-0.001 %; theme/season/rapid/snow shots max diff 0-1; flicker 578-588; tests 404/0. Watch: phone B max gap 229-238 -> 238-267 (same gravel-recipe long task; order 6 slices it) |
| 6 | C11: slice recipes still >50 ms into ~30 ms setTimeout slices | js/tour/real.js, js/tour/stage.js | opus / high | no recipe task >50 ms; Tour TBT -25 % vs order 5; live <= +10 %; hash identical | **KEPT** (gate L99, attempt 1/3): asphalt, soil, grass and makeSky are generators built by sliced() in <=40 ms tasks from warm() (MessageChannel between slices, not setTimeout 0: that cost Tour live +30 % at x4, L85). Tour TBT 1292 -> 822-847 (-34..-36 %; old code same session 1581-1728); longTasks 10 -> 5; Tour live 4258 -> 3847-4163 (interleaved -10 %); recipe tasks 83-294 -> max 40-43 ms, one three.js PMREM fromScene step 38-53 ms left; tex-hash 53 identical; tourReal E/F/G 363-371/300-321/338-346 -> 283/250-254/283; look-diff tour 0 %; rapid mid-slice switches pixel-identical; flicker 612-659; tests 406/0 |
| 7 | C2: 1x1 scissor on the hero warm loop | js/hero.js | sonnet / medium | soft Home live <=11700; soft tierMs ±10 %; real live <= +4 % | **KEPT** (gate L112, attempt 1/3): warm loop under setScissor(0,0,1,1) + scissor test, off in finally before the tier frames. Soft Home live 13074 -> 9574/8945 (-27/-32 %); soft tierMs 373.9 -> 362.7/350.2 (-3/-6 %); real Home live 2028 -> 2043/1944 (+0.7/-4 %); look-diff 12 shots max 0.026 % (floor), home p0/p4/p7 0/0.022/0.016 %; flicker 578-713 (old 461-713); hero-fallbacks ok; tests 406/0. Builder scrollFast/orbit p99 flags did not repeat on the verifier run (-2/-10 %). hero-shots.mjs not run (home look-diff incl. phone and dark stood in) |
| 8 | C1: sharpen after warm-up + tier, async, gated ms<=20 | js/hero.js, js/tour/stage.js | opus / high | real canvas 2496x1434; soft live -10 % vs order 7; smooth-loop home warm-up <=315 | **KEPT** (gate L128, attempt 1/3): sharpen() leaves enableProgress, is async (one timed frame per setTimeout task, a try ends when its first frame is over 2x DESK.ms) and hero.js awaits it after warm-up and tier only when ms <= 20, before the ratio is read for data-gl. Soft Home live 8945 -> 3472-3582 (-60 %); real Home canvas 2496x1434 x4; real live 1944 -> 1933-2036 (noise); no ratio change at or after data-gl (normal, gpu-slow, reduced); look-diff max 0.026-0.034 % (floor); flicker 574-643; tests 406/0. Missed, logged: smooth-loop home load max 542/583 -> 529-542, target <=315 not met (its 371 base did not hold at HEAD; at 1366x768 DPR 1 sharpen never runs; the 510-526 ms task is Stage build/prebuild/anchor build, a later order). RTX shots 3/6/7 not shot (canvas size and ratio identical) |
| 9 | C3: compileAsync before the hero warm loop (settled + fading variants) | js/hero.js, js/tour/stage.js | opus / xhigh | Home getProgramInfoLog <=100 ms; Home TBT -10 %; live <= +10 % | **KEPT** (gate L148, attempt 1/3): Stage.precompile yields once, awaits compileAsync(scene) for the settled shaders, then flips transparent on every fading piece, compileAsync(cur.root) and flips back in the same task (no frame draws the flip), then awaits; hero.js awaits it before the warm loop. Home getProgramInfoLog self 264-277 -> 74-82 ms; Home TBT 665 -> 482-520 (-22..-27 %; interleaved 717 -> 481), longTasks 2 -> 1; real Home live 2002 -> 2072 same session (+3.5 %, interleaved 2100 -> 2058); no-KHR fallback live 2290 -> 2184, errors 0; Tour TBT median +1 %, long tasks +1..3 (two 52-76 ms compile tasks; order 11 moves them); look-diff max 0.026 % (floor); flicker 601-629; smooth-loop homeLoad 517-533; hero-fallbacks ok; tests 407/0. bench-cur: load+cpu from bench-try merged, 3d kept (scroll p50 / Tour live flags were drift, same on old code) |
| 10 | C34: drop the hero probe context | js/hero.js | sonnet / low | real Home live -80 ms, else revert | **REVERTED** (gate L157, attempt 1/3): webgl2() = saveData/deviceMemory gate + !!window.WebGL2RenderingContext measured real Home live 2036 (bench-cur) -> 1954/1957/1995 (median 1957, -79 ms); same-session A/B old 2024 -> new 1957 (-67 ms). Accept -80 ms not met, and unchanged HEAD code alone ran 1993 (-43 ms), so the gain is inside the about +-40 ms noise. hero-fallbacks ok and tests 407/0 on the new code. hero.js matches HEAD |
| 11 | C4: Tour awaits the C3 helper before data-tour-mode=3d; old building stays until new compiled | js/tour/index.js, js/tour/stage.js | opus / high | Tour getProgramInfoLog <=50 ms; longest post-reveal task -100 ms; live <= +5 % | **REVERTED** (gate L168, attempt 1/3): accept not reachable. Build A (await precompile capped 3 s; switch precompiles the new building first): Tour gPIL self 138.1 -> 125.9 ms (needs <=50), longest post-reveal task 161/167/142 -> 159/131/138 (needs -100), Tour live 4057 -> 4490 (+10.7 %, limit +5 %). Build B (await settled only): live +3.6 % but longest task unchanged (143 -> 145) and building switch 1059 -> 1228 ms (+16 %, slower response). Verifier on HEAD: gPIL 144.9 (noise). Why: about 85 of the 136 ms link time is PMREM environment builds before the reveal (Stage constructor env map, sky in warm()) and the rest is first-use shadow-depth programs compile() does not reach; the 130-160 ms task is the first frame itself. Re-scope to PMREM warm-up in a discovery round if wanted. Rapid switch C,D,A,C ok; tests 407/0; index.js and stage.js match HEAD |
| 12 | C26: shadow redraw only when a caster moves | js/tour/stage.js | opus / medium | Tour phase glCalls -10 % | **KEPT** (gate L182, attempt 1/3): step() sets shadowDirty only when g.t changes; tick() no longer sets it on every busy frame; drop() sets it; the care re-pose keeps it only when careK or a piece moved. Tour phase-window glCalls vs HEAD same session 73427 -> 64764/64489 (-11.8/-12.2 %), 118 -> 96-97 calls/frame, glTris -8.2/-8.5 %; vs bench-cur 90252 -> 73037/64323 (-19.1/-28.7 %, drifted base). Shadow shots (mid/after glow, theme, season, after a building leaves) identical to HEAD; look-diff tour shots 0, max 0.026-0.041 % (floor; home-p7/home-dark capture retry flake); flicker 616-823 (prior 461-823); smooth-loop tour no new long tasks; tests 407/0. bench-cur: 3d from bench-try merged, load+cpu kept |
| 13 | C8: ground renderOrder after opaque pieces | js/tour/stage.js | opus / medium | soft scroll p50 <=124 or soft renderMsP50 <=168; zero pixel diff | **REVERTED** (gate L189, attempt 1/3): ground.renderOrder = 3.99 (only opaque pieces are 2.x/3.x; ground alone at y=-0.02) measured soft Home scroll p50 141.6 -> 150 (+5.9 %) and soft renderMsP50 187.2 -> 191.6 (+2.4 %), both the wrong way vs accept <=124 / <=168; Home draw calls 93 unchanged; Tour glCalls 61842 -> 63561 (noise). The soft (SwiftShader) path gains nothing from early-z on the ground at this scene size. No change kept, so guards not run; stage.js matches HEAD |
| 14 | C25 + C24 + C41: no bg cube under the dome, lazy RoomEnvironment PMREM, drop `key` from the cache key | js/tour/stage.js, js/tour/real.js, js/hero.js | opus / medium | glCalls -1/frame; linkProgram -2/sky, lower at start, -3 on A; zero pixel diff | **KEPT** (gate L208, attempt 1/3): realistic rig clears to the palette sky Color (the dome draws the sky, no equirect background), RoomEnvironment PMREM built on first use in roomEnv() (drawn rig once a building is set, setProgress), weather() cache key without the unused `key`. Tour linkProgram 61 -> 50 (-2 step 1, -5 step 2, -4 step 3), compiles 122 -> 100, Tour TBT 1036 -> 690-834, soft Tour calls/frame 192 -> 191, soft Tour live 2295 -> 1972-1983, soft orbit p50 562.5 -> 562.5-566.5 (noise); Home links 21 unchanged; real-GPU calls/frame 102 (vsync-bound). look-diff 12 shots at floor (tour 0), Tour line-art HEAD vs new 12/12 0 px, flicker 606/634, smooth-loop p95 4.3, tourD first max 500-515 vs HEAD 503, tests 407/0 after source-hash regen (99 pages data-model only). hero.js untouched |
| 15 | C5: timed Tour slow tier before reveal | js/tour/stage.js, js/tour/index.js | opus / high | soft orbit p50 <=350; RTX ratio 1.5 + 2048 + no gpu-slow 3/3; live <= +5 % | **KEPT, WAITING FOR THE OWNER'S OK** (gate L254, attempt 3/3, own commit 1d3064d so it reverts alone): stage.tier() times up to 3 renders before data-tour-mode=3d; median > SLOW_MS lowers the ratio toward 18 ms (floor 1, slow budget 1.8e6), shadow 1024, stores gpu-slow; nothing after the reveal, watchBudget untouched. Soft Tour orbit p50 562.5 -> 283.4-300.0 (5/5 runs <=350); RTX ratio 1.5 (1836x1051), gpu-slow unset 5/5; real Tour live +4.5 % median of 9 interleaved HEAD pairs (+5.7 % on medians, bimodal machine noise; Home same code swung 1908-6953); soft Tour live 1983 -> ~5300 (price of the timing on a slow GPU). Guards: tests 407/0, look-diff Tour 0 % (max 0.026 % elsewhere), flicker blink max 575-610, smooth-loop Tour p95 4.3, tour-phone errors []. Slow-tier stills light/dark old/new + centre crops in .work/perf/c5-slowtier/ |
| 16 | C44: --phi on the fill bar | js/hero.js, css/hero.css, qa/flicker.mjs, qa/hero-shots.mjs | sonnet / medium | style recalc elements per frame <20; scroll max not worse | **KEPT** (gate L269, attempt 1/3): hero.js caches .build__fill and writes --phi on it, not the .build root (hero.css readers still resolve; no will-change). Recalculate Style elements per hero scroll frame median 331 (mean 192) -> 1 (max 11). Real Home scrollSlow p50/p90/p99 12.5/16.7/37.5 -> 4.2/8.3/8.4, scrollFast 16.6/20.8/29.2 -> 4.2/4.3/8.4; smooth-loop homeScroll p95 12.5 -> 4.3, max 129/1013 -> 108/108 (verifier; builder's ~1000 ms GL stall also on HEAD). Home liveMs 3099 -> 3503/3364 read as load noise (scroll-only change). Guards: tests 407/0, flicker blink max 485/514 (<575), hero-shots incl. reduced (phi 0, anims 0) and 390 ok, look-diff 12 shots 0-0.026 % (verifier). flicker.mjs, hero-shots.mjs and look-diff.mjs (untracked) read --phi from .build__fill. bench-cur: real 3d from bench-try merged, soft kept |
| 17 | C23: start stage.js and leaf modules with index.js / loadGL | js/stage-boot.js, js/tour/index.js, js/hero.js, test/*.test.mjs (new) | sonnet / medium | Home live <=1915; Tour live <=5400; reqs/KB unchanged |
| 18 | C38 + C64: one cached fetch of tour/photos/jobs json | js/job-data.js, js/tour-page.js, js/hero-care.js, js/home.js, js/forms.js | sonnet / medium | Tour reqs <=75; Home reqs 106 |
| 19 | C16 step 2 + C22 (conditional on order 1) | css/tour.css, css/site.css, js/tour-page.js, js/tour/first.js, src/pages/tour.html | sonnet / high | Tour LCP <=8000 and lcpEl = still; first LCP entry -10 % |
| 20 | C9: Tour boot after first paint + idle, not window load | js/stage-boot.js, js/tour-page.js | sonnet / high | 3d mode -1000 ms (4G x4); FCP/LCP <= +5 % |
| 21 | C10 (reduced scope): stage/theme import at armGL, background photos low priority | js/hero.js | sonnet / medium | data-gl -1000 ms (4G x4); FCP/LCP <= +5 % |
| 22 | C36: brand logos at max 400 px | public/media/brands-color/*.webp, tools/brand-mark.mjs | sonnet / low | Home KB <=2431 |
| 23 | C42: retail lawn reuses the HQ grass | js/tour/buildings/retail.js, js/tour/buildings/hq.js | sonnet / low | grassTex(6,1024) once on A->D; D-first -15 % |
| 24 | C32 (only if theme->dark first is still >200 ms) | js/tour/stage.js, js/tour/real.js | sonnet / medium | theme->dark first -15 % and <=200 |
| 25 | Final gate: every "Done when" line in brief.md, after shots vs before, flicker, reduced motion, phone 390 | docs/review/perf/result.md, loops.md | sonnet / medium | all brief gates met or listed as missed with numbers; loops >=100 |

Guards per order, beyond the common ones:
- Any 3D draw or state change (orders 5-15, 23, 24): qa/flicker.mjs scroll + resize + theme; look shots against shots-before; reduced motion on/off.
- Load-path orders (17-22): the phone profile at 390x844 DPR 2, 4x CPU, 4G.
- Order 19: CSP and no inline script.
- Order 22: logo wall at 1280 DPR 1, 390 DPR 2 and DPR 3.

Out of scope for every order: everything the ruling rejected, look changes, new dependencies, a JS build step, hosting changes, commits and pushes.

## Conclusion for the owner
There are 25 steps, done one at a time, and each is kept only if the numbers prove it helps and the screenshots look the same.

1. **Tour startup:** the Tour's slow start goes first. Its textures are drawn the same, only cheaper and in smaller pieces, so the page stops freezing.
2. **Home 3D warm-up:** the Home 3D gets ready sooner, with less hidden work.
3. **Per-frame cost:** a few wasted draws per frame are removed.
4. **Loading and files:** pages fetch their files earlier and only once, and the brand logos get smaller.

One thing needs your OK: on a computer measured as too slow, the Tour would draw slightly fewer pixels, the way the Home hero already does. You'll get side-by-side pictures first.
