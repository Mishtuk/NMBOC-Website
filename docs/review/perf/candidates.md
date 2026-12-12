# Perf candidates (merged)

Ordered by expected gain for a low-end laptop. Paths under demo/public/js unless a css/, src/ or tools/ prefix. Gains are model/guess unless a bench number is given.

| id | title | area | files | gain | risk | effort | look change |
|---|---|---|---|---|---|---|---|
| C1 | Hero sharpen(): run after warm-up and tier timing, bail early, one render per task | 3d-gpu, low-end-tiers | tour/stage.js, hero.js | Laptop: ~200-300 ms less main-thread block; soft Home live 13010 -> ~8000-9000; Home warm-up long task 360/624 -> ~150-250 (model). | low | M | none |
| C2 | Hero warm-up: 15 renders under a 1x1 scissor | 3d-gpu | hero.js | Laptop ~200-250 ms earlier 3D; soft Home live -4 to -5 s more (model). | low | S | none |
| C3 | Compile shaders without blocking: compileAsync/precompile before first Stage draw (Home + Stage) | 3d-build, js-load, critical-path | tour/stage.js, hero.js | Home warm-up long task 360/624 -> ~150-250, TBT 683 -> ~450-530; bigger on AMD iGPU (D3D compile). | medium | M | none |
| C4 | Tour: await compileAsync/precompile before data-tour-mode=3d | 3d-build, critical-path | tour/index.js, tour/stage.js | Tour first-render long task -~140 ms, TBT ~-100. | medium | S | none |
| C5 | Tour slow tier by timed GPU check (not 60 busy frames); real pixel cut and 1024 shadow from start | 3d-gpu, low-end-tiers | tour/stage.js, tour/index.js | Slow GPUs: soft Tour orbit p50 579 -> ~200-300; laptop ~60 fps vs ~35-40 if tour frame ~25-30 ms (guess, never timed on iGPU). Fast GPUs unchanged. | medium | M | visible |
| C6 | Clip every canvas blur to the area it changes (asphalt patches/stains/tracks, soil ruts) | 3d-build | tour/real.js | asphaltTex 649 -> ~100-200 ms at x4; Tour TBT 3128 -> ~2700. | low | S | none |
| C7 | Draw procedural textures in a module Worker (OffscreenCanvas), awaited by Stage.warm | 3d-build, js-load, critical-path | tour/real.js, tour/texwork.js (new), tour/stage.js, buildings/retail.js, buildings/hq.js | Tour TBT -> ~800-1300; longest task <300; ~-300-500 ms live on 4+ cores (guess). | medium | L | none |
| C8 | Draw ground plane after opaque pieces (renderOrder 3.99) so early-z skips covered ground | 3d-gpu | tour/stage.js | Laptop hero phase 7 ~19 -> ~17 ms (guess); soft Home scroll p50 137 -> ~115-125. | low | S | none |
| C9 | Tour 3D boot after first paint instead of window load | js-load, critical-path | stage-boot.js, tour-page.js | Tour 3D live and LCP several s earlier on slow links (guess 3-6 s); ~700 ms at 20 Mbps. | medium | S | none |
| C10 | Home: get 3D module files ahead of the photo queue (early import, low-priority photos, hold background queue until data-gl) | critical-path, net-assets | hero.js | Home 3D live 1.5-5 s earlier on 4G; none on fast link. | medium | S | none |
| C11 | Time-slice heavy recipes (asphaltTex, grain, soilTex, grassTex, plasterTex, makeSky) into <=30 ms chunks | 3d-build, critical-path | tour/real.js, tour/stage.js | No recipe task >50 ms; Tour TBT -~800-1200 at x4; time-to-3D same or +5-10%. | low | M | none |
| C12 | Dark sky as 4x1536 gradient canvas (skip blur copy) | 3d-build | tour/real.js | First dark switch 379 -> ~150; 24 KB upload instead of 18.9 MB. | low | S | none |
| C13 | Sky wrap copies: clip ox=+-W draws to a 3-sigma edge strip | 3d-build | tour/real.js | -150 to -250 ms of makeSky at x4. | low | S | none |
| C14 | Sky canvases GPU-backed (plain createElement canvas, not cv()) | 3d-build | tour/real.js | Most remaining sky cost leaves main thread; -250-400 ms combined with C12/C13. | low | S | none |
| C15 | Build sky and lawn in Stage.warm as their own tasks | 3d-build | tour/stage.js | Longest Tour task 822 -> ~300; E/F/G gap -400-500 (moved, not saved). | low | S | none |
| C16 | Tour LCP: find out whether 16.2 s is a re-paint of the still on .tour-stage::before, then keep one element painting it | critical-path, render-css, net-assets | css/tour.css, css/site.css, tour-page.js | If confirmed: Tour LCP 16208 -> ~1.5-3 s (metric only; visitor already sees the still at ~2 s). | medium | M | none |
| C17 | Tour watchdog: count slow frames across idle gaps, ignore only hidden or >1 s, SLOW_FRAMES 60 -> 30 | 3d-gpu, low-end-tiers | tour/stage.js | Slow tier fires in the first drag; soft Tour orbit 579 -> ~300 with C5. | low | S | slight |
| C18 | Hero watchdog: count frames >90 ms; go to stills when the tier predicts >40 ms at the lowest ratio | low-end-tiers | hero.js | Very weak GPUs fall back to the designed stills; laptop and RTX unaffected. | low | S | none |
| C19 | Tour: stills for Save-Data / deviceMemory < 4 (same gate as the hero) | low-end-tiers | tour/index.js | Low-memory phones/Save-Data: Tour TBT falls to the stills page's (guess). | medium | S | visible |
| C20 | Remember hero tier and sharpen result per GPU and canvas size | 3d-gpu, low-end-tiers | hero.js, tour/stage.js | Repeat visits: ~60-80 ms on laptop plus all sharpen frames on fast GPUs. | medium | M | none |
| C21 | Share the hero's measured tier (ms per MP, gpu-slow) with the Tour | low-end-tiers | hero.js, tour/stage.js | Home -> Tour on a weak GPU starts light with no mid-session switch (guess). | medium | S | slight |
| C22 | Preload the wide Tour still (desktop) incl. from first.js for saved theme | net-assets, render-css, critical-path | src/pages/tour.html, tour/first.js, css/tour.css | Still ~0.15-0.7 s earlier on 4G (guess); does not fix the 16.2 s LCP alone (C16). | low | S | none |
| C23 | Flatten the 3D module waterfall: start stage.js and leaves with index.js | js-load, critical-path | stage-boot.js, tour/index.js, hero.js | ~-80 ms laptop, ~-300 ms 4G, deterministic. | low | S | none |
| C24 | Tour: build the RoomEnvironment PMREM lazily (only hero / non-real branch) | 3d-gpu, 3d-build, low-end-tiers, critical-path | tour/stage.js, hero.js | Tour start -20 to -60 ms at x4, ~2 MB VRAM (guess). | low | S | none |
| C25 | Tour realistic look: drop scene.background cube under the sky dome | 3d-gpu | tour/stage.js | -1 draw call, one full-screen pass (~0.3-0.5 ms iGPU), 2 fewer compiles, 6 MB VRAM per sky. | low | S | none |
| C26 | Tour: redraw the shadow map only when a caster moves, not on glow/tint frames | 3d-gpu | tour/stage.js | Tour phase-window glCalls -15 to -25% (deterministic); 1-2 ms/frame iGPU (guess). | low | S | none |
| C27 | Contact-shadow layers sized to their own pads, not the whole lot | 3d-gpu | tour/stage.js | ~0.4-1 ms/frame iGPU; cheaper bake/upload (guess). | low | M | none |
| C28 | Opaque pieces drawn top-rank first (roof before interior/slab) to cut overdraw | 3d-gpu | tour/stage.js | 10-20% colour-pass fill, ~1-2 ms iGPU at phases 6/7 (guess). | medium | M | slight |
| C29 | Shadow pass: alpha-hash depth material only while a piece fades; plain depth for solid casters | 3d-gpu | tour/stage.js | 0.2-0.8 ms per shadow redraw iGPU; soft Home scroll -3 to -8% (guess). | low | S | none |
| C30 | Realistic bump maps anisotropy 16 -> 4 (colour maps keep 16) | 3d-gpu | tour/real.js | iGPU tour frame -0.5-1.5 ms; soft Tour orbit -5-15% (guess). | medium | S | slight |
| C31 | Upload textures and bake lot paint during warm(), one per task (renderer.initTexture) | 3d-build | tour/stage.js | First-frame task -~175 ms at x4; TBT -100-150. | low | S | none |
| C32 | One PMREMGenerator per Stage, kept alive | 3d-build | tour/stage.js, tour/real.js | 30-150 ms off the first theme switch on iGPU (guess); target <=200 from 379. | low | S | none |
| C33 | Pre-build the other theme's sky at idle after first frames | 3d-build | tour/stage.js, tour/index.js | First switch ~repeat-switch cost (<200). | low | S | none |
| C34 | Home: drop the throwaway WebGL2 probe context | critical-path | hero.js | Home 3D start 0.1-0.3 s sooner at x4 (guess). | low | S | none |
| C35 | Load building modules B..G on demand (idle prefetch) | js-load, net-assets | tour/stage.js, tour/index.js | -42 KB gz, ~-120 KB parse (10-40 ms at x4); first switch must not gain a fetch. | medium | M | none |
| C36 | Brand logos: re-export 27 brands-color webps at max 400 px wide | net-assets | media/brands-color/*.webp, tools/brand-mark.mjs | -211 KB on Home and 9 other pages (~1 s at 200 KB/s). | low | S | none |
| C37 | 1x variant of the wide Tour still via image-set | net-assets, render-css, critical-path | css/tour.css, media/, src/pages/tour.html | DPR-1 only: ~-65-80 KB, 3.6x fewer pixels to decode (50-150 ms x4, guess). | low | M | none |
| C38 | Tour: fetch tour.json, photos.json, jobs.json once, in parallel, before 3D | js-load, critical-path | tour-page.js, job-data.js, src/pages/tour.html | -1 to -2 round trips (~40 ms laptop, ~150-300 ms 4G), ~8 KB gz, 2 requests. | low | S | none |
| C39 | Cloudflare in front of Pages: brotli plus Cache-Control in _headers (needs owner OK) | js-load, net-assets | public/_headers | -19% text bytes (~-90 KB Home, ~0.4 s 4G); repeat visits skip revalidation and may reuse V8 code cache. | low | M | none |
| C40 | Service worker for repeat visits (vendor/fonts cache-first, media SWR) | net-assets | public/sw.js (new), site.js, tools/build.mjs | Repeat visit >10 min: ~-100 round trips, maybe -50-150 ms three compile at x4 (guess). | medium | M | none |
| C41 | weather(): drop unused `key` from customProgramCacheKey so identical wall shaders share a program | 3d-build | tour/real.js | 3 fewer links per retail/job building (~5-10% of Tour link wait; tens of ms per link on iGPU, guess). | low | S | none |
| C42 | Retail lawn reuses the HQ grass canvas | 3d-build | buildings/retail.js, buildings/hq.js | ~80-120 ms at x4 on first switch to C or D; 4-5 MB less memory; 'first building C' 233 -> <=150. | low | S | none |
| C43 | Faster grain() inner loop (same output) | 3d-build | tour/real.js | 1.3-2x on loop, -150-250 ms at x4 (moot if C7 lands). | low | S | none |
| C44 | Stop writing --phi on the .build root each frame; set it on the fill bar with will-change | render-css | hero.js, css/hero.css, tools/qa/flicker.mjs, tools/qa/hero-shots.mjs | ~0.3-1 ms per moving frame (1-4 ms at x4); lower home scroll max 104 (guess). | low | S | none |
| C45 | Skip forced hero render on theme change while the 3D is inactive | idle-memory | hero.js, tour/index.js | Theme switch with hero off-screen saves one frame (20-60 ms laptop, guess). | low | S | none |
| C46 | Battery: no sharpen beyond the base budget, Tour starts light, when getBattery().charging===false | low-end-tiers | hero.js, tour/stage.js | Avoids 2.6-3.6 MP on a throttled GPU (guess 20-40% slower unplugged). | low | S | slight |
| C47 | Software renderer (SwiftShader/llvmpipe/Basic Render) goes to stills | low-end-tiers | hero.js, tour/index.js | Big on software GL (VMs, RDP, no driver); small real reach. | medium | S | none |
| C48 | Cap auto-rotate render rate to 30 fps on the slow tier | idle-memory | tour/stage.js | ~50% GPU/CPU while rotating on weak laptops; battery/thermals. | medium | S | slight |
| C49 | Shrink hero drawing buffer and shadow map after long off-screen idle (slow tier) | idle-memory | hero.js | ~50-90 MB less GPU memory (guess); flicker exposure on return. | high | M | none |
| C50 | Font: wght-only file (30 KB) plus 5 KB digits-only wdth file for .build__num | net-assets | css/site.css, css/hero.css, fonts/, partials preload | -22 KB on the critical path of every page (15-110 ms phone 4G, guess). | medium | M | none |
| C51 | Defer viewer.js / brand-viewer.js and their data modules out of site.js static graph | js-load | js/site.js, js/viewer.js, js/brand-viewer.js | One wave less everywhere (~40 ms laptop, ~150 ms 4G), -9 KB gz, -4 requests. | low | S | none |
| C52 | Ship a tree-shaken three.js build and trimmed addons (offline vendoring) | js-load, net-assets | js/vendor/three.module.min.js, vendor/addons/*, package.json | ~-45-60 KB gz (~0.25 s 4G), 20-40 ms parse at x4 (guess). | medium | M | none |
| C53 | Minify own JS at publish time (needs owner OK: brief says no JS build step) | js-load | demo/tools publish step, public/js/** | ~-50 KB gz and ~half the parse bytes (guess). | low | M | none |
| C54 | Strip CSS comments (move rationale to docs) - build-step variant needs owner OK | render-css | css/site.css, hero.css, tour.css, still.css, seo-pages.css | 13-15 KB gz = ~50-60 ms at 2 Mbps FCP. | medium | M | none |
| C55 | Move icon() out of tour/ui.js so hero-care.js stops loading it | js-load | hero-care.js, tour/ui.js, tour/icon.js (new) | Home -5 KB gz, hero.js graph 3 -> 2 waves (~40 ms laptop); only with C51. | low | S | none |
| C56 | Split hq.js materials from its build (retail.js imports hq.js only for materials) | js-load | buildings/hq.js, buildings/retail.js, buildings/hq-materials.js (new) | ~-17 KB gz Home/Tour first load; works with C35. | low | S | none |
| C57 | warmImages(): batch rect reads (or one IntersectionObserver) instead of O(n^2) getBoundingClientRect | js-load, net-assets, render-css | hero.js | 15-30 ms during Home warm-up (guess); no TBT change. | low | S | none |
| C58 | Pre-decode hydrated slideshow image so the crossfade does not decode on its first frame | render-css | js/slides.js | Removes ~10-30 ms decode spike per auto-advance at x4 (guess). | low | S | none |
| C59 | Split prebuild: building geometry and Builder.finish merge in separate tasks | 3d-build | tour/stage.js | 0-80 ms off one long task at x4 (guess). | low | S | none |
| C60 | Cache generated texture bitmaps across visits (Cache Storage), after C7 | 3d-build | tour/texwork.js (new), tour/real.js | Repeat visits skip almost all recipe CPU (guess); ~10-20 MB disk. | medium | M | none |
| C61 | Ground shader: skip land-variation sines when uLand is 0 | 3d-gpu | tour/stage.js | ~0.05-0.15 ms iGPU; below noise alone, bundle with C8. | low | S | none |
| C62 | Load palettes.css only when a colour scheme is stored | net-assets | js/theme-init.js, src/partials head | -3.5 KB gz and one blocking request; ~5-15 ms FCP on 4G (guess). | low | S | none |
| C63 | Header wordmarks: lazy-load and idle-prefetch the hidden-theme SVG | net-assets | src/partials header, theme-init.js or site.js | -11 KB gz off the first-paint path (~55 ms at 200 KB/s). | low | S | none |
| C64 | Home: share one tour.json fetch | net-assets | hero-care.js, home.js, job-data.js | -1 request, ~4.6 KB gz. | low | S | none |
| C65 | Slideshow takenSlugs(): drop getClientRects forced layout per advance | idle-memory | js/slides.js | 0.2-1 ms per advance on grid pages (guess). | low | S | none |
| C66 | Context-loss recovery: re-run loadGL on webglcontextrestored (resilience) | idle-memory | tour/stage.js, hero.js | No speed gain; 3D returns after driver resets. | medium | M | none |
| C67 | Measurement first: rendered-vs-natural image width audit | net-assets | tools/qa/ (new read-only audit) | Unknown; likely -30-100 KB per hit slot. | low | S | none |
| C68 | content-visibility:auto on Home sections below the hero (only if a trace shows Layout >15 ms) | render-css | css/site.css, css/layout.css | Probably small unless trace shows Layout. | medium | M | none |
| C69 | Delete unused CSS rules (63 dead classes, ~9 KB raw) | render-css | css/site.css, css/pages.css, css/tour.css | ~1.5-2 KB gz; <10 ms FCP. | low | S | none |
| C70 | Remove warmImages scroll listener once the queue is empty | idle-memory | hero.js | Microseconds per scroll event; hygiene. | low | S | none |
| C71 | Theme/colour switch: skip startViewTransition when a live 3D stage is on screen (measure, high flicker risk) | render-css | js/site.js | Tens of ms at best; likely small. | high | S | slight |
| C72 | Release non-current building scenes after 60 s idle (not recommended) | idle-memory | tour/stage.js | 20-60 MB (guess) at the cost of repeat stalls. | high | M | none |
| C73 | Slides visibilitychange refresh loop: already correct (no change) | idle-memory | js/slides.js | None. | low | S | none |
| C74 | Idle rAF loops already correct (no change) | idle-memory | hero.js, tour/stage.js | None. | low | S | none |
| C75 | Not recommended: AVIF for photos | net-assets | tools/media-build.mjs | At best ~-350 KB Home on a slow link; likely CPU loss. | high | L | slight |
| C76 | Not recommended: MSAA to FXAA, fewer shadow casters, no hero env map, hardwareConcurrency as tier signal | low-end-tiers | tour/stage.js, hero.js | None; listed so the jury does not re-propose. | high | S | visible |

## Detail

### C1 Hero sharpen(): run after warm-up and tier timing, bail early, one render per task
- Change: Remove sharpen() from enableProgress (stage.js:748); call it in hero.js after warm-up+tier only if ms<=20 and linear prediction <=1.3*DESK.ms; stop a try when first post-compile render >2*DESK.ms; each timed frame in its own macrotask.
- Evidence: sharpen runs 10 full-res frames + 4 MSAA reallocs on the laptop and fails; its first render compiles all phase-7 programs in one task (getProgramInfoLog 274-282 ms); soft Home live 13010 ms.
- Metric: bench 3d soft Home live+tierMs; real Home canvas still 2496x1434; smooth-loop 'home load+warm-up' max (371); Home TBT
- Low-end value: big

### C2 Hero warm-up: 15 renders under a 1x1 scissor
- Change: setScissor(0,0,1,1)+setScissorTest(true) around warm loop (hero.js:228-232), off after; canvas is opacity 0 until data-gl.
- Evidence: Warm-up draws 15 full 1.8 MP frames only to compile; queued fill ~15x16 ms on the iGPU, ~5 s on SwiftShader.
- Metric: bench soft Home live+tierMs (tierMs unchanged); smooth-loop home warm-up
- Low-end value: big

### C3 Compile shaders without blocking: compileAsync/precompile before first Stage draw (Home + Stage)
- Change: stage.js:405 use compileAsync (tick idles while compiling, set this.compiling); hero.js:221 await it (or Stage.precompile) before the warm loop; Stage.precompile awaits compileAsync per pass.
- Evidence: getProgramInfoLog top self-time on Home (274-282 ms); hero never calls precompile; link waits happen inside first renders.
- Metric: bench --only=cpu getProgramInfoLog self; Home TBT; smooth-loop home warm-up; 3d live (no >10% worse)
- Low-end value: big

### C4 Tour: await compileAsync/precompile before data-tour-mode=3d
- Change: index.js:106-113 await stage.compiling / move precompile (now setTimeout 600, index.js:108) before first render; building switch (index.js:228) keeps old building until new compiled.
- Evidence: getProgramInfoLog 136-141 ms on Tour first frame.
- Metric: bench cpu getProgramInfoLog Tour; Tour tbt, longTasks; Tour 3d live
- Low-end value: some

### C5 Tour slow tier by timed GPU check (not 60 busy frames); real pixel cut and 1024 shadow from start
- Change: Time 3-4 renders (readPixels, one per task) before data-tour-mode=3d; if median >SLOW_MS ratio=max(1,ratio*sqrt(18/ms)), shadow 1024 (also when !fastGPU at stage.js:226), budget 1.8e6; store in gpu-slow; apply at settle only; keep watchBudget as backstop.
- Evidence: watchBudget fallback pickRatio(...,2.4e6) is still 1.5 at the laptop's 0.86 MP Tour canvas, so slow tier changes only the shadow map; soft Tour got no slow tier; orbit p50 579 ms.
- Metric: bench soft Tour orbit p50, ratio, gpu-slow; real Tour live within 5%; slow-tier screenshots
- Low-end value: big

### C6 Clip every canvas blur to the area it changes (asphalt patches/stains/tracks, soil ruts)
- Change: In asphaltTex (real.js:165-187) and soilTex ruts (:528) add beginPath/rect/clip with 3r+2 margin inside each save/restore before x.filter blur; pixels identical.
- Evidence: asphaltTex 649 ms self (Tour #1) from ~20 blurred fills on 1024^2 canvases; soilTex runs no filter and costs 44 ms.
- Metric: profile-tour asphaltTex self; Tour tbt/longTasks; pixel hash before==after
- Low-end value: big

### C7 Draw procedural textures in a module Worker (OffscreenCanvas), awaited by Stage.warm
- Change: Pure canvas code runs in a module worker (1-2 by hardwareConcurrency), same seeds, same willReadFrequently raster; returns ImageBitmaps (flipY, flipY=false on texture); warm awaits pending jobs; main-thread fallback; CSP falls back to script-src 'self'.
- Evidence: Recipes ~1.8 s of 3.9 s busy at x4 (asphalt 649, grain 573, sky 512); Tour TBT 2590-3128, longest task 822 ms.
- Metric: Tour tbt, longTasks, 3d live; smooth-loop E/F/G gap; pixel hash worker vs main
- Low-end value: big

### C8 Draw ground plane after opaque pieces (renderOrder 3.99) so early-z skips covered ground
- Change: After stage.js:249 set ground.renderOrder=3.99; sky dome stays -1000; order stays camera-independent; pixel-diff phases 3/6/7 and tour stills.
- Evidence: r170 opaque sort is renderOrder then material.id; ground (renderOrder 0) is fully shaded before pieces (3.x); ground ~4 ms on the iGPU.
- Metric: bench soft Home scroll p50, renderMsP50; soft Tour orbit; draw calls unchanged
- Low-end value: big

### C9 Tour 3D boot after first paint instead of window load
- Change: Replace 'await load' (stage-boot.js:9) with race: first paint + requestIdleCallback(timeout ~1500-3000) vs load; keep IntersectionObserver gate and Save-Data/2G wait for load; nothing added to head.
- Evidence: 4G x4 Tour: load 8472 ms, first long task 11472, last 16201; ~7 s of boot waits for load.
- Metric: perf.mjs /tour.html 4g x4 lcp, fcp, first long task; bench Tour live; phone FCP within +5%
- Low-end value: big

### C10 Home: get 3D module files ahead of the photo queue (early import, low-priority photos, hold background queue until data-gl)
- Change: At load import('./tour/stage.js') and theme.js (fetch+parse only); non-urgent warm photos fetchPriority 'low'; background pump loop waits for data-gl or 6 s (urgent near-screen fetches kept); phone path unchanged.
- Evidence: armGL waits 8 photos (~0.4 MB) before 3D files; desktop budget Infinity, ~56 lazy images stream while three/stage download; Home 3D warm-up at 10387 ms on 4G x4 (load 3657).
- Metric: perf.mjs / 4g x4 time of warm-up long task and data-gl; hero-perf scroll no empty boxes
- Low-end value: big

### C11 Time-slice heavy recipes (asphaltTex, grain, soilTex, grassTex, plasterTex, makeSky) into <=30 ms chunks
- Change: Generator per pass (same draw order and rng), runSliced with setTimeout(0) between ~30 ms slices; warm pumps them; grain by getImageData bands of 128 rows. Alternative to C7 if Worker rejected.
- Evidence: One recipe = one task (warm yields only per material); Tour has 10 long tasks, longest 822 ms; E/F/G load gaps 858-892.
- Metric: Tour tbt, longTasks max; smooth-loop E/F/G gap; 3d live within 10%
- Low-end value: big

### C12 Dark sky as 4x1536 gradient canvas (skip blur copy)
- Change: makeSky (real.js:425-482): dark sky is gradient-only on a narrow canvas used directly; blur of a vertical ramp is the ramp (LinearFilter, no mips).
- Evidence: makeSky 512 ms self; 18.9 MB background upload; 'tour theme->dark first' 379 ms.
- Metric: makeSky self; smooth-loop theme->dark first; light/dark screenshots 390/1280
- Low-end value: big

### C13 Sky wrap copies: clip ox=+-W draws to a 3-sigma edge strip
- Change: In the two wrap passes (real.js:445-447, 471-473, 476) clip the +-W drawImage calls to seam strips.
- Evidence: 6 full-canvas blurred drawImage on 4.7 MP software canvases; edge copies only add a seam fringe.
- Metric: makeSky self; screenshots light/dark
- Low-end value: big

### C14 Sky canvases GPU-backed (plain createElement canvas, not cv())
- Change: makeSky never reads pixels: create canvases without willReadFrequently so blurs run on GPU raster and upload is a GPU copy; gate with screenshots (GPU blur may downsample at large sigma).
- Evidence: 18.9 MB upload part of texSubImage2D 126 ms; software blurs on main thread.
- Metric: makeSky self; Tour tbt; sky screenshots
- Low-end value: some

### C15 Build sky and lawn in Stage.warm as their own tasks
- Change: In warm(id) yield, build makeSky for the current key into this.skies (key code of stage.js:895-898), yield, then cf.ground(); applyRig finds both ready.
- Evidence: stage.js:898 builds sky (512 ms) inside setBuilding with load()+bakePaint+compile: likely the 822 ms task; E/F/G open the same way.
- Metric: Tour longTasks max; smooth-loop E/F/G gap
- Low-end value: big

### C16 Tour LCP: find out whether 16.2 s is a re-paint of the still on .tour-stage::before, then keep one element painting it
- Change: Step 1: log all LCP entries on 1366x768 x4 4G. Step 2 if confirmed: keep .tour-loading painting the still until the swap ends, or stop the stage ::before being a later/larger candidate.
- Evidence: LCP 16208 on DIV.tour-stage (fcp 1252); RTX bench names div.tour-loading at 424 ms; swap at site.css:681-682, tour.css:205-210.
- Metric: perf.mjs /tour.html laptop x4 4g lcp, lcpEl
- Low-end value: big

### C17 Tour watchdog: count slow frames across idle gaps, ignore only hidden or >1 s, SLOW_FRAMES 60 -> 30
- Change: In watchBudget (stage.js:1294-1309) do not reset the count on idle; skip only document.hidden or raw>1 s; SLOW_FRAMES=30 (stage.js:51).
- Evidence: Frames >0.25 s reset the count so the slowest GPUs are never flagged; soft drag gave 43 busy frames <60.
- Metric: bench soft Tour slowTier flag, ratio, orbit p50; RTX unchanged
- Low-end value: big

### C18 Hero watchdog: count frames >90 ms; go to stills when the tier predicts >40 ms at the lowest ratio
- Change: Pass raw delta to watch() (not dt clamped at 0.1, hero.js:138/158), ignore only hidden or >1 s; after the tier, if ms*(0.75/ratio)^2>40 call dropGL() before reveal.
- Evidence: Soft Home scroll p50/p90 137/175 ms: every frame >=90 ms so watch() never counts one; page runs at ~7 fps.
- Metric: bench soft Home scroll p50/p90 and data-gl; RTX unchanged
- Low-end value: some

### C19 Tour: stills for Save-Data / deviceMemory < 4 (same gate as the hero)
- Change: Extend webglOK() (index.js:9-11) with navigator.connection.saveData or deviceMemory<4 -> stills.
- Evidence: Hero holds 3D back on these (hero.js:199); Tour builds the full scene (~1.7 s textures).
- Metric: bench phone profile with deviceMemory=2: tbt, LCP, data-tour-mode
- Low-end value: big

### C20 Remember hero tier and sharpen result per GPU and canvas size
- Change: Store {gpu, cssW, cssH, dpr, ratio, shadow} in localStorage after tier/sharpen, update on watchdog; same key on a repeat visit sets ratio/shadow directly (warm-up kept); expire 7 days or retime once at idle.
- Evidence: Tier (4 frames, hero.js:237) and sharpen (5 per try) run every visit (stage.js:748 comment).
- Metric: bench Home live with pre-seeded vs empty localStorage; smooth-loop warm-up
- Low-end value: some

### C21 Share the hero's measured tier (ms per MP, gpu-slow) with the Tour
- Change: After hero tier store 'gpu-ms' {gpu, msPerMP}; set gpu-slow when tier lowers ratio; Tour constructor derives starting budget (~15 ms/msPerMP, never above today's) and 1024 shadow if slow.
- Evidence: Only stage.js:1302 writes gpu-slow and the hero returns early (stage.js:1296); Tour has no up-front timing.
- Metric: bench soft Home then Tour: Tour ratio at live, orbit p50
- Low-end value: some

### C22 Preload the wide Tour still (desktop) incl. from first.js for saved theme
- Change: Add preload as=image fetchpriority=high media (min-width:700px) for light/dark wide still, or first.js appends it knowing saved theme/season/deep link; no inline script.
- Evidence: tour.html preloads only (max-width:699px) stills; wide still is a CSS custom-property background found after tour.css parses, Low priority.
- Metric: perf.mjs /tour.html first LCP entry time, KB
- Low-end value: some

### C23 Flatten the 3D module waterfall: start stage.js and leaves with index.js
- Change: Promise.all import('./tour/stage.js') with tour/index.js in stage-boot.js; dynamic imports for leaves (common, site, retail, BufferGeometryUtils); same in hero.js loadGL; node test that list is subset of static graph.
- Evidence: Tour = 5 dependent waves, 23 modules; Home GL = 3 waves; index.js:91 requests stage.js only after index and three arrive.
- Metric: bench Home live 2015, Tour live 5683; perf 4g first-long-task start
- Low-end value: some

### C24 Tour: build the RoomEnvironment PMREM lazily (only hero / non-real branch)
- Change: Move stage.js:214-222 into a getter used by applyRig non-real branch (:923) and setProgress (:826); Tour (photo:true, all 7 buildings realistic) never builds it; optionally initEnv after a yield for the hero.
- Evidence: Built in every constructor (6 cube faces, blur passes, sync compiles) then replaced by sky.env before the first Tour frame; getProgramInfoLog 136 + shaderSource 54 ms in part.
- Metric: Tour tbt/longest long task; Tour live; Tour stills light/dark identical
- Low-end value: some

### C25 Tour realistic look: drop scene.background cube under the sky dome
- Change: In applyRig real branch (stage.js:903-906) scene.background=null/Color, drop backgroundIntensity; skyDome (radius 1200, depthTest off) covers all pixels.
- Evidence: bg is an equirect CanvasTexture -> 512 cube RT conversion + 2 compiles + a full-screen backgroundCube draw every frame, overwritten by the dome.
- Metric: bench Tour glCalls (-~0.8%), soft Tour orbit p50, theme->dark first
- Low-end value: some

### C26 Tour: redraw the shadow map only when a caster moves, not on glow/tint frames
- Change: Set shadowDirty in stepAnim's step() only when g.t changes (after stage.js:654) instead of every busy frame (stage.js:1274); placeCare/updateTargets already set it.
- Evidence: Glow keeps busy for 1.55 s after each group lands; every such frame re-renders all casters into 2048.
- Metric: bench Tour glCalls/glTris, phase-change p99; shadow screenshots
- Low-end value: some

### C27 Contact-shadow layers sized to their own pads, not the whole lot
- Change: In bakeContact (stage.js:64-82) and load (:345-353) size canvas and quad to each layer's pads +-2*blur clipped to bounds, same texel density.
- Evidence: Each layer is a blended quad over the full bounds+16 m (anchor 152x134 m, 912x804 canvas), 4x MSAA, every frame.
- Metric: bench soft Home scroll, Tour orbit; contact-shadow pixel diff
- Low-end value: some

### C28 Opaque pieces drawn top-rank first (roof before interior/slab) to cut overdraw
- Change: For settled opaque pieces only, renderOrder = ORDER.in + (MAXRANK-rank); fading pieces keep order; pixel-diff all phases (coplanar ties). Only if C8 shows still fill-bound.
- Evidence: g.order=rank*100+index draws roof last over 3-4 hidden shaded layers (PBR + 16-tap shadows).
- Metric: soft Home scroll/renderMsP50 at phases 6/7; screenshot diff
- Low-end value: some

### C29 Shadow pass: alpha-hash depth material only while a piece fades; plain depth for solid casters
- Change: In applyGroup (stage.js:575) customDepthMaterial = mid ? g.hashDepth : shared SOLID_DEPTH (RGBA packing, no alphaHash); bit-identical at opacity 1.
- Evidence: stage.js:341 gives each caster an alphaHash depth material with discard, killing early-Z through the shadow pass (3-4 deep overlap).
- Metric: soft Home scroll/renderMsP50; shadow screenshots
- Low-end value: some

### C30 Realistic bump maps anisotropy 16 -> 4 (colour maps keep 16)
- Change: tex() (real.js:50-57): anisotropy = srgb ? 16 : 4; check grazing-angle stills and orbit video for shimmer.
- Evidence: Bump sampled 3x/fragment on grazing lots and roofs; aniso 16 on all procedural textures.
- Metric: soft Tour orbit p50; RTX Tour orbit p99; grazing screenshot diff
- Low-end value: some

### C31 Upload textures and bake lot paint during warm(), one per task (renderer.initTexture)
- Change: In warm() call renderer.initTexture on map/bumpMap/alphaMap/roughnessMap per material and the sky bg; move bakePaint (stage.js:328) into warm, one per task.
- Evidence: texSubImage2D 126 ms and bakePaint 50 ms land inside the first render with the program waits.
- Metric: Tour tbt/longTasks; profile texSubImage2D; Tour live
- Low-end value: some

### C32 One PMREMGenerator per Stage, kept alive
- Change: Create this.pmrem once, dispose in Stage.dispose, pass to makeSky (real.js:411-414 stops creating/disposing); keep env sky MeshBasic materials module-level.
- Evidence: Each makeSky disposes its generator, deleting the blur program; first theme switch re-links it.
- Metric: smooth-loop theme->dark first; Tour longTasks
- Low-end value: some

### C33 Pre-build the other theme's sky at idle after first frames
- Change: After precompile use requestIdleCallback to fill this.skies for the opposite palette, after C12 and C32 make it cheap; initTexture the bg; phones may skip.
- Evidence: skies cached only on demand; first switch slowest (379 ms).
- Metric: smooth-loop theme->dark first; Tour tbt must not rise
- Low-end value: some

### C34 Home: drop the throwaway WebGL2 probe context
- Change: webgl2() (hero.js:196-201): keep saveData/deviceMemory, replace probe+loseContext with !!window.WebGL2RenderingContext; Stage constructor failure already goes to dropGL.
- Evidence: Tour comment (index.js:10): probe cost ~0.3 s; Home still makes one then a second real context.
- Metric: smooth-loop home warm-up; hero-perf first-3D time
- Low-end value: some

### C35 Load building modules B..G on demand (idle prefetch)
- Change: Replace 7 static imports (stage.js:7-13) with ensureBuilding(id) awaited in warm(id); A first; others prefetched at idle after the 3D is live.
- Evidence: Home and Tour first view build only A; inline/pad/sunnyside/oceancity/statenisland = 120 KB raw / ~42 KB gz.
- Metric: bench Home/Tour KB; smooth-loop first building C/B <=150
- Low-end value: some

### C36 Brand logos: re-export 27 brands-color webps at max 400 px wide
- Change: sharp re-export max 400 px (q80, alpha 80), keep 160 px height cap; update generator.
- Evidence: Shown at <=133 CSS px (266 at DPR2); files up to 640 px; 424 KB total -> 213 KB.
- Metric: bench load / KB (2631 -> ~2420); logo-wall screenshots 1280/390 DPR2
- Low-end value: some

### C37 1x variant of the wide Tour still via image-set
- Change: Make ~1480-1560 px light/dark copies; --tf-l/--tf-d image-set(url(1x) 1x, url(wide) 2x), like tour.css:198; preload with matching imagesrcset.
- Evidence: Wide still 2964x1140 (124.6/105.2 KB) drawn at 'auto 100cqh' (~553-600 px tall at 1366x768): 2x oversampled at DPR 1.
- Metric: Tour LCP and KB at DPR 1; 1280 screenshots match
- Low-end value: some

### C38 Tour: fetch tour.json, photos.json, jobs.json once, in parallel, before 3D
- Change: Promise.all in tour-page.js:102-105; loadJobData returns the raw tour object; models block (:250-252) reuses cached data and renders before bootStage; optional preload as=fetch for tour.json.
- Evidence: tour.json fetched twice (serial), jobs.json 2-3x; models list waits for the 3D.
- Metric: bench Tour reqs/KB; perf 4g time to panel render
- Low-end value: some

### C39 Cloudflare in front of Pages: brotli plus Cache-Control in _headers (needs owner OK)
- Change: Add /fonts/*, /js/vendor/* immutable 1 year (rename on three bump), /media/* 1 day + SWR; HTML/own JS/CSS revalidate.
- Evidence: GitHub Pages ignores _headers, max-age=600, gzip only; brotli measured: three 172->139 KB, site.css 32->26.6 KB.
- Metric: perf KB at 4g; warm-cache run (new)
- Low-end value: some

### C40 Service worker for repeat visits (vendor/fonts cache-first, media SWR)
- Change: Cache-first /js/vendor/*, /fonts/*; SWR /media/*; network-first HTML, /js/*.js, /css, /data; cache name from build stamp; CSP already allows same-origin SW.
- Evidence: max-age=600 means ~100 conditional GETs per repeat visit; scripts from Cache Storage can keep V8 code cache; bench has cache disabled.
- Metric: new warm-cache bench pass: Home/Tour load, tbt, reqs
- Low-end value: some

### C41 weather(): drop unused `key` from customProgramCacheKey so identical wall shaders share a program
- Change: real.js:354 key = weather|topY|base|baseH|band|streak (all baked constants stay).
- Evidence: retail r_panel/r_eifs/r_nbr/r_brick use WALL unchanged: 4 byte-identical programs; applies to A,B,C,E,F,G.
- Metric: GL linkProgram count on /tour.html; getProgramInfoLog ms
- Low-end value: some

### C42 Retail lawn reuses the HQ grass canvas
- Change: Export hq.js groundTex as lawnTex; retail.js:45-46 ground = () => ({map: lawnTex()}); clone shares the Source.
- Evidence: Same grassTex(6,1024,true) recipe and repeat built twice (retail.js:45, hq.js:62/156): 18k strokes + 1 MP grain + 4 MB upload each.
- Metric: smooth-loop first building C; lawn screenshots C/D
- Low-end value: some

### C43 Faster grain() inner loop (same output)
- Change: real.js:31-40: integer offset once per pixel, Uint8Array clamp table, skip tint multiplies when tintK=0; pixel-hash.
- Evidence: grain 573 ms self (~11 MP); ~50 ns/pixel at x4.
- Metric: profile-tour grain self; pixel hash per recipe
- Low-end value: some

### C44 Stop writing --phi on the .build root each frame; set it on the fill bar with will-change
- Change: Cache .build__fill and set --phi there (hero.js:128); will-change: transform on the bar; point flicker.mjs:45 and hero-shots.mjs:13/50 at the fill.
- Evidence: Inherited custom property written on .build restyles ~413 elements per moving frame; only reader is hero.css:77.
- Metric: smooth-loop home scroll/resize max; hero-perf renderMs; Recalculate Style elementCount
- Low-end value: some

### C45 Skip forced hero render on theme change while the 3D is inactive
- Change: In watchTheme callback (hero.js ~249) apply palette always, render(true) only when inView && !document.hidden; wake() renders on re-entry; check tour/index.js.
- Evidence: Full render incl. shadow pass for an off-screen or hidden canvas (3.5 ms RTX, up to 187 ms soft).
- Metric: smooth-loop theme switch with hero scrolled away
- Low-end value: some

### C46 Battery: no sharpen beyond the base budget, Tour starts light, when getBattery().charging===false
- Change: Await navigator.getBattery (secure context); on battery skip sharpen and start Tour at 1.8e6 with 1024 shadow; unchanged if missing or charging.
- Evidence: No code reads power state; sharpen is the only step above baseline; iGPUs clock down on battery.
- Metric: bench with getBattery stubbed charging:false: ratio, renderMsP50, Tour shadowMap
- Low-end value: some

### C47 Software renderer (SwiftShader/llvmpipe/Basic Render) goes to stills
- Change: Read UNMASKED_RENDERER from the probe/Stage context; on /SwiftShader|llvmpipe|softpipe|Basic Render/i return false / call fail() before warm(). Keep a bench-only force key or lose the soft proxy.
- Evidence: Soft pass: Home live 13010 ms, scroll 137 ms, Tour orbit 579 ms.
- Metric: bench soft pass shows stills; RTX unchanged
- Low-end value: none

### C48 Cap auto-rotate render rate to 30 fps on the slow tier
- Change: In Stage.tick (stage.js:1256) when only autoRotate keeps it busy and gpu-slow, render on alternate rAFs with accumulated dt (speed 0.55 unchanged).
- Evidence: stage.js:1285 keeps a 60 fps loop (~118 calls, 86 K tris/frame); rotate starts paused.
- Metric: new rotate frame-cost probe or CPU profile during rotate
- Low-end value: some

### C49 Shrink hero drawing buffer and shadow map after long off-screen idle (slow tier)
- Change: In the IntersectionObserver (hero.js:346) after ~10 s off-screen on gpu-slow/low deviceMemory setSize(1,1) and drop the shadow map; restore on re-entry with shadowDirty while flipbook still shows.
- Evidence: Canvas stays 2496x1434 with MSAA + 2048 shadow (~60-90 MB VRAM, estimated) for the whole page; dropGL only on failure.
- Metric: Chrome task manager GPU memory (new probe); smooth-loop home scroll <=70
- Low-end value: some

### C50 Font: wght-only file (30 KB) plus 5 KB digits-only wdth file for .build__num
- Change: Swap the 57 KB wdth+wght file for instrument-sans-latin-wght-normal.woff2 as @font-face and preload; second @font-face (fonttools subset, digits+space) for hero.css:131 font-stretch 75%.
- Evidence: Only hero.css:131 uses non-100% stretch; wdth axis costs 27 KB; font preloaded on every page, incompressible.
- Metric: perf fcp/lcp / and /about.html 390x844 x4 4g; numeral screenshots
- Low-end value: none

### C51 Defer viewer.js / brand-viewer.js and their data modules out of site.js static graph
- Change: Import at requestIdleCallback (~2 s) and on first pointerover/touchstart/focusin/Enter; click guard that preventDefaults, awaits import, re-clicks.
- Evidence: site.js:3 imports viewer -> viewer-core/job-data/slides-core (4 modules, 9 KB gz), 3 waves before page scripts run.
- Metric: perf per-page FCP/LCP; bench load reqs (Home 107, Tour 77)
- Low-end value: some

### C52 Ship a tree-shaken three.js build and trimmed addons (offline vendoring)
- Change: One-off offline bundle of ~55 used names; BufferGeometryUtils to mergeGeometries+mergeVertices; strip OrbitControls comments; needs a bundler at vendor time (not a runtime step).
- Evidence: three.min 691,648 B raw / 172 KB gz = 47% of the Tour graph; addons 33 KB each for 2 functions.
- Metric: bench Home/Tour KB and busy; all 7 buildings, walk mode, hotspots load
- Low-end value: some

### C53 Minify own JS at publish time (needs owner OK: brief says no JS build step)
- Change: Keep public/js as source; strip comments/whitespace on the copy to the Pages repo.
- Evidence: Own JS ~560 KB raw / ~190 KB gz in the Tour graph, heavily commented.
- Metric: bench Tour KB/busy on a minified copy
- Low-end value: some

### C54 Strip CSS comments (move rationale to docs) - build-step variant needs owner OK
- Change: (a) One-off move of design comments into docs/ keeping CSS lean; or (b) strip in tools/build.mjs.
- Evidence: Level-9 gzip: site.css 32.0->23.2 KB, hero 9.5->5.4, tour 9.5->4.7; Home ~46.5->~33, Tour ~51->~36 KB gz render-blocking.
- Metric: perf cssBytes, Home/Tour FCP at 4G
- Low-end value: some

### C55 Move icon() out of tour/ui.js so hero-care.js stops loading it
- Change: ICON+icon() into tour/icon.js; ui.js re-exports it; hero-care.js imports icon.js.
- Evidence: hero-care.js:8 imports ui.js (15 KB raw / 5 KB gz) for one 3-line helper; Home 3D path never loads ui.js.
- Metric: bench Home reqs/KB
- Low-end value: none

### C56 Split hq.js materials from its build (retail.js imports hq.js only for materials)
- Change: Move hq materials/T into hq-materials.js; hq.js and retail.js import it.
- Evidence: retail.js:7/79 imports hq.js for HQM, pulling hq build() (~60 KB raw / 17 KB gz) onto A's path.
- Metric: bench Home/Tour KB
- Low-end value: none

### C57 warmImages(): batch rect reads (or one IntersectionObserver) instead of O(n^2) getBoundingClientRect
- Change: pump() (hero.js:296-315): read all rects once per pump into an array, sort, take N; or one IO rootMargin 150% for urgent plus nearest-first background; 8-image phone budget and 4 s cap stay.
- Evidence: take 21 + pump 13 + measure 14 ms self at x4 (~2-3% of busy); ~6000 rect reads with 56 queued; runs every scroll frame on phones (~66 reads).
- Metric: bench cpu take/pump/measure self; smooth-loop warm-up; trace Layout
- Low-end value: none

### C58 Pre-decode hydrated slideshow image so the crossfade does not decode on its first frame
- Change: In hydrate() (slides.js:47-51) call .decode() (catch no-op) on the new slide img for neighbours hydrated by warm().
- Evidence: Hydrated neighbour sits at opacity 0 (site.css:760) so decode lands in the 1200 ms fade; 960-1600 px webp.
- Metric: new 20 s dwell on home slideshow: long task/max rAF gap; home full-page scroll max
- Low-end value: some

### C59 Split prebuild: building geometry and Builder.finish merge in separate tasks
- Change: stage.js:284-291: mod.build(b), yield, b.finish() (mergeGeometries, kit.js:616); measure first, drop if under 50 ms.
- Evidence: mergeGeometries 31 ms (Tour), 16 (Home) plus copy/applyMatrix4 under prebuild; task size unmeasured.
- Metric: Tour longTasks; smooth-loop first building C / phone B
- Low-end value: some

### C60 Cache generated texture bitmaps across visits (Cache Storage), after C7
- Change: Worker encodes finished canvases (convertToBlob PNG) into caches.open('tex-v1') keyed by recipe+args+version; decode with createImageBitmap off-thread next visit.
- Evidence: Recipes deterministic, ~1.8 s CPU at x4 each visit; max-age 600 does not help.
- Metric: Tour 3d live and tbt on a warm second visit
- Low-end value: some

### C61 Ground shader: skip land-variation sines when uLand is 0
- Change: Wrap injected la/lb lines (stage.js:238-245) in if (uLand > 0.0) (uniform branch).
- Evidence: 6 sin() per ground fragment even at uLand=0 (Home hero, snow).
- Metric: soft Home renderMsP50 within noise
- Low-end value: none

### C62 Load palettes.css only when a colour scheme is stored
- Change: Drop the render-blocking link; theme-init.js appends it when localStorage holds a scheme and when the Colours panel picks one.
- Evidence: palettes.css 19.5 KB (3.5 KB gz) holds only :root[data-scheme] blocks; default is in site.css.
- Metric: perf fcp / and /about.html at x4 4g
- Low-end value: none

### C63 Header wordmarks: lazy-load and idle-prefetch the hidden-theme SVG
- Change: Hidden-theme logo img loading=lazy; prefetch with new Image() at idle so a theme switch has no blank frame.
- Evidence: Both wordmarks eager, 24.5 KB raw / 10.9 KB gz each, one display:none.
- Metric: perf fcp/KB; flicker.mjs theme switch
- Low-end value: none

### C64 Home: share one tour.json fetch
- Change: One cached promise in job-data.js used by hero-care.js:30 and home.js:13 (forms.js:274).
- Evidence: tour.json (17 KB raw) fetched twice on Home.
- Metric: bench load reqs /
- Low-end value: none

### C65 Slideshow takenSlugs(): drop getClientRects forced layout per advance
- Change: Use the IO onScreen flag instead of root.getClientRects() (slides.js:14) per controller per advance/peek.
- Evidence: Forced layout for all live controllers every 6.5 s per visible slideshow.
- Metric: CPU profile /projects.html 20 s idle Layout
- Low-end value: none

### C66 Context-loss recovery: re-run loadGL on webglcontextrestored (resilience)
- Change: Listen for webglcontextrestored; hero re-runs loadGL once at idle (dropGL already tears down); no restore handler exists today (stage.js:208-209).
- Evidence: A lost context permanently ends 3D for that page view.
- Metric: manual WEBGL_lose_context test
- Low-end value: none

### C67 Measurement first: rendered-vs-natural image width audit
- Change: One headless pass per page and viewport (1366x768 DPR1, 1109x681 DPR1.5, 390x844 DPR2): clientWidth*DPR vs naturalWidth and KB; fix sizes/ladder only where gap measured.
- Evidence: clamp(480px,24.7vw,632px) floor, 33vw/46vw grids and projects.html (165 pictures, 7.3 MB) unverified.
- Metric: audit table; then bench KB / and /projects.html
- Low-end value: none

### C68 content-visibility:auto on Home sections below the hero (only if a trace shows Layout >15 ms)
- Change: content-visibility:auto + contain-intrinsic-size:auto on below-hero sections (pattern in seo-pages.css:185/206); keep .build and first section out; watch warmImages rect reads and CLS.
- Evidence: ~780 elements outside .build, 74 lazy imgs; no trace ties resize max 100 / scroll 104 to layout.
- Metric: resize x5 max; trace Layout; CLS <=0.02
- Low-end value: none

### C69 Delete unused CSS rules (63 dead classes, ~9 KB raw)
- Change: Remove reels-*, lb-btns, tm-*, count-*, pull-*, photo3/4, head-band, stage-grid, home-top etc after rechecking against seo-pages.mjs output and dialog markup.
- Evidence: Static scan: 63 classes in site.css unused; .reel has permanent will-change:transform (site.css:1217).
- Metric: cssBytes; Home FCP within noise
- Low-end value: none

### C70 Remove warmImages scroll listener once the queue is empty
- Change: Keep handler reference, removeEventListener when q.length===0 && busy===0.
- Evidence: hero.js:315 listener never removed; second scroll listener at :338.
- Metric: smooth-loop home scroll (unchanged)
- Low-end value: none

### C71 Theme/colour switch: skip startViewTransition when a live 3D stage is on screen (measure, high flicker risk)
- Change: site.js:43/:55: apply directly when .build[data-gl] or tour 3d is on screen; keep crossfade elsewhere; revert on any flicker.mjs flag.
- Evidence: Full-viewport snapshot includes the WebGL canvas; theme->dark 379 ms is mostly 3D texture rebuild (tour/theme.js:128).
- Metric: smooth-loop theme->dark first, home theme->dark; flicker.mjs
- Low-end value: none

### C72 Release non-current building scenes after 60 s idle (not recommended)
- Change: Evict unused cache entries (stage.js:182/374) with the dispose code (:1353-1356), rebuild on demand.
- Evidence: Cache never evicts; rebuild costs the exact long task the round targets.
- Metric: performance.memory after cycling A,B,C,HQ; building-switch max gap
- Low-end value: none

### C73 Slides visibilitychange refresh loop: already correct (no change)
- Change: No change; schedule() already checks tabVisible, hidden tabs stop.
- Evidence: slides.js:203, :179.
- Metric: none
- Low-end value: none

### C74 Idle rAF loops already correct (no change)
- Change: No change; hero.js:147, stage.js:1290, setActive(false) off-screen, Stage.dispose forceContextLoss; only perpetual loop is user-started auto-rotate (C48).
- Evidence: Code read of hero.js:135-148, 346-351; stage.js:1246-1291, 1347-1362.
- Metric: none
- Low-end value: none

### C75 Not recommended: AVIF for photos
- Change: Do not add <source type=image/avif>.
- Evidence: AVIF q50 -26% vs WebP but q60 +1% (equal quality unproven); decodes slower on CPU, hurts the low-end laptop; doubles 62 MB media.
- Metric: n/a
- Low-end value: none

### C76 Not recommended: MSAA to FXAA, fewer shadow casters, no hero env map, hardwareConcurrency as tier signal
- Change: Do not do these: MSAA fixed at context creation, without it edges crawl (flicker p90 2497 vs 991); plainer look; CPU threads say nothing about the iGPU. Timed frames are the signal.
- Evidence: hero.js:214-215 flicker numbers.
- Metric: n/a
- Low-end value: none
