# Buildings A, B, C realism check, round 4 (art director, 2026-12-07)

Looked at: `.work/shots/bldg-r4/` (round-3 cameras plus `A|B|C-car-side`, `A|B|C-car-front34`) next to
`.work/shots/bldg-r3/`, with the passed HQ (`.work/shots/hq-r6/`, incl. `car-closeup-side` / `-34`) as the standard. Read
`bldg-realism-r3.md` and the Round 4 section of `bldg-build-r1.md` (car root cause).

**Overall: 8.0 / 10. FAIL (pass bar: each building 8): A 8.1 passes, B 7.9 and C 7.9 are just under.** The round was a
real one: the sedan nose finally changed (root cause found, profile rebuilt, aerial model given real stations), piles lost
their rings, the near crown core is gone, B's ghost discs are gone, the excavator and crew read right up close. What keeps
B and C under 8 is not the r3 list any more; it is the items that were never on it (B's bare neighbour roofs, C's thin
signs and service side) plus one car LOD gap the new close-ups exposed.

## Scores
| Area | A anchor | B inline | C pad | r3 (A/B/C) | Notes |
|---|---|---|---|---|---|
| Massing / proportions | 8 | 7.5 | 8 | same | B: both neighbour roofs bare white TPO, one RTU on the whole 3-bay strip (`B-fin-aerial`, `B-p1-demo`). |
| Facade materials | 8 | 7.5 | 7.5 | same | Unchanged. |
| Glass / storefront | 8.5 | 8 | 8 | same | Unchanged. |
| Signs / details | 8 | 8 | 7.5 | same | C: sign bands are blank orange bars (`C-fin-aerial`); menu board in `C-fin-dtlane` is a plain black slab on a post. |
| Rear / service side | 7.5 | n/a | 7 | same | A dock enclosure still empty grey bins (`A-fin-rear`, right). |
| Construction phases | 8 | 7.5 | 8 | 7.5 / 7 / 7.5 | Piles, excavator, ghost discs fixed. |
| Ground / lot | 8.5 | 8.5 | 8 | 8 / 8 / 7.5 | Piles: smooth lumpy cones, soil matches ground, no bands (`C-p1-site`, `A-p1-site`, `A-crew-closeup`): landed. Ground soil still shows long dark diagonal streaks (tile repeat) in `C-p1-site`. |
| Cars | 7.5 | 8 | 8 | 7 / 6.5 / 7 | See below. |
| Trees | 8 | 7.5 | 8 | 8 / 7.5 / 7.5 | `C-fin-dtlane`: no opaque egg, crown reads as leaves: landed. |
| Sky / lighting | 8.5 | 8.5 | 8.5 | same | HQ rig; HQ re-render pixel-identical per builder. |
| Scale cues | 8.5 | 8 | 8 | 8 / 8 / 8 | `A-crew-closeup`: neck visible, vest tapered; still slightly boxy but reads as a vest, not a backpack. |
| **Building score** | **8.1** | **7.9** | **7.9** | **7.7 / 7.3 / 7.6** | |

Cars detail: `B-car-side` and `C-car-side` are now true notchback sedans: vertical bumper face, hood near 0.8 to 0.9 m,
raked windscreen, trunk deck. `B-car-front34` / `C-car-front34` show a blunt nose with lamp band and grille bar; at HQ
level. The test cars: red and blue in `B-fin-front` now sedans (blue still a touch long and low); grey in `B-fin-lot`
blunt (far model, acceptable); two grey sedans mid-left in `A-fin-front` now have hood, cowl and trunk breaks; `C-fin-aerial`
rows read as cars, a bit boxy/faceted. Weak spot: **`A-car-front34` and `A-car-side` show the far model at about 6 m**
(plain white disc wheels, no rims, side glass as one dark band, slab front). The builder's "still open 1": hero zones are
fixed ground points, so any car close to a non-hero camera or an orbit is a far model.

Excavator (`A-crew-closeup`): glazed cab with posts and door line, knuckle and stick pivots closed, tracks on the ground.
A dark slab floats beside the bucket (about 1170,470); check it is meant to be there (a mat or a bucket tooth bar) and
put it on the ground.

## Which round-3 fixes landed
1. **Sedan/coupe nose: yes** on hero, near and aerial models (side and 3/4 close-ups prove it). LOD gap remains (A close-ups).
2. **Dirt piles: yes.** No rings anywhere.
3. **Near crown core: yes.**
4. **B p1 ghost discs: yes** (`B-p1-demo` clean).
5. **Crew and excavator: yes**, minor floating slab.

## Diff check (`git diff --stat -- demo/public/js/tour`)
7 files, +58 / -29: `anchor.js`, `inline.js`, `pad.js` (pile material swap), `common.js` (aerial car thinning for budget),
`retail.js` (`r_pile`/`r_pileG`, `KEEP_UV`, core colour), `site.js` (pile, excavator, worker torso/vest/neck), `kit.js`
(SEDAN3 profile, aerial stations, underbody, tyre offset, tree core). **All rendering; nothing unrelated.** Only nit: the
crown-core line in `kit.js` (~line 511) now has two trailing comments, the old one stale ("a dark core ... see-through cage").

## Fix list for round 5 (ranked; procedural only; target B and C, do not touch A or the HQ)
1. **B neighbour roofs (B massing).** Every bay gets its own rooftop gear like the HQ and A: 1 to 2 RTUs per bay on curbs,
   a gas line run, exhaust stubs, 2 roof drains/scuppers per bay, a roof hatch on one. Test: `B-fin-aerial`, `B-p1-demo`.
2. **C signs and drive-thru (C signs, rear).** Sign bands: letter blocks (text bars) on the orange panels like the A/B
   signs, not blank bars. Menu board: framed cabinet with a lit panel split into 3 to 4 menu tiles, a small canopy, and an
   order-point speaker post 3 to 4 m ahead of it; clearance bar at the lane entry. Test: `C-fin-dtlane`, `C-fin-aerial`,
   `C-fin-front`.
3. **Car LOD by distance to the actual camera path, not fixed ground points.** Any car within 15 m of any tour camera
   position (all phase cameras plus their orbit range) gets the near model at least: rims, separate side windows. Test:
   re-take `A-car-front34` and `A-car-side`; they must match `B-car-side`.
4. **C facade and service side.** EIFS gets control-joint reveals and a darker base course (0.6 m) so it is not one flat
   panel; rear gets a door with a hood light, a grease bin, a dumpster enclosure with gates. Also on the way: drop the
   floating slab next to the excavator bucket, and break the long diagonal soil streaks in `C-p1-site` (rotate or offset
   the tile per site).

## Budget note
A p6 93.7k, B 46.9k, C 37.4k; all four fixes are small. Do not touch the HQ.
