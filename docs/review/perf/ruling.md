# Perf round ruling (judge, 2026-12-12)

Input: 76 candidates (candidates.md), 8 ballots (jury/), bench yardstick (demo/tools/qa/bench.mjs, baselines .work/perf/bench-base*.json).

## Summary
- 31 approved, 45 rejected. Order: Tour main-thread work first (recipes, sky, first-frame), then Home warm-up, then per-frame GPU, then the slow tier, then load path and bytes.
- Measure-only items: C16, C67. Build only if a measurement passes: C22 (after C16), C32 (after C12), C59.
- One change per measurement. A change stays only if the median of 3 runs beats its acceptance line and nothing else gets more than 10% worse (15% on a frame percentile).
- Noise floors (bench run 1 vs 2): fcp/lcp +/-5% (under 40 ms is noise); TBT about 5% on `/` and Tour; 3D live +/-2-4%; soft renderMsP50 +/-2.5%; soft scroll and orbit p50 +/-3%; glCalls +/-0.6%; KB/reqs exact. Real-GPU Home p90/p99 are vsync buckets, so use p50, renderMsP50 or tierMs.
- Two measurement-only additions are allowed in tools/qa: a `linkProgram` counter in the bench GL wrapper (for C24, C25, C41) and a `tour building D first` line in smooth-loop.mjs, next to `tourC` (for C42).

## Approved, in build order
| # | ID | Build (scope) | Accept: yardstick, beats noise | Guards |
|---|----|---------------|--------------------------------|--------|
| 1 | C6 | real.js asphaltTex (and soilTex ruts): clip each blurred fill to its shape +3r+2 | profile-tour asphaltTex self 648 -> <=325 ms; Tour TBT -10% (3128 -> <=2815); every asphalt canvas byte-identical (hash). If the hash differs, widen the margin; never accept a diff | Tour stills light/dark 390/1280; node --test, build, check-site |
| 2 | C16 | Measure only: log every LCP entry (time, element, url, size), perf.mjs /tour.html laptop 1366x768 x4 4G + phone, 3 runs -> docs/review/perf/lcp-tour.md. Step 2 (keep one element painting the still) only if the 16208 ms entry is the stage repaint | Step 2: Tour LCP median <=8000 ms, lcpEl = the still | CLS <=0.02; flicker pass on still->3D swap; reduced motion |
| 3 | C2 | hero.js warm loop under setScissor(0,0,1,1); scissor off (in finally) before the tier frames | soft Home live -10% (13010 -> <=11700); soft tierMs within +/-10% (the tier still times full frames); real Home live not worse than +4% | canvas hidden until data-gl; flicker reveal clean; hero shots 3/6/7 identical |
| 4 | C1 | Remove sharpen() from enableProgress (stage.js:748); hero calls it after warm-up and tier, only if tier ms <=20; one timed frame per task; stop a try early | real Home canvas still 2496x1434 (the RTX still sharpens); soft Home live -10% vs post-C2; smooth-loop `home load + 3D warm-up` max -15% (371 ->) | no ratio change after data-gl (flicker.mjs); RTX shots 3/6/7 identical; gpu-slow run |
| 5 | C13 | makeSky: clip the +-W wrap drawImage copies to seam strips | profile makeSky self -25% (512 -> <=384); sky canvas byte-identical for light/dark x clear/overcast | sky screenshots |
| 6 | C12 | makeSky dark: same gradient + same blur(1.5px) + wrap copies on a narrow (4 px) canvas | smooth-loop `tour theme -> dark` first max 379 -> <=250; dark bg upload 18.9 MB -> <0.1 MB | dark sky 390/1280 with no visible difference (max channel diff <=1, no banding or stripes); flicker theme pass |
| 7 | C15 | Stage.warm builds the current key's sky (stage.js:895-898 key code) and the lawn in their own tasks | perf.mjs Tour laptop x4 4G longest task 822 -> <=600; smooth-loop `tour load real job` E/F/G max -15%; Tour live within +5% | theme + season switch shots (sky cache keys); tests |
| 8 | C31 | warm(): renderer.initTexture per map/bump/alpha/roughness and the sky bg; bakePaint moved into warm, one per task | longest task after data-tour-mode=3d -100 ms (median of 3); Tour TBT not worse | Tour stills identical |
| 9 | C11 | Slice only the recipes still over 50 ms after #1-#8 (same draw order and rng), setTimeout(0) between slices of about 30 ms; no general slicer | no recipe task >50 ms in the Tour trace; Tour TBT -25% vs pre-C11; Tour live <= +10%; per-recipe byte hash identical | rapid A->B->C switch mid-slice builds the right textures; smooth-loop E/F/G |
| 10 | C43 | grain() loop speed-up | grain output byte-identical (hash per call) AND profile grain self -25% (548 -> <=410). Fails either -> revert | none beyond the hash |
| 11 | C3 | hero: await compileAsync (Stage.precompile with compileAsync per variant) before the warm loop; three's own compileAsync as-is | bench cpu Home getProgramInfoLog self 274 -> <=100 ms; Home TBT -10% vs prior step; Home live not worse than +10% | no blank or half-lit first frame (hero shots); flicker reveal; without KHR_parallel_shader_compile it falls back to today's path |
| 12 | C34 | hero webgl2(): keep the saveData/deviceMemory gates, replace the probe context with `!!window.WebGL2RenderingContext` (as tour/index.js:9-11) | real Home live -80 ms (>=4%, twice the noise), median of 3; else revert | hero-fallbacks.mjs (no WebGL -> stills); deep path clears data-deep via dropGL |
| 13 | C4 | Tour: await compileAsync before data-tour-mode=3d; a building switch keeps the old building until the new one is compiled; reuse the C3 helper | bench cpu Tour getProgramInfoLog self 136 -> <=50 ms; longest task after reveal -100 ms; Tour live within +5% | data-tour-mode always reaches 3d or fallback; rapid-switch test |
| 14 | C26 | stepAnim: shadowDirty only when g.t changes (not on glow/tint-only frames, stage.js:1274) | bench Tour phase-window glCalls -10% (noise 0.6%); glTris down | shadow shots during and after the glow, theme, season, and a leaving building |
| 15 | C8 | ground.renderOrder = 3.99 (fixed, camera-independent) | soft Home scroll p50 -10% (137.5 -> <=124) or soft renderMsP50 -10% (187 -> <=168); draw calls unchanged (93 at phi 7). Under 10% -> revert | zero pixel diff at hero phases 3/6/7 + Tour stills light/dark; flicker scroll/resize/theme pass |
| 16 | C25 | applyRig real branch: scene.background = the palette sky Color (a clear, no draw), not the equirect texture; the dome draws the sky | Tour glCalls -1 per frame and linkProgram -2 per sky (deterministic); soft Tour orbit p50 not worse | zero pixel diff, Tour stills light/dark |
| 17 | C24 | Build the RoomEnvironment PMREM lazily (non-real branch / setProgress only); the Tour never builds it | Tour linkProgram count lower (deterministic); Tour TBT not worse | hero reflections identical (shots 3/6/7); Tour line-art stills identical |
| 18 | C41 | weather(): drop `key` from customProgramCacheKey (real.js:354; the shader only reads topY/base/baseH/band/streak) | Tour linkProgram on A -3 or more (deterministic); Tour getProgramInfoLog self lower | zero pixel diff in Tour stills |
| 19 | C5 | Tour slow tier by a timed check: 3-4 renders after compile, readPixels, one per task, median, before data-tour-mode=3d; if >20 ms then ratio = max(1, ratio*sqrt(18/ms)) and shadow 1024; set gpu-slow; watchBudget stays as the backstop | soft Tour orbit p50 579 -> <=350; RTX keeps ratio 1.5 + shadow 2048 with gpu-slow unset in 3 runs; real Tour live within +5% | never applied after reveal (no DPR flip mid-use); slow-tier stills light/dark shown to the owner side by side; reduced motion |
| 20 | C44 | Write --phi on .build__fill (its only reader, hero.css:77), not on the .build root; no will-change unless a trace asks for it | trace Recalculate Style per hero scroll frame: elementCount ~413 -> <20; smooth-loop home scroll max not worse | fill bar shots identical; flicker.mjs:45 + hero-shots.mjs:13/50 changed to read --phi from the fill bar and passing |
| 21 | C23 | stage-boot.js: Promise.all(index.js, stage.js) + leaves; same in hero loadGL | real Home live -5% (2015 -> <=1915) and Tour live -5% (5683 -> <=5400); reqs/KB unchanged | node test: the dynamic list is a subset of the static graph; phone FCP/LCP within +5% |
| 22 | C38 | tour-page.js: tour.json/photos.json/jobs.json fetched once, in parallel; the models list reuses the data | Tour reqs 77 -> <=75 (deterministic); KB lower | panels identical; a rejected fetch is not cached (test) |
| 23 | C64 | job-data.js: one cached tour.json promise for hero-care.js + home.js (same helper as C38) | Home reqs 107 -> 106 | as C38 |
| 24 | C9 | stage-boot: start after first paint + requestIdleCallback (timeout 1500-3000) or load, whichever is first; Save-Data/2G still wait for load; IO gate kept | perf.mjs Tour laptop x4 4G: data-tour-mode=3d -1000 ms (median of 3); Tour + phone FCP/LCP not worse than +5% | no double init; no new inline script |
| 25 | C10 | Reduced: desktop armGL starts import('./tour/stage.js') + theme.js at once (not after the 8 photos); background (non-urgent) photos fetchPriority low; no queue-hold logic; phone path unchanged | perf.mjs / laptop 4G x4: data-gl -1000 ms; Home FCP/LCP not worse than +5% | hero-perf scroll: no empty photo boxes |
| 26 | C22 | Only if C16 shows the still is found late: a wide-still preload with media (or first.js adds it for the saved theme); no inline script | first LCP entry on /tour.html laptop 4G -10%; no double or wrong-theme fetch (reqs/KB) | CSP unchanged |
| 27 | C36 | Re-export the 27 media/brands-color webps at max 400 px wide; tools/brand-mark.mjs updated | Home KB 2631 -> <=2431 (deterministic) | logo wall 1280 DPR1, 390 DPR2 and DPR3: no visible edge or alpha change |
| 28 | C42 | retail.js lawn reuses hq.js grass (export groundTex; clone shares Source) | grassTex(6,1024) built once per session on A->D (was twice); A->D first switch max -15% | lawn shots A/C/D identical |
| 29 | C32 | Only if `tour theme -> dark` first is still >200 after C12: one PMREMGenerator per Stage, disposed in Stage.dispose | that metric -15% and <=200 | 10 theme cycles: no growth in renderer.info programs/textures |
| 30 | C59 | Measure the prebuild task first; split build / finish only if it is >50 ms | both halves <50 ms; Tour longest task/TBT not worse; else close as a measured no-op | smooth-loop first building C / phone B |
| 31 | C67 | Read-only audit (rendered width x DPR vs naturalWidth) -> docs/review/perf/img-audit.md | table produced; any later fix shows a deterministic KB drop on that page | screenshot gate on any fix |

## Rejected
| ID | Reason |
|----|--------|
| C7 | Does the same job as C11 (they fight). L effort, a worker plus a main-thread fallback doubles the code paths, and Safari OffscreenCanvas filter support is a gap. Revisit only if Tour TBT is still >1300 after #1-#13. |
| C14 | GPU raster blur differs by driver and at large sigma, so the look cannot be gated across machines. C12/C13 give the saving with identical pixels. |
| C17 | stage.js:1297's `raw > 0.25` reset is the hitch guard. With 30 frames and frames up to 1 s counted, one Tour long task (822 ms today) adds about 27 ms to the window average and would set gpu-slow on an RTX for good. C5's timed check is the GPU signal. |
| C18 | The dt>=0.09 filter (hero.js:158) keeps CPU hitches off the ladder. Counting raw frames can step the owner's 4-core laptop down (visible softness) during photo and warm-up work. Its stills-at-tier half also removes the soft bench proxy. |
| C19 | Shows stills instead of 3D to every 4 GB phone on the 3D showpiece page; owner wants the 3D. |
| C20 | Saves about 60-80 ms (a guess, under noise) for new persisted state and a stale-tier risk. |
| C21 | Superseded by C5 (the Tour times its own GPU). Cross-page coupling. |
| C27 | M effort for a guessed sub-ms gain, with a risk of clipped blur edges. Revisit if the soft frame is still fill-bound after C8/C26/C25. |
| C28 | Coplanar ties next to the fixed draw order (anti-flicker); look risk; gain guessed. |
| C29 | Swapping customDepthMaterial at fade end puts a new program into first use mid-animation (a compile stall, the class this round removes). Gain guessed below noise. |
| C30 | Look change (grazing-angle shimmer and softness); gain guessed. |
| C33 | Superseded by C12 (plus C32 if needed). Idle prebuild costs memory and heat on phones. |
| C35 | Adds a fetch risk to the first building switch (a gated metric) to save about 42 KB gz. |
| C37 | Helps DPR-1 screens only (not the owner's DPR 1.5 laptop, not phones). New assets, and the preload/image-set match can double-fetch. Revisit if C16 shows the still's download is the LCP bottleneck at DPR 1. |
| C39 | A live hosting change: Hard rule 11 (ask the owner before anything that publishes). Not a code change; raise it with the owner separately. |
| C40 | Stale-cache bug class; repeat visits only; the bench has no warm-cache pass. |
| C45 | Skipping the off-screen render leaves the canvas in the old palette until the IntersectionObserver fires, so re-entry can show one stale-colour frame (flicker class). No yardstick covers the case. |
| C46 | getBattery is missing on Safari/Firefox; the look would change with power state. |
| C47 | Removes the soft-GL bench proxy; small real reach. |
| C48 | A 30 fps rotate reads as stutter on the showpiece; nothing measured. |
| C49 | High flicker risk on return; VRAM figures are guesses. |
| C50 | Text-rendering risk on every page plus a new subset tool, for about 22 KB. |
| C51 | Module scripts do not block first paint; the measured LCP (the H1 text on Home) does not wait for site.js. The click guard adds keyboard and focus risk. |
| C52 | Needs a bundler (out of scope); hand-trimmed three.js can miss runtime features. |
| C53 | A JS build step (out of scope). |
| C54 | (b) is a build step; (a) is a large rewrite of source CSS (rule 9). |
| C55 | Home -5 KB gz but adds a module to the Tour chain; its wave gain needed C51. |
| C56 | stage.js:7-13 imports all 7 building modules statically, so hq.js is loaded anyway. No byte saving without C35. |
| C57 | About 48 ms of self time over the session, spread out; moves no yardstick past noise. |
| C58 | No measurement and no yardstick (needs a new dwell test); guessed 10-30 ms. |
| C60 | Depends on C7 (rejected); stale-cache risk. |
| C61 | Below noise (6 sin per ground fragment); bundling it breaks one-change-per-measurement. |
| C62 | Flash of the default scheme for returning visitors; 3.5 KB. |
| C63 | Images do not block first paint and neither measured LCP waits for it. Blank-logo risk on theme switch. |
| C65 | Micro gain; no yardstick. |
| C66 | Resilience, not speed: a new feature outside this round. |
| C68 | No trace ties Layout to the max-gap numbers; CLS and anchor/find-in-page risk. |
| C69 | Under 10 ms; JS-built class names make dead-class detection unsafe; a cleanup outside the brief. |
| C70 | Hygiene, microseconds. |
| C71 | High flicker risk on theme switch for a small gain. |
| C72 | Recreates the building-switch long tasks this round removes. |
| C73 | No change proposed; the finding is recorded (slides.js already stops in hidden tabs). |
| C74 | No change proposed; the finding is recorded (idle rAF loops already stop). |
| C75 | AVIF decode costs CPU on the low-end laptop; equal quality unproven. |
| C76 | A do-not list (MSAA off, fewer casters, no env, threads as tier): a plainer look and edge crawl. Agreed, not built. |

## Disputes settled
1. **C7 vs C11** (Worker vs slicing): they fight, so C11 is the one approved. It is simpler, keeps one code path and hits the same TBT and long-task gates. C11 only slices what is still over 50 ms after C6/C13/C12/C15/C31.
2. **C17**, conditional on 8 ballots, is rejected: see above. A single hitch would mark a fast GPU slow, and the flag persists (localStorage).
3. **C5**, marked "visible", is approved with conditions. stage.js:51's own comment says the slow tier means "pixel ratio 1". The code at stage.js:1304 (pickRatio with a 2.4e6 budget) still returns 1.5 at the Tour canvas, so today the slow tier never cuts pixels. C5 does what the comment documents. It is applied before reveal only, with a floor of 1, and fast GPUs stay unchanged. It is built after C26/C8/C25 so fewer GPUs cross the threshold. The trade (sharpness for frame rate on slow GPUs) goes to the owner as side-by-side stills.
4. **C18** (4 good) is rejected on one well-founded objection: CPU hitches on the owner's laptop would demote a healthy GPU.
5. **C42**'s yardstick is corrected. A, B and C already share retail.js `lawn` (retail.js:45; anchor/inline/pad import `ground` from retail.js), so "first building C 233" cannot move. The duplicate is hq.js T.grass (hq.js:62/156), so the gain lands on a retail -> D switch.
6. **C56** is rejected on a code read (the static imports at stage.js:7-13). **C55** and **C51** are rejected together.
7. **C8** is kept despite being near the anti-flicker work. The ground is not part of the fading-piece order. Fading pieces and the PREPASS are transparent, so they are drawn after the opaque list either way. The new order stays camera-independent. It needs zero pixel diff, or it is reverted.
8. **C25** gets a condition: keep scene.background a Color, not null. stage.js:817/852/1322 and the line-art toggle read it. The dome (depthTest off, radius 1200, inside far 1600) covers every pixel. No transmission material exists in tour/.
9. **C29** (4 good) and **C45** (7 good) are rejected on single well-founded objections: a first-use compile stall and a stale-palette frame.
10. **C12** gets a condition: Chrome may dither canvas gradients, and a 4 px canvas stretched across the screen would show the dither as stripes. Keep the same blur and wrap pass on the narrow canvas.
11. **C1/C2/C3** are compatible and ordered: C2 is the scissor (warm loop only, off before the tier), C1 needs the tier ms, and C3 makes the remaining links async. C34 follows C3.
12. **C9/C23/C10** vs the reverted modulepreload: all three start after first paint or load (not from head), and all are gated on phone and Tour FCP/LCP within +5%. C10 is cut to the simplicity juror's scope.
