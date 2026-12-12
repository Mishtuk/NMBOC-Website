# Juror visual-fidelity ballot (art director lens)
Gate: no visible change, no pop/swap, no blur/jag. "good" = do, "bad" = do not, "cond" = only if condition holds.

| id | verdict | score | reason / condition |
|---|---|---|---|
| C1 | cond | 4 | Only if RTX canvas stays 2496x1434 and no resize/pop after reveal. |
| C2 | good | 4 | Canvas is opacity 0 during warm-up; zero look change. |
| C3 | cond | 3 | No blank/half-lit first frame; reveal only after compile. |
| C4 | cond | 3 | Old building stays until new one is compiled; no empty stage. |
| C5 | cond | 2 | Only on measured-slow GPUs; never the laptop if it holds 60 fps at today's ratio; stills screenshots. |
| C6 | good | 5 | Pixel-identical by design; pixel-hash gate. |
| C7 | cond | 3 | Pixel hash worker == main, no late texture pop-in. |
| C8 | cond | 4 | Pixel diff zero at phases 3/6/7 and all stills; no transparent/alpha ground seam. |
| C9 | cond | 3 | No still-to-3D swap visible earlier than now (no flash); gate with screenshots. |
| C10 | cond | 3 | Photos at low priority must not show empty boxes on scroll. |
| C11 | good | 4 | Same output, split work; hash gate. |
| C12 | cond | 4 | Light/dark sky screenshots at 390 and 1280 identical, no banding. |
| C13 | cond | 3 | No seam fringe at the wrap; check sky horizon seam. |
| C14 | cond | 2 | GPU blur can differ at large sigma; reject on any visible sky difference. |
| C15 | good | 4 | Moves work only. |
| C16 | good | 3 | Metric fix; the still must not flash or re-paint. |
| C17 | cond | 3 | Slow tier only; RTX/laptop unchanged. |
| C18 | cond | 3 | Fallback to designed stills only on truly hopeless GPUs; never the owner's laptop. |
| C19 | cond | 2 | Plainer stills for real low-memory phones only; owner wants 3D wow, so only if phone TBT demands it. |
| C20 | cond | 3 | Stored tier never lowers quality for a better GPU; expiry. |
| C21 | cond | 2 | Must not drop Tour quality on a transient hero measurement. |
| C22 | good | 4 | Sharper first impression sooner, no change. |
| C23 | good | 4 | Load order only. |
| C24 | good | 4 | Env replaced before first frame; verify hero reflections identical. |
| C25 | cond | 3 | Dome fully covers pixels; check reflections/env do not use background. |
| C26 | cond | 4 | Shadow screenshots during glow/tint frames identical. |
| C27 | cond | 3 | Same texel density, no cut-off blur edge. |
| C28 | bad | 2 | Coplanar ties can shimmer or flip; draw-order risk, near the flicker work. |
| C29 | cond | 3 | Bit-identical at opacity 1; no shadow pop at fade end. |
| C30 | bad | 2 | Grazing-angle shimmer/softness on roofs and lots; look risk. |
| C31 | good | 4 | Pure pre-upload; no change. |
| C32 | good | 3 | No look effect. |
| C33 | good | 3 | Only if first-frame work is not hurt; same sky. |
| C34 | good | 3 | No look effect. |
| C35 | cond | 2 | First building switch must not gain a fetch visible as a blank. |
| C36 | cond | 3 | 400 px is 3x the 133 px slot; check DPR2 edges and alpha fringes. |
| C37 | cond | 3 | DPR1 only; DPR2 keeps full still; screenshots 1280. |
| C38 | good | 3 | Data only. |
| C39 | good | 3 | Bytes only. |
| C40 | cond | 2 | Stale-media risk; never serve a stale still after a swap. |
| C41 | good | 3 | Identical shaders shared; verify walls. |
| C42 | cond | 3 | Same recipe: lawn screenshots C/D identical, no visible tiling change. |
| C43 | good | 3 | Same output, pixel hash. |
| C44 | cond | 3 | flicker.mjs clean; fill bar looks identical. |
| C45 | good | 3 | Hidden/off-screen only; wake renders before reveal. |
| C46 | bad | 2 | Quality varies with power state; visible. |
| C47 | cond | 2 | Designed stills on software GL is fine; low reach. |
| C48 | bad | 2 | 30 fps rotate reads as stutter on a showpiece. |
| C49 | bad | 1 | High flicker risk on return. |
| C50 | cond | 2 | Numerals must look identical; screenshots. |
| C51 | cond | 3 | First click must not lag. |
| C52 | cond | 2 | All 7 buildings identical; modest gain. |
| C53 | good | 3 | No look effect. |
| C54 | good | 2 | No look effect. |
| C55 | good | 2 | No look effect. |
| C56 | good | 2 | No look effect. |
| C57 | good | 2 | No look effect. |
| C58 | good | 3 | Smoother crossfade. |
| C59 | good | 2 | No look effect. |
| C60 | cond | 2 | Cached bitmaps must be lossless (PNG). |
| C61 | good | 2 | No look effect. |
| C62 | cond | 2 | No flash of default scheme for returning users. |
| C63 | cond | 2 | No blank logo on theme switch. |
| C64 | good | 2 | Data only. |
| C65 | good | 1 | No look effect. |
| C66 | good | 2 | Resilience; 3D returns. |
| C67 | good | 3 | Audit, finds soft/oversized photos safely. |
| C68 | cond | 2 | Only if a trace shows Layout; no CLS or pop on scroll. |
| C69 | cond | 2 | Rechecked against generated pages. |
| C70 | good | 1 | Hygiene. |
| C71 | bad | 1 | High flicker risk on theme change. |
| C72 | bad | 1 | Rebuild stalls and pops. |
| C73 | good | 1 | No change. |
| C74 | good | 1 | No change. |
| C75 | bad | 1 | Agree: do not; equal quality unproven. |
| C76 | bad | 1 | Agree: do not; plainer look and edge crawl. |
