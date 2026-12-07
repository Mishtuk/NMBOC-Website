# Buildings A, B, C realism check, round 2 (art director, 2026-12-07)

Looked at: all 22 shots in `.work/shots/bldg-r2/` next to the same cameras in `.work/shots/bldg-r1/`, with the passed HQ
(`.work/shots/hq-r6/` 7-street-front, 2-dock-side, 3-aerial) as the standard. Read `bldg-realism-r1.md` and the Round 2 section of `bldg-build-r1.md`.

**Overall: 7.2 / 10. FAIL (pass bar: each building 8).** A real round. Every one of the eight fixes landed in some form, and
the finished A front, the A dock and C p2-p4 now read as photos of real places. Four things keep all three under 8:
the cars in the foreground of the hero shots (still the far LOD, and the sloped wedge nose is still there), the far tree line
(it reads as dark clouds floating over the field in every high shot), the workers (rigid capsules with flat-disc hats), and B's phases,
which are still roofless top-down cutaways of a building that would keep its roof.

## Scores
| Area | A anchor | B inline | C pad | r1 (A/B/C) | Notes |
|---|---|---|---|---|---|
| Massing / proportions | 8 | 7.5 | 8 | 8 / 7.5 / 7.5 | C tower framed right. B neighbours still all one height and depth, and their roofs are bare (no RTUs, no drains). |
| Facade materials | 8 | 7.5 | 7.5 | 7.5 / 7 / 7 | Greige now reads (`#c3bcad`). CMU party walls right. |
| Glass / storefront | 8.5 | 8 | 7 | 7.5 / 6 / 7 | Mullions and door pairs landed on B and the A side tenants. C's front glass has no visible door. |
| Signs / details | 8 | 8 | 7.5 | 7 / 6 / 7 | Framed bands with raceway line: landed. Cart-corral signs (A front) are blank white boards and read as placeholders. |
| Rear / service side | 7.5 | n/a | 7 | 4.5 / n/a / 6 | A dock: box truck, 4 doors, seals, pad and bollards landed. Grey open box enclosure (right) reads as empty concrete bins; grime streaks too faint to see. |
| Construction phases | 7 | 6.5 | 7.5 | 6 / 5 / 5.5 | See below. |
| Ground / lot | 7.5 | 7.5 | 7.5 | 7.5 / 7.5 / 7 | Farmland is olive now. Lot islands and B/C lawns are still lime. Dirt piles carry a radial streak texture (look like straw cones). |
| Cars | 6.5 | 6 | 6.5 | 7 / 6 / 7 | Scored lower than r1 on A because the bar is now the car, not the building: the `A-fin-front` foreground is blocky far-LOD with flat white rear faces. B front red/blue and the grey car in `B-fin-lot`, plus the C aerial rows, still carry the low pointed wedge nose. |
| Trees | 7 | 7 | 7 | 5.5 / 6 / 5 | Lot crowns are a big win at mid range (`A-fin-front`). Close up (`C-fin-dtlane`) the cards are too big, pale-fringed and show dark core facets. Far tree line reads as floating clouds with pale rims. |
| Sky / lighting | 8.5 | 8.5 | 8.5 | same | HQ rig. |
| Scale cues | 7.5 | 7 | 7.5 | 7 / 7 / 7 | Crew present now. Figures are rigid, identical, arms straight down. |
| **Building score** | **7.4** | **7.0** | **7.3** | **6.5 / 6.0 / 6.0** | |

## Which round-1 fixes landed
1. **Joists and pipes: mostly.** Open-web joists on B and C read as bar joists; mains hang on rods. Chords read as fat round tubes, not angles, and from the A p3 camera the red mains still read as a red grid in the joist plane.
2. **Sequencing: yes.** C p3 deck under RTUs with curbs, C p2 tower columns/girts/brace, C p4 crushed stone base, B CMU inner faces. All correct.
3. **Crew and site life: yes, figure quality no.** Workers, pickups, toilet, pallets, fence screen, roll-off and plywood are all there. The figures themselves are the weakest model in every phase shot.
4. **Equipment: yes for the excavator, partly for the crane.** Excavator reads at the right size (A p1, C p1). The crane carrier is hidden behind the wall in A p2; only the boom tip and hook show.
5. **Tree crowns: yes at mid range; far line no.** See Trees.
6. **A dock side: yes.** Biggest single gain (4.5 to 7.5).
7. **Glazing and sign bands: yes.** Except C front door.
8. **Cars and colour: partly.** Wall greige and farmland landed; the wedge nose and the hero-shot LOD did not.

## Fix list for round 3 (ranked; procedural only)
1. **Cars in the hero shots.** (a) Camera-relative LOD: any car within 25 m of the active tour camera gets the hero model (about 3k); the `A-fin-front` foreground (about 8 cars) must be hero. (b) Nose: on every sedan/coupe profile raise the hood leading edge to about 0.72 m, give the front a 0.35 m near-vertical bumper face with a 0.08 m radius, so no profile ends in a low point; the red and blue cars in `B-fin-front` and the grey one in `B-fin-lot` are the test. (c) Rear: raked rear glass (about 35 degrees from horizontal on sedans, 60 on crossovers), a dark lower bumper band 0.15 m, so no car shows a flat full-white rear face.
2. **Far tree line.** The `hedgeTex` clusters float. Sink each cluster 15 percent of its height below the terrain, add a 1 m dark ground band under each (blob decal), and kill the pale rim: bleed the leaf colour into the transparent texels of `hedgeTex`/`leafTex` (fill RGB of alpha=0 pixels with the nearest leaf colour) and raise `alphaTest` to about 0.5. Let fog take them: colour close to the horizon haze. Same RGB bleed fixes the white fringe on the lot crowns; for crowns within 20 m of a camera halve card size and double the count, and drop the dark core to 70 percent of the envelope so it never shows through.
3. **Workers.** Replace the capsule with a jointed figure: separate legs (one forward 0.15 m), arms bent 15 to 30 degrees at the elbow, hard hat as a half-sphere with a 0.03 m brim, vest as a separate slightly larger torso shell. Three poses (standing, carrying a board or pipe, kneeling/bending) chosen by seed, random yaw. Put 1 to 2 on the A p3 roof deck and 1 on the A scissor lift.
4. **B phases: keep the roof, add a street view.** A tenant build-out keeps its roof. Show the cutaway as a sectioned roof (membrane, 0.1 m insulation, fluted deck, clean cut edge) over the open bay instead of a missing roof, and remove the pale ghost haze over the joists in p1/p2. Chords: two 0.08 m L-angles (box, not cylinder). Add one street-level camera for B p1 showing the plywood, the roll-off and a pickup at the curb.
5. **A p2 to p4 legibility.** p2: move the crane so the carrier and outriggers are in frame (in the front lot, left of the tower). p3: mains to `#6e2a22`, 0.5 m below the bottom chord, half the branch lines. p4: the front opening gets temporary enclosure (plywood lower half, clear poly sheet upper half with a few batten lines) instead of an empty hole.
6. **Ground and small props.** Lot islands and lawns to HQ olive (about `#7f8a52` as rendered). Dirt piles: planar or triplanar UVs from `soilTex` (no radial stretch) plus noise-displaced lumpy profile. C: add a door pair in the front glass. Cart-corral signs: dark panel with two light text-bar stripes, not blank white.

## Budget note
A is 90k at p6 (HQ 201k), so fix 1(a) (about +16k for 8 hero cars only near the camera) and fix 3 fit. Keep leaf card count for the denser near crowns under +3k per building.
