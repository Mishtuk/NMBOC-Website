# Perf round brief (boss, 2026-12-12)
Task: make the concept site (demo/public) faster to 3D, faster to respond and lighter on low-end laptops and phones, same look.

Done when (same scripts, settings and PC as the 2026-12-12 baseline; median of 3 runs; numbers in docs/review/perf/):
- Laptop Tour (1366x768, 4x CPU, 4G): LCP <= 8000 ms (was 16208), TBT <= 1300 (was 2590), no long task > 300 ms (was 822).
- Laptop Home: TBT <= 400 (was 683), 3D warm-up long task <= 200 ms (was 360/624); CLS stays <= 0.02.
- Smoothness meter (smooth-loop.mjs all): tour load job E/F/G max gap <= 400 ms (was 858-892); tour theme->dark first <= 200 (379);
  home load+warm-up <= 200 (371); first building C / phone B <= 150 (233/242); home scroll and resize max <= 70 (104/100).
- Phone (390x844 DPR2, 4x CPU, 4G): Home TBT <= 350 (522), Tour TBT <= 450 (738); no page FCP/LCP worse than baseline +5%.
- Hero: render ms p50 and draw calls at phases 3/6/7 no worse (1.4/1.8/2.6 ms; 43/74/93); slow tier (localStorage gpu-slow) also measured.
- Same look: before/after screenshots of hero phases 3/6/7 and tour stills, light + dark, 390 and 1280, side by side, no visible change.
- No flicker in a scroll + resize + theme pass; reduced motion on and off checked; build, check-site and existing tests exit 0.

Out of scope: redesigns, new features, any look change (fewer colours, plainer materials, lower-res stills that show), new runtime
dependencies, a bundler or JS build step, hosting moves that cost money, new inline scripts or CSP loosening, anything the
CONTEXT.md "Hard rules" forbid, and re-proposing work already done (todo-6-speed.md; modulepreload chain was tried and reverted;
HANDOFF "ROUND 11", "ROUND 11b", "3D render cost DONE").

Priorities (higher wins any conflict):
1. Low-end laptop 3D smoothness and time-to-3D (integrated AMD GPU, 1664x1021 DPR 1.5): long tasks, warm-up, first-use stalls.
2. First load on phone and laptop (FCP, LCP, TBT): the Tour LCP still and the tour job-load long tasks first.
3. Interaction response (theme switch, filters, building switch, resize).
4. Bytes (JS, CSS, media), only where it moves 1-3 or costs nothing.

Rules for every analyst, juror and builder:
1. Measure first, cite the number: every proposal names the baseline metric it moves and the script that shows it; no guesses.
2. One change per measurement; keep it only if the median of 3 runs improves and nothing else gets worse.
3. Same look is a gate, not a preference: screenshot before/after; any visible change is reverted.
4. Never touch the anti-flicker work (depth pre-pass, fixed draw order, no DPR flip mid-scroll in hero.js / tour/stage.js).
5. Split work, do not drop it: chunk long tasks across frames/idle time rather than skipping steps the look needs.
6. Only agents told to measure launch Chrome, one at a time, closed after; use the running server at 127.0.0.1:4321, never start another.
7. Read only what the task needs (grep the function, read that block); stay in the files your brief names.
8. Reduced motion, epilepsy-safe motion, WCAG 2.2 AA and the CSP stay intact; edit public/js and public/css or demo/src, then rebuild.
9. Write results as numbers + file paths in docs/review/perf/; no prose reports, no rewrites, no cleanups outside the brief.
