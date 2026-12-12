# Juror first-visit ballot (perceived first-visit speed)
Verdict g=good c=conditional b=bad; score 5 = do first.

| id | v | score | reason / condition |
|---|---|---|---|
| C1 | g | 4 | removes ~280 ms stall before 3D reveal |
| C2 | g | 4 | 3D alive earlier, canvas hidden anyway |
| C3 | c | 3 | only if 3d live not >10% worse and no flicker |
| C4 | c | 3 | only if first 3D frame is not delayed |
| C5 | c | 3 | only slow tier changes look; fast GPUs untouched |
| C6 | g | 5 | pixel-identical, kills biggest Tour long task |
| C7 | c | 3 | only if C6+C11 miss TBT target; L effort |
| C8 | g | 3 | free fill saving, pixel-diff gate |
| C9 | c | 5 | big LCP/3D win; only if phone FCP stays within +5% |
| C10 | c | 3 | only if hero-perf shows no empty boxes |
| C11 | g | 5 | removes every >50 ms recipe task, visitor can tap |
| C12 | g | 4 | cheaper first dark switch |
| C13 | g | 3 | cheap sky win, screenshot gate |
| C14 | c | 2 | only if screenshots identical (GPU blur differs) |
| C15 | g | 4 | splits the 822 ms task |
| C16 | g | 5 | measure first; LCP 16 s is the headline metric |
| C17 | c | 2 | only with C5; must not flag fast GPUs |
| C18 | g | 2 | rescue for very weak GPUs |
| C19 | c | 2 | visible change; only Save-Data, not deviceMemory alone |
| C20 | c | 2 | only if repeat-visit gain measured, stale-key safe |
| C21 | c | 2 | only if never starts lighter than needed |
| C22 | g | 3 | earlier still on tour, cheap |
| C23 | g | 3 | fewer waves, deterministic |
| C24 | g | 3 | removes pointless start work |
| C25 | g | 2 | saves compiles, small |
| C26 | g | 3 | deterministic cost cut |
| C27 | c | 2 | only if pixel diff clean |
| C28 | b | 1 | slight look change, medium risk |
| C29 | g | 2 | bit-identical at opacity 1 |
| C30 | b | 2 | slight look change on grazing shimmer |
| C31 | g | 3 | moves first-frame upload out of the stall |
| C32 | g | 3 | cheaper theme switch |
| C33 | c | 2 | only after C12/C32 and TBT not up |
| C34 | g | 3 | earlier 3D start, trivial |
| C35 | c | 2 | only if first building switch gains no fetch |
| C36 | g | 3 | -211 KB on first load, same look |
| C37 | g | 3 | smaller LCP image at DPR 1 |
| C38 | g | 3 | fewer round trips before panel |
| C39 | c | 2 | only with owner OK on Cloudflare |
| C40 | b | 2 | repeat visits only, not first visit |
| C41 | g | 2 | fewer links, low risk |
| C42 | g | 3 | cheaper first building C |
| C43 | c | 2 | only if C7/C11 not landing |
| C44 | g | 2 | cheaper scroll frames |
| C45 | g | 2 | small saving |
| C46 | b | 1 | slight look change, guess-only |
| C47 | c | 1 | little real reach; bench proxy lost |
| C48 | b | 1 | slight motion change |
| C49 | b | 1 | high flicker risk |
| C50 | c | 2 | only if numerals look identical |
| C51 | g | 3 | one less wave on every page |
| C52 | c | 1 | only if measured gain; risk of breakage |
| C53 | c | 2 | only with owner OK (no JS build step rule) |
| C54 | c | 2 | only with owner OK or one-off move |
| C55 | g | 2 | small, safe |
| C56 | g | 2 | -17 KB gz, safe |
| C57 | g | 2 | small warm-up gain |
| C58 | g | 1 | tiny |
| C59 | c | 1 | only if measured >50 ms |
| C60 | b | 1 | repeat visits only, complexity |
| C61 | b | 1 | below noise |
| C62 | c | 2 | only if no theme flash on first paint |
| C63 | g | 3 | -11 KB off first paint, flicker.mjs gate |
| C64 | g | 2 | one request fewer |
| C65 | g | 1 | negligible |
| C67 | g | 3 | measure before changing images |
| C66 | b | 1 | no speed gain |
| C68 | c | 1 | only if trace shows Layout >15 ms |
| C69 | g | 1 | tiny |
| C70 | b | 1 | hygiene only |
| C71 | b | 1 | high flicker risk |
| C72 | b | 1 | causes stalls |
| C73 | b | 1 | no change, nothing to do |
| C74 | b | 1 | no change, nothing to do |
| C75 | b | 1 | CPU decode hurts low-end |
| C76 | b | 1 | agree these are not to be done |
