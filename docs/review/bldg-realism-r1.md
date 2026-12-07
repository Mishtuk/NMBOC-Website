# Buildings A, B, C realism check, round 1 (art director, 2026-12-07)

Looked at: every shot in `.work/shots/bldg-r1/` (finished, three angles each; phases 1-5 for A, 1-4 for B and C; `base/`)
next to `.work/shots/hq-r6/` (`3-aerial`, `7-street-front`) and the Home hero (`.work/shots/hero/390-light-100`).
Read `hq-realism-r6.md` (standard) and `bldg-build-r1.md`. Triangle split from `BREAK=1 node .work/bldg-count.mjs A`.

**Overall: 6.3 / 10. FAIL (pass bar: each building 8).** A big step up from the drawn look (`base/A-fin-front`): the overcast
rig, faded paint, AO at wall feet, bronze storefront and the lot dressing put the **finished A front view** close to the HQ
(about 7.5 on its own). What holds all three back is everything *off* that one view: the construction phases read as
cutaway diagrams (flat plank joists, pipes on top of the joists, toy excavator, empty sites with no crew), A's dock side is
primitive boxes, the summer tree crowns are faceted green blobs, and one of the five car shapes is an 80s wedge coupe.

Rule 1 of the standard is not met (no reference photos). Before round 2, pick one public photo per type and per shot
(big-box tilt-up front, strip-centre inline, drive-thru pad, plus one bar-joist/deck and one tilt-up erection photo) and score against them.

## Scores
| Area | A anchor | B inline | C pad | Notes |
|---|---|---|---|---|
| Massing / proportions | 8 | 7.5 | 7.5 | A matches a real big box. B neighbour bays are all the same depth and height; C tower is right. |
| Facade materials | 7.5 | 7 | 7 | Brick and EIFS read. Greige panels render near-white with blotchy noise; reveals faint at range. |
| Glass / storefront | 7.5 | 6 | 7 | A entry good (frames proud, gradient). B neighbours and A side bays are unbroken black slabs with no mullions or doors. |
| Signs / details | 7 | 6 | 7 | Blank sign bands are flat grey or teal stickers with no raceway, depth or shadow line. |
| Rear / service side | 4.5 | n/a | 6 | A dock: box truck is a white block with a blue cab, compactor boxes float on dark shadow slabs, one door. |
| Construction phases | 6 | 5 | 5.5 | See below. Biggest single gap. |
| Ground / lot | 7.5 | 7.5 | 7 | Lot paint and islands good. Lawn and farmland are lime, more saturated than HQ's olive. C tree well is a raised black slab in asphalt. |
| Cars | 7 | 6 | 7 | Same kit as HQ, but the wedge coupe (B front, red and blue) and the flat full-white rear faces read toy-like. |
| Trees | 5.5 | 6 | 5 | Six faceted blobs per crown (worst in `C-fin-dtlane`, foreground). Far tree line is green cones. |
| Sky / lighting | 8.5 | 8.5 | 8.5 | HQ rig, right. |
| Scale cues | 7 | 7 | 7 | People and bollards right size; nobody on the construction sites. |
| **Building score** | **6.5** | **6.0** | **6.0** | Finished A front alone would be about 7.5. |

### Construction phases (realism and sequencing)
- **Joists**: B and C phases show joists as solid flat grey planks, which read as timber boards. A's p2 trusses (open web) read right; B and C don't use them.
- **Sprinkler mains** (A p3, B p3/p4) sit on top of the joists in saturated pure red. Real mains hang below the joists on rod hangers, in a duller red.
- **B party walls** are face brick on the inside. In real strip centres they are grey CMU. B's phases are also all top-down cutaways: no street view of the boarded storefront, dumpster or demo debris.
- **C sequencing**: RTUs and the hood fan sit on bare joists in p3 with no deck or curbs. In p4 the lot is already paved and striped while the building is still open. Paving comes last (show crushed-stone base course until p5/p6).
- **C p2 entry tower**: a red steel "table" (4 posts and a lid). It needs columns, girts and bracing.
- **Equipment**: the excavator is two boxes and a bent bar (C p1 makes it read about 4 m long). The crane in A p2 is a boom with no carrier. There are no workers, pickups, pallets, lifts (A has one), portable toilets or material stacks. Sites look abandoned.
- **A p1 site fence** renders as solid grey wall panels (the chain-link alpha does not read), so it looks like jersey barriers.
- What works: soil with ruts, footings with rebar dowels, survey stakes, silt fence line, storm pipe, A p2's red-oxide steel and galvanized deck, A p3's RTUs and gas line.

## Fix list for round 2 (ranked; procedural only)
1. **Joists and pipes (B, C, and A p3).** Replace the plank joists with the open-web bar joist A p2 already uses: two angle chords about 0.1 m with a zigzag web, 0.6 m deep at 1.5 m centres, primer grey `#8d8f8c`. Hang sprinkler mains about 0.3 m *below* the bottom chord on thin rods, colour about `#9e3328` as rendered (not pure red), and drop branch lines to a lower level. Merge them by material as now.
2. **Sequencing (C, B).** C p3: add the galvanized ribbed deck (reuse A's) under the RTUs with 0.4 m curbs, or move the RTUs to p4. C p2 tower: 4 HSS columns, girts at 1/3 and 2/3 height, one X-brace. C p4: lot = crushed-stone base (`soilTex` stone variant), no paint, no kerb islands; asphalt and striping from p5. B: party walls' inner faces grey CMU (`#9a9893` with 0.2 x 0.4 m coursing).
3. **Crew and site life (all phases 1-5).** Per phase, 3-6 workers (the existing person with a hi-vis band `#e8ff3a`/`#ff7a1a` on the torso and a white or yellow hard hat), 1-2 pickups (crossover body + open bed), a portable toilet, material pallets matched to the phase (rebar bundles in p1, joist bundles in p2, duct and pipe racks in p3, drywall stacks in p4, glass crates in p5). B p1: plywood boarded storefront and a 30-yard roll-off dumpster at the curb. A p1: fence as posts every 3 m plus a dark-green privacy screen (opaque is fine, it is the real look).
4. **Equipment silhouettes.** Excavator at real 20 t size (about 9.5 m long in transport pose, 2.9 m track width): tracks with rounded ends, turntable, cab with glass and a frame, rear counterweight, two-part boom and stick, bucket. A p2 crane: add the carrier body (cab and 4 outriggers on pads), boom root on a turret. Reuse the car loft for cab roundness.
5. **Tree crowns.** Use the HQ card method for summer leaves: about 80 alpha leaf cards in an ovoid envelope with a darker underside, crown colour sampled as rendered (target mid-olive green, about `#5f7340`, not the current bright green). Tree wells flush with the asphalt inside a kerb ring (no raised black slab). Far tree line: replace the cones with a few wide, low card clusters in dark grey-green.
6. **A dock side.** Box truck: cab with a sloped hood and windscreen, wheels in arches, mirrors, a box with a roll-up rear. Ground the compactor and dumpsters on the slab (no floating shadow slab; use the blob decal). Add 2-3 more dock doors with seals and bumpers, bollards, and a grime streak under each scupper and down the wall at the dock.
7. **Glazing and sign bands.** Every storefront bay gets mullions on about a 1.5 m grid and a door pair, using the HQ glass gradient (B neighbours, A side tenants and the far-left tenant). Blank sign bands: set back 5 cm in a 10 cm frame with a dark raceway line underneath, so they cast a contact line, not sticker-flat.
8. **Cars and colour as rendered.** Drop the wedge coupe from the five shapes (or give it the HQ sedan roof arch); apply the HQ "car fronts" polish (0.12 m slit lamps, small grille, red slit tail-lights; the rear needs a raked tailgate glass, not a full white face). Re-sample wall greige (about `#c4bcae` as rendered, now near-white) and lawn and farmland (pull toward HQ olive, about `#8a9358`).

## Triangle budget (A, 145.5k at p6)
By material at p6: car bodies 43.6k, dark (mostly tyres) 30.2k, rims 16.0k, primer 12.3k, leaf 8.6k, trim 6.8k, tinted glass 6.3k.
Cars are about 110k of the 145k. Cuts with no visible loss:
- **Hide interior structure at p6/p7.** The primer joists (12.3k) and most steel are inside a closed roof and cannot be seen from any finished view. End their range at p5 (keep for an interior stop only). About -14k.
- **Rims as discs** on every car except the 6-8 hero cars in the `A-fin-front` foreground (5-spoke reads only there). About -13k.
- **Tyres on far cars**: 8 segments, no tread or sidewall step. About -12k.
- **Hero radius 28 m to about 18 m**, and cars only seen from the aerial (rear and far-left rows) get a 150-200 triangle body (box loft, 4 sections). About -15k.
- **Leaf**: if fix 5 moves to cards, cap them at about 60 per tree for the lot trees. Triangle-neutral; watch the overdraw on phones.
- Target: about 90k for A at p6, under the HQ's 201k with room for the round-2 crew and equipment (budget 8-10k for those).
B (61.6k) and C (55k) are fine; apply the same rim and tyre rule.

## Home hero vs tour look
No clash. The hero is clearly a line drawing (white, outlined, pale-blue cars), and it shares massing, sign-band position,
canopy tie-rods and lot layout with the tour A, so it reads as "the drawing of this building", which is the story the site tells.
Two small mismatches, optional: the hero has blue bollards while the tour has yellow, and its sign band is a brighter blue than the rendered tour band.
Leave the hero alone for round 2.
