# Jury ballot: simplicity (lazy senior dev)
Rule: deletion/reorder/clip beats new files, workers, build steps, new state. Pick C11 over C7. C12 before C13/C14/C33.

| id | verdict | score | reason |
|---|---|---|---|
| C1 | good | 4 | Mostly removes/reorders existing calls |
| C2 | good | 5 | 3 lines, pixel-neutral |
| C3 | conditional | 3 | Only if three's compileAsync is used as-is; no custom queue |
| C4 | conditional | 3 | Only after C3 proves out, reuse same helper |
| C5 | conditional | 2 | Only if look gate passes and timing code is under ~20 lines; else drop |
| C6 | good | 5 | Clip rects, identical pixels, S |
| C7 | bad | 2 | New worker file + fallback path doubles code; C11 does it simpler |
| C8 | good | 4 | One renderOrder line |
| C9 | conditional | 4 | Only if the race stays a few lines and LCP/phone FCP not worse |
| C10 | conditional | 3 | Only the early import; skip queue-holding logic |
| C11 | conditional | 3 | Only for the 2-3 worst recipes, not a generic slicer framework |
| C12 | good | 4 | Removes work, smaller canvas |
| C13 | conditional | 3 | Only if C12 does not already remove the blur copy |
| C14 | conditional | 3 | Only if screenshots identical; one-line change |
| C15 | good | 5 | Reorder existing calls into own tasks |
| C16 | good | 4 | Measure first, cheap |
| C17 | conditional | 3 | Only as a constant tweak, no new counting logic |
| C18 | conditional | 3 | Only if it is a few lines in watch() |
| C19 | bad | 2 | Visible change |
| C20 | bad | 2 | New persisted state and expiry logic |
| C21 | bad | 2 | Cross-page coupling for a guess |
| C22 | good | 4 | One link tag |
| C23 | conditional | 3 | Only with the subset test, else skip |
| C24 | good | 4 | Deletes work from the Tour path |
| C25 | good | 4 | Deletes a background |
| C26 | good | 4 | Moves one flag assignment |
| C27 | bad | 2 | M effort, sub-ms gain |
| C28 | bad | 1 | Coplanar risk, guess gain |
| C29 | conditional | 3 | Only if bit-identical and the gain is measured |
| C30 | conditional | 2 | Only if no shimmer; one constant |
| C31 | conditional | 3 | Only if measured in warm(); small loop |
| C32 | conditional | 3 | Only if first theme switch still above target after C12 |
| C33 | bad | 2 | Idle prebuild adds scheduling; skip after C12 |
| C34 | good | 4 | Deletes a probe |
| C35 | bad | 2 | Lazy loading adds async paths, 42 KB gz |
| C36 | good | 4 | One-off re-export, no code |
| C37 | conditional | 2 | Only if DPR1 LCP matters after C16 |
| C38 | good | 3 | Shared fetch, removes duplicates |
| C39 | conditional | 2 | Only with owner OK; zero code |
| C40 | bad | 1 | Service worker = cache bugs, new file |
| C41 | good | 4 | Drop a key from cache key |
| C42 | good | 4 | Reuse existing canvas, deletes duplicate |
| C43 | conditional | 2 | Only if C6/C11 leave grain hot; clever loops hurt readability |
| C44 | conditional | 3 | Only if trace shows style recalc; touches QA scripts |
| C45 | good | 4 | One guard |
| C46 | bad | 1 | Battery API, visible, guess |
| C47 | bad | 2 | Loses the soft proxy, tiny reach |
| C48 | bad | 2 | Frame-skip logic, look change |
| C49 | bad | 1 | High flicker risk |
| C50 | bad | 2 | New subsetted font file |
| C51 | conditional | 2 | Only if click guard is trivial; risk of broken clicks |
| C52 | bad | 1 | Needs bundler step |
| C53 | bad | 1 | Build step |
| C54 | bad | 1 | Build step or churn |
| C55 | conditional | 2 | Only bundled with C51 |
| C56 | conditional | 2 | Only if pure move, no logic |
| C57 | bad | 2 | No TBT change |
| C58 | conditional | 2 | Only if a trace shows the spike |
| C59 | conditional | 2 | Only if measured >50 ms |
| C60 | bad | 1 | Cache layer on a worker we reject |
| C61 | bad | 1 | Below noise |
| C62 | bad | 2 | Adds JS to remove 3.5 KB |
| C63 | conditional | 2 | Only if no theme-switch blank frame |
| C64 | good | 3 | Share one promise |
| C67 | good | 3 | Read-only audit, no site code |
| C65 | bad | 2 | Micro gain |
| C66 | bad | 1 | Not speed |
| C68 | bad | 1 | CLS risk, no evidence |
| C69 | conditional | 2 | Only if static scan verified against generated pages |
| C70 | bad | 1 | Hygiene only |
| C71 | bad | 1 | High flicker risk |
| C72 | bad | 1 | Adds stalls |
| C73 | bad | 1 | No change needed |
| C74 | bad | 1 | No change needed |
| C75 | bad | 1 | Not recommended |
| C76 | bad | 1 | Do-not list; agree |
