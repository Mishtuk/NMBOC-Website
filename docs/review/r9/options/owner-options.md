# Owner options: 3D ground and dark paper (r9 O1, O2)

Colour designer, 2026-12-11. Prepared side by side, nothing rolled out: no file under `demo/` was changed. The page version with
the pictures is `owner-options.html` in this folder (open it in a browser; no internet needed).

How the pictures were made: one headless Chrome on the running local site, 1280 x 800 (and one 390 x 844 phone per question),
same camera and same phase for every option of a question. O1 serves the site's own `theme.js` to that test browser with only the
ground hex swapped (Chrome DevTools request interception), which is exactly the edit a pick means. O2 sets the dark colour tokens
on the page while it is open. Scripts: `.work/r9/options/shoot.mjs` (pictures), `colours.mjs` (colour maths, contrast),
`sample.mjs` (colours measured on the pictures).

Ruling inputs: r9 ruling section 5 (O1, O2), r8 ruling C23, C24 and section 6 question 1, r9 models review M1, r9 log M-A (M1
wiring: the realistic ground follows `p.ground` through a tint that is 1 at today's colour) and C2 G14 (the fog reads the sky and
ground colours).

## O1. Daytime 3D ground (light theme)

What you compare: Home hero at phase 7 (finished store), and the Virtual tour's first view (Anchor store, phase 6), both 1280 x 800,
light. One extra Home picture at 390 for the recommended pick.

| Option | Ground on Harbor Navy (flat colour) | Slot hex in `theme.js` | Why |
|---|---|---|---|
| Lime lawn (today) | `#A9C59E` oklch(79.2% 0.062 137) | `#a3c784` | Bright spring green; on Home it is the loudest colour in the frame, louder than the store |
| **Kept lawn (recommended)** | `#A3B29F` oklch(74.6% 0.032 139) | `#9aab87` | Still a mown lawn on a clear day, half the colour strength, a step darker: the white store and navy trim are what the eye lands on |
| Pale sage | `#A4B6AD` oklch(76.0% 0.024 164) | `#9bb19e` | Coolest and calmest, the ruling's "pale neutral" idea; grass shows mostly on the planting beds. On Home it starts to read as pale mint rather than grass |
| Dry summer grass | `#B7B292` oklch(75.9% 0.044 100) | `#b7ac6e` | Late-summer straw, like the olive-khaki of the real HQ lawn in the reference photos. On Home it reads sandy, and it clashes with two palettes (below) |

Measured on the pictures (mean of 9 x 9 px patches; `sample.mjs`):

| Option | Home far ground | Tour far field | Tour near lawn |
|---|---|---|---|
| Lime lawn (today) | `#CAE7BB` oklch(89.5% 0.066 135) | `#778F67` oklch(62.0% 0.064 133) | `#7E9E64` oklch(66.0% 0.089 132) |
| Kept lawn | `#C4D3BD` oklch(84.9% 0.034 136) | `#748767` oklch(59.9% 0.052 133) | `#7A9062` oklch(62.4% 0.071 129) |
| Pale sage | `#C4D8CD` oklch(86.4% 0.026 162) | `#748969` oklch(60.4% 0.053 135) | `#7A9469` oklch(63.5% 0.069 133) |
| Dry summer grass | `#DAD5AF` oklch(86.7% 0.051 101) | `#7B8864` oklch(60.6% 0.054 124) | `#86915E` oklch(63.5% 0.073 118) |

Reading the numbers: on Home the change is large (Kept lawn halves the green). In the tour the grass picture carries its own
green, and the pick moves it by about a fifth; a stronger calm-down in the tour would mean repainting the grass picture
(`real.js` `grassTex`), which is a modeler job, not a colour pick. In every option the store (white walls, navy trim at
oklch C 0.106) stays the brightest and most colourful thing in frame; with today's lime that fails on Slate & Steel and Spruce,
whose 3D accent is weaker than the lime (see below).
At 390 the ground shows only as a thin band behind the store, so phones barely change.

Option (c) from the ruling, "more paved context" (streets and lots so less ground shows), is new geometry, not a colour. Described
only, not rendered.

### Palette check (ground after the pick, flat colour; 3D accent beside it)

The pick is one hex for every palette; each palette's own `--tour-ground` still sets 30% of the result.

| Palette | 3D accent | Lime (today) | Kept lawn | Pale sage | Dry summer grass |
|---|---|---|---|---|---|
| Harbor Navy | `#2F5A94` C .106 | `#A9C59E` | `#A3B29F` | `#A4B6AD` | `#B7B292` |
| Slate & Steel | `#58788C` C .048 | `#A8C397` C .067: louder than the accent | `#A2AF99` C .034 | `#A3B3A7` C .025 | `#B6B08B` C .051 |
| Spruce | `#4D7C6B` C .058 | `#A8C395` C .070: louder than the accent | `#A2AF96` C .038 | `#A3B3A5` C .027, near the accent's hue but far weaker | `#B6B088` C .055 |
| Cyanotype | `#4272A7` C .099 | `#A7C39B` | `#A1B09D` | `#A2B4AB` | `#B5B08F` |
| Work Olive | `#6F7F42` C .087 h121 | `#A9C290` | `#A3AF92` same hue family, accent still twice as strong: fine | `#A4B3A1` | `#B7AF83` C .060 h99: muddy, the olive trim sinks into the straw |
| Limestone & Terracotta | `#A65B45` C .104 | `#ABC291` | `#A6AE93` | `#A6B2A2` | `#B9AF85` warm on warm, acceptable |
| Graphite & Signal | `#CD6738` C .143 | `#A9C295` | `#A3AE96` | `#A4B3A5` | `#B7AF88` |
| Charcoal & Hi-Vis | `#A38717` C .123 h93 | `#A9C295` | `#A3AE96` | `#A4B3A5` | `#B7AF87` h98: **clash**, the yellow trim and the straw ground are the same hue |

Kept lawn and Pale sage work in all eight checked palettes. Dry summer grass clashes with Charcoal & Hi-Vis and goes muddy with
Work Olive.

### Night ground (dark theme; the ruling's second O1 pair)

What you compare: Home hero at phase 7, 1280 x 800, dark.

| Option | Ground on Harbor Navy | Slot hex in `theme.js` | Why |
|---|---|---|---|
| Dark green (today) | `#24352E` oklch(31.2% 0.026 167) | `#243a26` | A green haze fills the top of the night view |
| **Night paving (recommended)** | `#1C222B` oklch(25.0% 0.019 258) | `#161a20` | Ground drops back to the page's own navy-black (near `--bg2`), so the lit store is the only thing that reads; fits the "nothing glows" rule |

Palette check, night paving: Slate `#1C2125`, Work Olive `#1D211F`, Limestone & Terracotta `#201E20` (a faintly cool ground under
a warm palette; acceptable at this darkness), Harbor Navy `#1C222B`. No clash.

### Exact edit for an O1 pick

One file, one line: `demo/public/js/tour/theme.js`, line 92 (the `p.ground` line in `readPalette`):

```js
p.ground = mix(base.ground, new THREE.Color(dark ? '#243a26' : '#a3c784'), dark ? 0.6 : 0.7);
```

- Kept lawn: replace `'#a3c784'` with `'#9aab87'`. Pale sage: `'#9bb19e'`. Dry summer grass: `'#b7ac6e'`.
- Night paving: replace `'#243a26'` with `'#161a20'`.
- Do **not** touch `GROUND_REF` (line 33): it records today's colour so the tint stays honest; the file says so.
- Why not the `--tour-ground` token: the line above mixes 70% of a fixed lime into the token, so no token value can reach a
  calm green (the maths goes out of range), and the token also feeds roofs, asphalt, concrete and the ghost volumes. The slot hex
  changes the ground and nothing else. `palettes.css` and its generator need no edit for O1.
- After the edit, the coder re-shoots the pre-made 3D pictures that show ground, or they keep today's lime:
  `node demo/tools/shoot-models.mjs` (model stills and, with `tour`, the tour's loading still) and
  `node demo/tools/shoot-stills.mjs posters` (Home HQ posters), then the usual tests and check-site.

## O2. Dark paper (dark theme)

What you compare: Home first screen and About (scrolled to the end of its navy head band, so the band, the paper and body text
are all in view), 1280 x 800, dark; one About at 390 for the recommended pick. Only Harbor Navy's dark colours change. Text, muted
text, links, buttons, focus ring, error red and the navy band (`--band #22304A`) keep today's values.

| Option | `--bg` page | `--surface` raised | `--bg2` tint | `--line` border | `--tour-sky` hero paper | Why |
|---|---|---|---|---|---|---|
| Graphite night (today) | `#0F1217` oklch(18.1% 0.011 261) | `#181C23` | `#161B23` | `#2E3542` | `#0C0F14` | Neutral near-black, only a trace of blue |
| **Ink navy (recommended)** | `#0C111A` oklch(17.7% 0.020 262) | `#151C27` oklch(22.5% 0.024 259) | `#131A25` oklch(21.6% 0.024 259) | `#2B3546` | `#0A0E15` | Still reads as black, with a navy cast that ties the page to the navy bands and the logo; no purple |
| Harbor deep | `#0A1220` oklch(18.2% 0.031 261) | `#131D2E` oklch(23.0% 0.036 261) | `#111B2B` oklch(22.1% 0.035 260) | `#29384F` | `#080E1A` | Clearly navy. Strongest brand link, but on a big screen it starts to read as a blue page, not a black one |

Hue stays at 259-262 in OKLCH (blue); purple begins near 290. Neither candidate is pure black. `--tour-sky` (the paper behind the
Home hero drawing) moves with the page, by the generator's own rule (page colour 20% toward black), so no seam shows between the
hero and the page; it also nudges the 3D night sky by a hair (the scene mixes 75% of a fixed night blue into it).

### Contrast (WCAG 2.2; text needs 4.5, borders and focus 3)

| Pair | Today bg / surface / bg2 | Ink navy bg / surface / bg2 | Harbor deep bg / surface / bg2 |
|---|---|---|---|
| Body text `#E9EDF2` | 16.0 / 14.5 / 14.7 | 16.1 / 14.6 / 14.9 | 15.9 / 14.4 / 14.7 |
| Muted text `#A6AFBC` | 8.5 / 7.7 / 7.8 | 8.5 / 7.7 / 7.9 | 8.5 / 7.6 / 7.8 |
| Accent links `#A9C2E4` | 10.3 / 9.4 / 9.5 | 10.4 / 9.4 / 9.6 | 10.3 / 9.3 / 9.5 |
| Field border `#7A8496` (UI, 3) | 5.0 / 4.5 / 4.6 | 5.0 / 4.5 / 4.6 | 5.0 / 4.5 / 4.6 |
| Focus ring `#C6D6EC` (UI, 3) | 12.7 / 11.6 / 11.7 | 12.8 / 11.6 / 11.8 | 12.7 / 11.4 / 11.7 |
| Error `#FF9B8F` | 9.2 / 8.4 / 8.5 | 9.3 / 8.4 / 8.6 | 9.2 / 8.3 / 8.5 |
| Navy band `#22304A` against the page (separation, not text) | 1.42 | 1.43 | 1.42 |

All pass with wide margins; button text on the accent (10.0) and band text on the band (13.3) do not change. The navy bands keep
the same step from the page in all three, so they still read as bands.

### Palette check

O2 changes only Harbor Navy, the default palette. The other nine keep their own dark papers. Cyanotype's dark paper (`#0D1218`) is
already close to Ink navy, and Slate, Spruce, Teal, Olive, Terracotta, Graphite and Hi-Vis are all near-black in their own hue, so
the Colors panel stays one family with either candidate. r8 C14 (glow) and r9 M25 (night look) were waiting for this pick.

### Exact edit for an O2 pick (shown for Ink navy; Harbor deep values in brackets)

1. `demo/public/css/site.css`, both dark `:root` blocks (line 11, inside `@media (prefers-color-scheme: dark)`, and line 15,
   `:root[data-theme="dark"]`): `--bg:#0C111A` [`#0A1220`]; `--surface:#151C27` [`#131D2E`]; `--bg2:#131A25` [`#111B2B`];
   `--line:#2B3546` [`#29384F`]. Lines 12 and 16: `--tour-sky:#0A0E15` [`#080E1A`].
2. Generator (`palettes.css` is generated; never edit it by hand): `docs/design/palettes/site-palettes.mjs`, `FIXED.navy.dark`
   (line 30): `bg: '#0C111A', surface: '#151C27', bg2: '#131A25', line: '#2B3546'` [Harbor deep values]. Then run
   `node docs/design/palettes/site-palettes.mjs`: it must print `fails: 0`; it rewrites the Harbor Navy dark chip in
   `palettes.css`. (Harbor Navy's `--tour-*` live only in `site.css`, so step 1 covers `--tour-sky`.)
3. `demo/src/partials/head.html` line 8: dark `theme-color` `#0F1217` -> `#0C111A` [`#0A1220`], then the normal site build.
4. Records: `demo/tools/contrast.mjs` `'A dark'` (same four values, then run it: no FAIL); `DESIGN.md` section 3 "A dark" line and
   contrast table; optionally `docs/design/palettes/pal.mjs` `navy.dark` so the source matches.

## Recommendation in one line each

- O1 day ground: **Kept lawn**, slot `#9aab87` (ground `#A3B29F`).
- O1 night ground: **Night paving**, slot `#161a20` (ground `#1C222B`).
- O2 dark paper: **Ink navy**, `--bg #0C111A`, `--surface #151C27`, `--bg2 #131A25`, `--line #2B3546`, `--tour-sky #0A0E15`.

The other r9 owner options (O3 map box, O4 slideshows, O5 full-screen tour) are not colour questions and are not in this sheet.
