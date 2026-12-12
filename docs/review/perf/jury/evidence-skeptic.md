# Evidence-skeptic ballot (no Chrome, no code reads beyond the brief)
Lens: cost measured (profile/yardstick) + gain > noise + one before/after run proves it. Noise: tbt ~5%, live ~2-4%, glCalls 0.6%, p50 only.
| id | verdict | score | reason |
|---|---|---|---|
| C1 | conditional | 4 | getProgramInfoLog 274-282 ms measured; condition: verify sharpen's first render is the compile via profile before/after, canvas still 2496x1434 |
| C2 | conditional | 3 | Gain is modelled, not measured; condition: soft Home live drop >10% (13010) and no flicker at reveal |
| C3 | conditional | 4 | getProgramInfoLog is top self on both pages (274/136); condition: that self time falls and TBT drops >10% (683) |
| C4 | conditional | 3 | 136 ms measured, TBT ~-100 is ~3% of 3128, inside noise; keep only if longest task drops measurably |
| C5 | conditional | 3 | Soft Tour 579 ms measured but RTX/iGPU never timed; look_change visible; only if iGPU frame time is measured first |
| C6 | good | 5 | asphaltTex 649 ms self is Tour #1, pixel-hash proves identity, one profile run shows it |
| C7 | conditional | 3 | Recipes 1.8 s measured, but L effort and gain "guess"; do only if C6/C11/C12/C43 leave TBT above 1300 |
| C8 | conditional | 2 | Ground ~4 ms is a guess; only if soft Home scroll p50 137 drops >10% |
| C9 | conditional | 3 | Wait-for-load of ~7 s measured on 4G x4 (load 8472); condition: LCP/first long task drop, phone FCP within +5% |
| C10 | conditional | 2 | Evidence is a 4G x4 timing only; gain unproven; must show data-gl earlier with no empty boxes |
| C11 | good | 5 | One recipe = one task, longest 822 ms, 10 long tasks measured; chunking directly attacks the gate metric |
| C12 | good | 4 | makeSky 512 ms self measured; theme->dark 379 is yardstick; screenshots gate |
| C13 | conditional | 3 | Part of makeSky 512; only if sky pixel-hash/screenshots identical and C12 not already covering it |
| C14 | conditional | 2 | GPU blur may change pixels (downsample); only if pixel diff zero |
| C15 | good | 4 | Moves 512 ms sky out of the likely 822 ms task; cheap, measurable via longTasks max |
| C16 | good | 4 | LCP 16208 vs 424 ms on RTX is unexplained; step 1 is pure measurement, necessary before any claim |
| C17 | conditional | 2 | Evidence is SwiftShader only (not a real weak GPU); only if RTX unchanged and an iGPU run shows it |
| C18 | conditional | 2 | Soft-only evidence; do only if no false positive on RTX/iGPU |
| C19 | bad | 1 | Visible look change for guessed gain, unmeasured |
| C20 | bad | 2 | 60-80 ms guess, cache-invalidation risk, below noise |
| C21 | bad | 2 | Guess, slight look change, no measurement |
| C22 | conditional | 2 | Guessed; measure first LCP entry (C16) first |
| C23 | conditional | 3 | Deterministic wave removal, but ~80 ms vs live noise 2-4%; only if bench live drops >5% |
| C24 | conditional | 2 | 20-60 ms guess; keep only if longest task/TBT measurably drops |
| C25 | conditional | 2 | Gain tiny (glCalls -0.8%); only bundled and screenshot-clean |
| C26 | good | 3 | Deterministic glCalls metric (0.6% noise) shows a -15-25% win in one run; screenshots for shadows |
| C27 | bad | 1 | Gain guessed, M effort, no measure |
| C28 | bad | 1 | Visible risk, guessed gain |
| C29 | conditional | 2 | Guess; only if soft renderMsP50 beats 10% |
| C30 | bad | 1 | Slight look change, guessed |
| C31 | conditional | 3 | texSubImage2D 126 + bakePaint 50 measured; ~175 ms of 3128 TBT is near noise; keep if first-frame task shrinks |
| C32 | conditional | 2 | Guess 30-150 ms; only if theme->dark first falls toward 200 |
| C33 | conditional | 2 | Moves cost to idle; risk TBT rises; only if tbt not worse |
| C34 | conditional | 2 | 0.1-0.3 s guess; Tour comment says 0.3 s; check with warm-up long task |
| C35 | bad | 2 | 10-40 ms parse guess, risks first-switch fetch gap |
| C36 | good | 3 | Deterministic bytes (-211 KB), zero risk to measurement; screenshot gate |
| C37 | conditional | 2 | DPR1 only, decode time guessed |
| C38 | good | 2 | Request counts deterministic, tiny risk |
| C39 | bad | 1 | Needs owner OK/hosting; out of scope |
| C40 | bad | 1 | Gain guessed, new warm-cache bench needed, risk |
| C41 | conditional | 3 | Link count is deterministic via GL wrapper; keep if linkProgram count falls and look identical |
| C42 | good | 3 | Same recipe built twice, measurable via first building C 233; screenshots |
| C43 | conditional | 3 | grain 573 ms measured; moot if C7/C11 land; pixel-hash gate |
| C44 | conditional | 3 | Gain guessed (0.3-1 ms); only if Recalculate Style count drops and scroll max <70 |
| C45 | conditional | 2 | Narrow case, guess |
| C46 | bad | 1 | No evidence, look change |
| C47 | bad | 1 | Hides soft proxy, tiny reach |
| C48 | bad | 2 | Slight look change, unmeasured |
| C49 | bad | 1 | High flicker risk, VRAM guessed |
| C50 | bad | 1 | Medium risk, guess, look near the numerals |
| C51 | conditional | 2 | ~40 ms guess; click guard risk |
| C52 | bad | 1 | Guess, vendoring risk |
| C53 | bad | 1 | Brief forbids a JS build step |
| C54 | bad | 1 | Needs build step or churn, 50 ms guess |
| C55 | bad | 1 | No measured effect |
| C56 | bad | 1 | No measured effect |
| C57 | conditional | 2 | 15-30 ms of measured ~48 ms self; below noise |
| C58 | bad | 1 | Guess |
| C59 | conditional | 2 | Measure task size first; drop if <50 ms |
| C60 | bad | 1 | Guess, large, depends on C7 |
| C61 | bad | 1 | Below noise |
| C62 | bad | 1 | 5-15 ms guess |
| C63 | bad | 1 | Guess, flicker risk on theme switch |
| C64 | conditional | 1 | Trivial and deterministic but off-target |
| C65 | bad | 1 | Guess |
| C66 | bad | 1 | No speed gain |
| C67 | conditional | 2 | Measurement first; ok if read-only audit |
| C68 | bad | 1 | No trace ties layout to the max-gap numbers |
| C69 | bad | 1 | <10 ms |
| C70 | bad | 1 | Microseconds |
| C71 | bad | 1 | High flicker risk |
| C72 | bad | 1 | Causes the target stalls |
| C73 | bad | 1 | No change |
| C74 | bad | 1 | No change |
| C75 | bad | 1 | CPU loss |
| C76 | bad | 1 | Listed as do-not |
