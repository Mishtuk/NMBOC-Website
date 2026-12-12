# Jury ballot: regression-risk (QA lead)
Lens: flicker, races, stale caches, theme/season, reduced motion, phones, Safari, context loss. Score 5 = do first.
Gate for all 3D changes: tools/qa/flicker.mjs + smooth-loop.mjs + pixel diff, 404 tests green.

| id | verdict | score | reason / condition |
|---|---|---|---|
| C1 | conditional | 4 | Only if sharpen finishes before data-gl reveal (no DPR/ratio change after reveal) and flicker.mjs is clean. |
| C2 | good | 4 | Canvas hidden during warm-up; reset scissor in finally, also on context loss. |
| C3 | conditional | 3 | Needs sync fallback without parallel-compile ext (Safari); guard setBuilding/theme during compiling. |
| C4 | conditional | 3 | Keep old building until compiled; rapid-click race test. |
| C5 | conditional | 2 | Visible, noisy timing could misclassify fast GPUs; apply only at settle, never mid-scroll. |
| C6 | good | 5 | Pixel-identical, local; verify by pixel hash. |
| C7 | conditional | 2 | Safari OffscreenCanvas ctx.filter unsupported; only with proven main fallback and pixel hash worker==main. |
| C8 | conditional | 2 | Touches draw order (anti-flicker area); only if camera-independent and flicker + zero pixel diff pass. |
| C9 | conditional | 3 | Boot race with IO gate; check LCP and no double init. |
| C10 | conditional | 3 | Must prove no empty photo boxes in hero-perf scroll. |
| C11 | good | 4 | Same rng order; guard against setBuilding/theme switch mid-slice. |
| C12 | conditional | 3 | Pixel diff dark sky and PMREM env reflections. |
| C13 | conditional | 3 | Seam pixel diff must be zero. |
| C14 | bad | 2 | GPU raster differs per driver; look and context-loss risk. |
| C15 | good | 4 | Reordering only; check cache keys on theme/season. |
| C16 | good | 4 | Measure step is safe; swap change needs flicker run. |
| C17 | conditional | 3 | Tab-throttle false positives; keep hidden-skip. |
| C18 | conditional | 3 | Must not demote healthy laptops; RTX/laptop unchanged. |
| C19 | bad | 2 | Visible look loss on 4 GB phones; owner wants 3D. |
| C20 | bad | 2 | Stale per-GPU cache after driver/window changes; sticky slow tier. |
| C21 | bad | 2 | Cross-page sticky slow flag, slight look change. |
| C22 | good | 4 | Media-gated preload; watch wrong-theme wasted bytes. |
| C23 | conditional | 4 | Only with node test subset-of-static-graph. |
| C24 | conditional | 3 | Ensure hero and theme switch (setProgress) still get env. |
| C25 | conditional | 3 | Pixel diff on reflections/edges; confirm dome covers all. |
| C26 | conditional | 3 | Stale shadow after theme/season/season change; pixel diff. |
| C27 | conditional | 2 | Edge clipping artifacts; M effort for tiny gain. |
| C28 | bad | 2 | Coplanar ties, order change near anti-flicker. |
| C29 | conditional | 3 | Fade-end swap must not pop; shadow screenshots. |
| C30 | bad | 2 | Visible shimmer risk, guessed gain. |
| C31 | good | 4 | initTexture safe; re-upload after context restore. |
| C32 | conditional | 3 | Lifetime/dispose leaks; context loss. |
| C33 | conditional | 3 | Idle build races a theme switch; memory on phones. |
| C34 | conditional | 2 | Presence check is weaker than a real context on Safari; late failure causes pop. |
| C35 | conditional | 2 | First switch must not gain a fetch/stall; offline race. |
| C36 | good | 4 | Screenshot DPR2/3 logo wall. |
| C37 | conditional | 3 | Check 1x/2x selection and preload match. |
| C38 | good | 4 | Do not cache failures; keep per-load freshness. |
| C39 | conditional | 2 | Needs owner OK; immutable vendor stale on bump. |
| C40 | bad | 2 | Stale SW caches are a classic regression; not worth it. |
| C41 | conditional | 3 | Prove dropped key only covered unused values (uniform-equal programs). |
| C42 | good | 3 | Shared Source: no per-clone repeat/dispose mutation. |
| C43 | good | 4 | Pixel hash identical. |
| C44 | conditional | 3 | Update flicker.mjs and hero-shots together; WCAG progress semantics unchanged. |
| C45 | good | 3 | wake() must render on re-entry so no stale palette. |
| C46 | bad | 2 | getBattery missing in Safari/Firefox; look drops unpredictably. |
| C47 | bad | 2 | False positives hide 3D; loses bench proxy. |
| C48 | conditional | 2 | Rotate smoothness; reduced motion untouched. |
| C49 | bad | 1 | High flicker/return-stall risk. |
| C50 | conditional | 2 | Numeral screenshots; FOUT on font swap. |
| C51 | conditional | 3 | Click guard race, keyboard path. |
| C52 | bad | 2 | Hand-trimmed three risks missing features at runtime. |
| C53 | bad | 1 | Violates no-JS-build rule without owner OK. |
| C54 | conditional | 2 | Only variant (a) one-off, not a build step. |
| C55 | good | 3 | Pure move; circular import check. |
| C56 | good | 3 | Pure move; circular import check. |
| C57 | good | 3 | Same output; rect batching keeps ordering. |
| C58 | good | 3 | Catch decode rejections; memory on phones. |
| C59 | good | 3 | Measure first. |
| C60 | bad | 2 | Stale texture cache across versions. |
| C61 | good | 2 | Trivial, below noise. |
| C62 | bad | 2 | FOUC on stored scheme. |
| C63 | conditional | 3 | No blank frame on theme switch (flicker.mjs). |
| C64 | good | 3 | Do not cache rejection. |
| C65 | good | 3 | Needs IO flag correct on first call. |
| C66 | conditional | 3 | Restore path tested via lose_context; no loops. |
| C67 | good | 4 | Read-only audit. |
| C68 | conditional | 2 | CLS and warmImages rect reads; only if trace shows Layout. |
| C69 | conditional | 2 | Dynamically built class names risk. |
| C70 | good | 2 | Hygiene. |
| C71 | bad | 1 | High flicker risk. |
| C72 | bad | 1 | Rebuild stalls. |
| C73 | good | 1 | No change. |
| C74 | good | 1 | No change. |
| C75 | bad | 1 | CPU decode loss. |
| C76 | bad | 1 | Agree: do not do (look change). |
