# Round 4 jury ruling, batch 4 (2026-12-05)

Five lenses, scored 1-5 (5 = best; for R a 5 = lowest risk; for C a 5 = cheapest). One lens each:
G = owner goals, V = visitor value, R = hard-rule risk, C = token/time cost, Q = craft payoff.

Already-done checks (Grep in demo/): news.html has filter markup (55 matches for filter/chip terms), so D4 may
already exist; verify before building. Home (index.html) has 13 news references and home-core.js has none, so the
reels look hand-listed; D5 is open. Batch 3 queue (B1-B8) is still open; D1 overlaps B3, and D5 overlaps B2 (Home reels).

## Score table

| ID | G | V | R | C | Q | Total | Juror reasons (one line each) |
|---|---|---|---|---|---|---|---|
| D1 | 4 | 4 | 5 | 3 | 3 | 19 | G: faster job pages. V: LCP on one page. R: none. C: S-M, media pipeline. Q: same as B3 fix. |
| D2 | 3 | 3 | 5 | 4 | 3 | 18 | G: polish. V: posters show the logo. R: none. C: S, data attribute per entry. Q: small but visible. |
| D3 | 3 | 3 | 3 | 2 | 3 | 14 | G: sharper shares. V: sharper og images. R: AI upscale step, artefact checks. C: tool download plus 22 checks. Q: same as B5. |
| D4 | 3 | 4 | 5 | 4 | 4 | 20 | G: easier to scan news. V: 55 posts easier to find. R: none. C: S, reuse filter code. Q: consistent with projects. |
| D5 | 4 | 4 | 5 | 3 | 4 | 20 | G: stays fresh with no edits. V: newest news on Home. R: none. C: S, build script. Q: clean. |
| D6 | 3 | 4 | 5 | 4 | 3 | 19 | G: clear owner picture. V: none for visitors. R: new doc, owner asked for it. C: S. Q: summary only. |

## Vetoes

- D1: vetoed as a duplicate of B3 (job-page LCP). Measure first under B3; a 720w variant only if B3 still fails.
- D3: vetoed as a duplicate of B5 (rejected in batch 3): AI upscale, tool download, artefact checks for little gain.
- None of the others are done. D4 is conditional: drop it if news.html already has working filters.

## Ruling

Approved (4 items, in order; build one at a time):
1. **D2 News video-poster focal point** (18). Brief: add object-position per media entry for posters that crop the
   logo or tagline; check the 55 posts visually at 390 and 1280. Builder: Haiku / low (data edit).
2. **D5 Home reels auto-pick** (20). Brief: build step picks the 8 newest news posts for the Home reels; remove the
   hand list; keep the reel links working; runs after B2 (B2 links reels to /news/<slug>.html). Builder: Sonnet / medium.
3. **D4 News filter chips** (20). Brief: first confirm whether news.html already has filters; if not, add
   Projects / Events / Team / Hiring chips reusing projects.js filter code, keyboard and focus safe, 48px targets.
   Runs after B2, before B8. Builder: Sonnet / medium.
4. **D6 Round 4 summary** (19). Brief: one-page docs/review/r4/summary.md: what changed, open questions, plain
   English. Runs after B8 passes. Builder: Sonnet / medium.

Rejected:
- **D1** (19): duplicate of B3; revisit only if B3 measures LCP above 2.5 s after its fix.
- **D3** (14): duplicate of rejected B5; upscale cost not worth 22 og images.

Cost note: 2 Sonnet/medium builds, 1 Haiku/low, and 1 Sonnet/medium summary. No Opus.

## Continue the loop? NO

Why: batch 3 (7 builds) plus this batch's 4 items already cover every open candidate with real value. Remaining
ideas are polish with low returns. Stop after B1-B8 and D2/D4/D5/D6 are built and B8 passes. Restart the loop only
on a new owner brief.
