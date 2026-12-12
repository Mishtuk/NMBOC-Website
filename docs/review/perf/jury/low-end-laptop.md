# Juror low-end-laptop ballot (score 5 = do first)
Lens: AMD iGPU, 4 cores, DPR 1.5, battery. Main-thread long tasks and iGPU fill matter most; bytes matter least.

| id | verdict | score | reason |
|---|---|---|---|
| C1 | good | 5 | Removes ~10 full-res sharpen frames and one-task compile on the iGPU. |
| C2 | good | 5 | 15 warm-up frames at 1.8 MP are pure fill waste on an iGPU. |
| C3 | conditional | 4 | Only if 3D live is not >10% later and no flicker. |
| C4 | conditional | 3 | Only if the old building stays visible until the new one compiles. |
| C5 | conditional | 4 | Only on a measured-slow GPU; the fast and laptop-OK path must keep look. |
| C6 | good | 5 | Biggest Tour CPU hit (649 ms) with identical pixels. |
| C7 | conditional | 4 | Only with pixel-hash parity and a main-thread fallback; effort L. |
| C8 | good | 4 | Early-z saves iGPU fill, no look change; gate on pixel diff. |
| C9 | conditional | 3 | Only if first paint and phone FCP stay within +5%. |
| C10 | conditional | 3 | Only if scroll shows no empty photo boxes. |
| C11 | good | 5 | Chunking kills the 822 ms task, same look. |
| C12 | conditional | 4 | Only if light/dark screenshots match. |
| C13 | good | 3 | Cheap sky saving, seam check needed. |
| C14 | conditional | 2 | Only if GPU blur output is identical; otherwise skip. |
| C15 | good | 4 | Splits the longest task; cheap. |
| C16 | good | 4 | Measure step first; LCP 16 s is the headline number. |
| C17 | conditional | 3 | Only if the RTX and laptop are never flagged slow wrongly. |
| C18 | good | 3 | Helps very weak GPUs only; harmless to laptop. |
| C19 | conditional | 2 | Only Save-Data, not deviceMemory; owner wants 3D. |
| C20 | conditional | 2 | Only with expiry and re-time; stale tier risks a worse look. |
| C21 | conditional | 2 | Only if never lowers look on a laptop that passed the hero. |
| C22 | good | 3 | Free earlier still. |
| C23 | good | 3 | Fewer waves, deterministic. |
| C24 | good | 3 | Skips wasted PMREM on laptop start. |
| C25 | good | 3 | Drops a full-screen pass and compiles; verify stills. |
| C26 | good | 4 | Fewer shadow redraws, direct iGPU saving. |
| C27 | good | 3 | Less blended fill per frame; pixel diff. |
| C28 | conditional | 2 | Only if C8 leaves fill-bound and coplanar ties are clean. |
| C29 | good | 3 | Early-z in shadow pass, bit-identical when solid. |
| C30 | conditional | 2 | Only if no shimmer at grazing angles; visible risk. |
| C31 | good | 4 | Moves uploads out of the first-render task. |
| C32 | good | 3 | Avoids relinking blur program on first theme switch. |
| C33 | conditional | 3 | Only if idle work does not raise TBT or hit battery. |
| C34 | good | 3 | Drops a ~0.3 s probe; failure path already handled. |
| C35 | conditional | 2 | Only if the first building switch gains no fetch stall. |
| C36 | good | 3 | Halves logo bytes, same look at DPR 2. |
| C37 | conditional | 2 | Only if 1280 screenshots match at DPR 1. |
| C38 | good | 3 | Fewer round trips, low risk. |
| C39 | conditional | 2 | Only with owner OK on Cloudflare. |
| C40 | conditional | 2 | Only if a stale-asset update path is proven; bench cache-off hides gain. |
| C41 | good | 3 | Fewer program links on iGPU. |
| C42 | good | 4 | Saves a 4 MB texture build on first switch to C/D. |
| C43 | conditional | 2 | Only if pixel-identical; moot if C7/C11 land. |
| C44 | good | 3 | Fewer restyles per frame helps a 4-core CPU. |
| C45 | good | 3 | Skips a full render for a hidden canvas. |
| C46 | conditional | 2 | Only if the look stays equal on battery; visible change is out. |
| C47 | bad | 1 | Little real reach; loses the bench proxy. |
| C48 | conditional | 3 | Only slow tier and auto-rotate smoothness stays comfortable. |
| C49 | bad | 1 | High flicker risk on return. |
| C50 | bad | 1 | Medium risk for 22 KB; not a laptop issue. |
| C51 | conditional | 2 | Only if click guard keeps all links working. |
| C52 | bad | 1 | Offline bundling effort and risk for guessed gain. |
| C53 | bad | 1 | Brief forbids a JS build step. |
| C54 | bad | 1 | Build-step variant out; gain tiny. |
| C55 | good | 2 | Trivial, safe, small. |
| C56 | good | 2 | Safe byte saving. |
| C57 | good | 2 | Small warm-up CPU saving. |
| C58 | good | 2 | Removes a small decode spike. |
| C59 | conditional | 2 | Only if the task exceeds 50 ms when measured. |
| C60 | conditional | 2 | Only after C7 and with a cache-version key. |
| C61 | good | 1 | Below noise; bundle with C8 only. |
| C62 | good | 2 | Tiny safe win. |
| C63 | conditional | 2 | Only if theme switch shows no blank frame. |
| C64 | good | 2 | One fewer request. |
| C65 | good | 1 | Marginal. |
| C66 | bad | 1 | No speed gain, out of round scope. |
| C67 | good | 2 | Audit only, cheap. |
| C68 | conditional | 1 | Only if a trace shows Layout >15 ms. |
| C69 | bad | 1 | Negligible gain, regression risk. |
| C70 | bad | 1 | Hygiene only. |
| C71 | bad | 1 | High flicker risk, tiny gain. |
| C72 | bad | 1 | Recreates the long tasks the round removes. |
| C73 | good | 1 | No change needed; agree. |
| C74 | good | 1 | No change needed; agree. |
| C75 | bad | 1 | AVIF decode costs CPU on my laptop. |
| C76 | bad | 1 | Agree do not do these; plainer look is forbidden. |
