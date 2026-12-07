# Buildings A, B, C realism check, round 5 (art director, 2026-12-07)

Looked at: `.work/shots/bldg-r5/` next to `.work/shots/bldg-r4/`, HQ (`hq-r6`) as the standard. Read
`bldg-realism-r4.md` and the Round 5 section of `bldg-build-r1.md`. Byte check r4 vs r5: 15 shots identical
(all A phase shots, `A-car-side`, `B-car-*`, `C-p1..p4`), as expected for untouched areas.

**Overall: 8.1 / 10. PASS (bar: each building 8). A 8.1, B 8.1, C 8.1.**

## Brand check (hard rule): PASS
C's new signs carry only generic cream letter blocks / squares on the orange bands (`C-fin-front`, `C-fin-aerial`):
no words, no real brand name, no logo, no trade dress of a real chain. Menu board, clearance bar and lane paint are
generic. B and A bands unchanged (blank / bar placeholders). Nothing to remove.

## Scores
| Area | A anchor | B inline | C pad | r4 (A/B/C) | Notes |
|---|---|---|---|---|---|
| Massing / proportions | 8 | 8.5 | 8 | 8 / 7.5 / 8 | B: every neighbour bay now has RTUs on curbs, yellow gas runs with branches, exhaust stubs, drains, hatches (`B-fin-aerial`, `B-p1-demo`); reads like the HQ roof. |
| Facade materials | 8 | 7.5 | 8 | 8 / 7.5 / 7.5 | C: reveal joints and darker base course on rear/west EIFS break the flat panel (`C-fin-dtlane`). |
| Glass / storefront | 8.5 | 8 | 8 | same | |
| Signs / details | 8 | 8 | 8.5 | 8 / 8 / 7.5 | C: letter blocks on both bands; menu cabinet, speaker post, yellow clearance bar, dashed lane edge and arrows (`C-fin-aerial`). |
| Rear / service side | 7.5 | n/a | 8 | 7.5 / n/a / 7 | C: back door with hood light, dumpster enclosure visible in `C-fin-dtlane`. A dock bins still empty (not in scope). |
| Construction phases | 8 | 8 | 8 | 8 / 7.5 / 8 | B demo now sits between dressed roofs, which sells the scene. |
| Ground / lot | 8.5 | 8.5 | 8 | same | Soil diagonal streaks in `C-p1-site` unchanged (shot identical). |
| Cars | 7.5 | 8 | 8 | same | See below. |
| Trees | 8 | 7.5 | 8 | same | |
| Sky / lighting | 8.5 | 8.5 | 8.5 | same | |
| Scale cues | 8.5 | 8 | 8 | same | |
| **Building score** | **8.1** | **8.1** | **8.1** | **8.1 / 7.9 / 7.9** | |

## Which round-4 fixes landed
1. **B neighbour roofs: yes.** Clear jump; B massing now at HQ level.
2. **C signs and drive-thru: yes.** Generic, readable, HQ-level detail at aerial and front distance. In `C-fin-dtlane`
   the menu board is mostly hidden by the island tree; fine for the tour, but a camera nudge would show it off.
3. **Car LOD by camera: NOT visible.** `A-car-side` is byte-identical to r4 and `A-car-front34` looks the same
   (plain white disc wheels, no rims, one dark glass band). The builder's claim that they "now match `B-car-side`" is
   not borne out by the shots: either the car-closeup cameras are not in `b.cams` for A, or the shots were not
   re-rendered. A still passes (8.1) so it does not block, but the note in `bldg-build-r1.md` should be corrected.
4. **C facade and service side: yes.** Floating slab and soil streaks not done (builder says slab not found).

## Verdict
PASS. All three buildings at or above 8. Optional polish, not required: (a) make the A car LOD fix actually show in
`A-car-front34` / `A-car-side` and correct the build log; (b) tile offset for the `C-p1-site` soil streaks;
(c) A dock enclosure bins. Do not touch the HQ.
