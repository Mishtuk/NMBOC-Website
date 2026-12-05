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
