# Ivyland HQ: reference for the 3D model

Model: `demo/public/js/tour/buildings/hq.js` (hand-built boxes and extrusions). Rules: D20, D24. The references are
never copied into the site (Google Geo terms): no Google mesh, tile or image is in `public/` or the repo.

## Sources
- Round 4 (2026-12-05, owner): six screenshots in `downloads/refs/hq/` (gitignored). 100621 = aerial, north up;
  100711 = street view from the south road; 100915 = from the south-west (west exit drive); 100736 = from the south-east;
  100758 = the blue gable building's east side from the east road; 100821 = the rear from the north road.
- Round 3 (2026-12-04): headless Earth/Maps captures in `downloads/media/hq-ref/` (Street View rendered black headless).

## Measured (round 4, aerial at 0.152 m/px, scaled so the main bar is the round-3 73 m)

Model frame: +x east, +z south (street side), origin on the main bar's centre line (x) with its rear wall at z -22.5.

| Item | Value | Notes |
|---|---|---|
| Main bar | 73 x 30 m (x -36.5..36.5, z -22.5..7.5) | round 3 had 28 m deep; the aerial gives 30.4 |
| Front block | 36 x 16.3 m (x -17..19, to z 23.8), centred with ~19 m wings either side | round 3: 35 x 18 m; total depth 46 m agrees |
| Courtyards | two lawns between the block and the wing fronts, each with an L path to an arched entry | paths line up with the arches |
| Height | one storey, 6.8 m, flat dark membrane roof, ~25 light rooftop units | unit positions taken from the aerial |
| Front walls | tan split-face block, parapet with light coping, white downspouts, tall narrow windows in pairs | 100711 / 100915 / 100736 |
| Arched entries | 5: west wing, east wing, block front (right of centre), block west and east sides | 4.3 m surround, 3.5 m recess, glass double door |
| Rear and sides of the bar | blue ribbed metal; rear: 7 dock doors with dark seals + 2 drive-in doors, 4 downspouts, NMBOC sign | 100821 |
| Blue gable building | 21 x 46.7 m (x 38.8..59.8, z -23.7..23.0), 2.3 m east of the bar | eave 5.3 m, ridge 8.5 m (about 4:12), ridge north-south |
| Its details | blue vertical-rib metal, ~0.9 m grey fieldstone wainscot, white corner trim, gutters, downspouts, light grey metal roof; 9 small horizontal windows high on each long side; south gable: four 6-light windows and a gabled entry portico with glass doors; north gable: two overhead doors | 100736 / 100758 / 100821 |
| Visitor lot | one-way aisle westbound (in from the east street, out by the west drive), 60-degree stalls both sides: north row z 26..32, aisle 32..37.5, south row 37.5..43.5, x -41..48 | arrows on the aisle and entry drive; stop bar at the west exit |
| ADA | two groups of two stalls with a hatched aisle in the north row, one group in the south row, at the centre entry | aerial |
| Front lawn | 13.5 m to the south street, a walk from the lot to the street, young staked trees in two loose rows | 100736 |
| Streets | south street (z 57..66) and east street (x 70.4..80.3) with an 11 m curved corner | aerial |
| Trees | three big deciduous trees at the courtyards' outer corners (bare in the photos, stylized crowns in the model); young staked trees on the south and east lawns; evergreen belt to the west | 100711 / 100758 |
| Work yard | paved, x -47..60, z -55.5 to the rear wall, chain-link fence line, a drive from the east street | aerial / 100821 |
| Fleet | nose-in row along the north fence: 3 box trucks (wordmark on the box sides), 7 vans, then staff cars; more trucks backed up to the rear | aerial / 100758 truck |
| Corner monument sign | on the lawn between the entry drive and the curved corner (x 63.5, z 40.5), facing the south street: cream face, dark blue frame and two posts, NMBOC logo and "1044 Pulinski Rd"; a short line of posts by the east street | owner photo 112834 |
| Flagpole | 9 m, on the lawn by the west (left) arched entry, plain US-style flag | owner, 2026-12-05 |
| Christmas (season, D26) | flagpole tree of 18 light strings and a star; Empire-style blow-mold Santa in a red sleigh with gold trim and two pairs of tan reindeer (Rudolph leading), bulbs along the sleigh and backs; wreath on the portico | not in the photos: owner request, shapes from vintage blow-mold listings |
| Lawns | green (palette `lawn`), paving on top | owner, 2026-12-05 |
| Storage | containers and material stacks on the yard's west edge; sheds outside the fence's north-west corner | aerial |

## Simplified on purpose
Stylized massing: no block texture or rib texture beyond thin ribs on the blue building, no curb ramps, no utility poles,
no hydrants, no exact door or window counts on the unseen west side of the blue building. Car colours and parking
density are invented. The model stays yawed 20 degrees in the tour (presentation only).

---

# Realism reference sheet (round 6, 2026-12-06)

Added below the round 4 and 5 measurements, which stay valid. Sources: the six owner screenshots in `downloads/refs/hq/`
(re-viewed: 100711 front, 100821 rear, 100758 east gable side) and the 16 Earth/Street View shots in
`downloads/refs/hq/maps/`. Google Maps 2D satellite was tried again: it is the older Airbus imagery, shows no blue gable
building, and the search pin lands on a neighbouring roof, so it is not usable (one line, as the rules ask). No new
screenshots were saved to `downloads/reference/hq/` (folder created, empty): the existing sets already cover every side.
Nothing here is for use as a texture; Google imagery is reference only.

## Footprint, height, roof (summary, see tables above)
- Main bar 73 x 30 m, front block 36 x 16 m, blue gable building 20 x 46 m. One storey, wall height about 6.8 m on the
  tan block (checked: a door 2.1 m is about 31% of the wall height in 100711, so 6.5 to 7 m holds; stalls 2.7 m wide and
  sedans 4.8 m long agree with the 0.152 m/px aerial scale).
- Roof: flat charcoal membrane #3b4048, east section faded #59606a, 0.6 to 0.8 m parapet, light grey coping, 15 rooftop
  units, round fans, one red-orange hatch. Gable building: light grey ribbed metal roof #c9ccd0, ridge cap, gutters.

## Facades (what the photos show)
| Facade | Material and colour | Openings and details |
|---|---|---|
| Front bar and block (south) | split-face tan CMU, about #a89a82 to #b3a58c, lighter and warmer in sun, darker in shade; mortar joints barely visible, speckled texture | tall narrow windows in pairs, about 0.7 x 1.6 m, dark bronze frames, set high; five arched recessed entries with dark wood-look or glass doors; white vertical downspouts about every 12 m; small dark wall lights under the parapet; light coping, a slightly darker band just below it |
| Bar sides and rear (north, east, west) | blue vertical-rib metal panels, about #1f4f9e, ribs about 0.3 m apart, white trim at corners and base | rear: 7 dock doors (white sectional, about 2.4 x 2.7 m, dark seals) at truck-bed height, 2 drive-in doors, 4 white downspouts, NMBOC sign above the middle doors, small wall packs |
| Blue gable building | same blue #1f4f9e, ribs vertical full height, 0.9 m grey fieldstone wainscot #7d8084 with a light cap | east side: 9 small horizontal windows high up (about 1.4 x 0.5 m, white vinyl frames, 6 lites each), 3 white downspouts, white gutters; south gable has tall narrow windows and a small grey-roofed portico; north gable has two white overhead doors |
Colour reads: sky overcast, so shaded blue looks darker and slightly desaturated (#1a4488); sunlit tan looks pinkish.

## Site
- Visitor lot: black asphalt with some lighter patched areas, 60-degree stalls, white paint (faded), blue ADA symbols,
  arrows on the aisle. Concrete curb all round the lawns, the street edge curb is light tan concrete with yellow no-parking
  paint in places. Road asphalt is grey, cracked, with dark sealed patches.
- Lawns: dormant, olive-green to straw (#7d8a4a to #a08a52), not bright green; worn patch near the corner.
- Trees: tall bare birches and maples at the courtyard corners (white-grey bark, fine twigs), young staked trees with black
  mulch rings and a white tie, dark green pines to the west. Fire hydrant (red body, white cap) on the east lawn.
- Yard: chain-link fence about 2.4 m, galvanised grey, posts every 3 m; vehicles nose-in against it; telephone pole with
  wires on the west side of the rear view; a yellow-painted guy or bollard line near the north-west entry.
- Context: flat farmland and low industrial buildings, wide sky; neighbouring warehouses to the east and north.

## What makes it look real (10 to 15 details to get right)
1. Parapet with a light grey coping cap and a thin shadow line under it; coping slightly lighter than the wall.
2. Split-face block: break the wall into 0.2 x 0.4 m courses via a texture or normal map, with speckle; no flat colour.
3. Weathering streaks under the coping and below every window and downspout (darker vertical gradients, 5 to 10 percent).
4. Vertical ribs on the blue metal at about 0.3 m, with a visible panel seam every 3.6 m and a lighter corner trim.
5. White downspouts with straps and an elbow at the bottom, a boot at ground; scupper and conductor head at the rear.
6. Windows: dark frame, slight inset (0.1 m), reflective sky-tinted glass with a gradient, a thin sill; pairs, not singles.
7. Arched entries: deep 0.35 m reveal, arch surround a shade lighter than the wall, glass double door with a dark frame.
8. Dock doors: seals, a bumper pad strip at the base, concrete apron with a slight drop, painted yellow bollards at the doors.
9. Wall packs and a small light fixture over each door (warm, off in daytime).
10. Roof: RTUs with louvres and fan, curbs, seam lines, ponding stain, flashing at the parapet; membrane slightly glossy.
11. Asphalt: two tones (new patches), crack lines, faded paint, tyre-wear darkening in the aisle centre.
12. Curbs with rounded top edges and expansion joints every 3 m; concrete walks with saw-cut joints every 1.5 m.
13. Fence: thin posts and top rail, diamond mesh as a semi-transparent alpha pattern, not a solid wall.
14. Trees: irregular branching (not spheres), correct winter state, mulch rings, tie stakes.
15. Cars: varied colours and sizes (sedans 4.7 m, SUVs 4.9 m), dark windows, not identical boxes.

## Gap list vs current hq.js (525 lines, checked by grep)
Present: seam lines, ponding stains, RTUs, coping box, scuppers and downspouts, ribs on the blue building, dock doors,
arches, light poles, signage, fleet, hydrant not seen.
Missing or weak:
- No block texture on the tan walls (flat colour); no weathering streaks or ambient-occlusion darkening at wall bases.
- No wainscot cap, no panel seams on the bar's blue metal (ribs only on the gable building).
- No bollards at dock doors, no concrete dock apron, no wall packs over dock doors.
- Windows are boxes: no visible inset, mullions or glass reflection gradient (check material in the wall code).
- No fire hydrant, no telephone pole and wires, no yellow curb paint, no curb expansion joints, no walk saw cuts.
- Lawns are probably too green for the photos (winter olive and straw); no worn patch.
- Chain-link fence as geometry or a solid? Verify it uses alpha mesh, not blocks.
- Trees are stylized crowns (documented); real ones are bare and branching in winter reference.
- No gutters or downspout straps on the bar fronts beyond the plain downspouts; no roof ladder or access hatch rails beyond the coloured hatch.

## Screenshots (reference only, never texture sources)
Gitignored under `downloads/`: `downloads/refs/hq/100621.png`, `100711.png`, `100736.png`, `100758.png`, `100821.png`,
`100915.png`, `112834-corner-sign.png`; `downloads/refs/hq/maps/01..16` (listed above);
`downloads/media/hq-ref/*.jpg` (round 3). `downloads/reference/hq/` was created and holds nothing (this round's Maps view
was the stale 2D imagery and also displayed personal saved places, so it was not kept).
