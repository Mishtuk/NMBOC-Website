# Refine round 1: loop plan (owner order, 2026-12-03)

Owner: "do at least 20 loop checks and at the end ask a jury of 20 agents if more loop checks should be done".
Runs after the build of refine-1 (Colors tab, text/format, photo slideshows with side arrows + drag, tour scene
transitions + idle return to home view).

Each loop = one agent that checks ONE focus, fixes what it finds in that focus, re-verifies, and appends 3 lines to
`docs/review/loop-log-r1.md` (loop, findings count, fixed, left open). Loops run in order (same files). Art-director
loops review only; the next loop fixes their list. Token rule: targeted reads, few screenshots, no full-file dumps.

| # | Focus | Agent (model / effort) |
|---|---|---|
| 1 | Colors tab: 10 palettes x light/dark contrast, tab on every page, tour recolours | Sonnet / medium |
| 2 | Slideshows: side arrows, drag/swipe, keyboard, pause, reduced motion, 5+ images each | Sonnet / medium |
| 3 | Tour: scene transitions, rapid clicks, idle return, reduced motion | Sonnet / medium |
| 4 | Text and format: every refine-1 item applied as specified | Sonnet / medium |
| 5 | Art director review 1 (1280 + 390, light + dark) | Opus / medium |
| 6 | Fix AD review 1; whole-site 390 layout | Sonnet / high |
| 7 | Accessibility: keyboard, focus, names, check-site all pages | Sonnet / medium |
| 8 | Dark mode on every page and palette sample | Sonnet / medium |
| 9 | Performance: image weight, lazy load, layout shift, draw calls | Sonnet / medium |
| 10 | Art director review 2 + publish a progress build to am-concept-d15 (lead) | Opus / medium |
| 11 | Fix AD review 2; forms still validate and send nothing | Sonnet / high |
| 12 | Copy: matches COPY.md, business-casual tone, no criticism | Sonnet / medium |
| 13 | Widths 320 / 768 / 1600 and Edge | Sonnet / medium |
| 14 | Security regression (CSP, escaping, no outside requests) | Sonnet / medium |
| 15 | Art director review 3 | Opus / medium |
| 16 | Fix AD review 3; palettes swept page by page | Sonnet / high |
| 17 | Slideshow banks: variety, crops, alt text, no repeats on one screen | Sonnet / medium |
| 18 | Phones: tour touch + idle return, Home hero, action bar vs Colors tab | Sonnet / medium |
| 19 | Regression: node --test, check-site all pages, published build under base path | Sonnet / medium |
| 20 | Art director final review + fix | Opus / medium, then Sonnet / high |

Jury (owner, to save tokens): ONE Haiku / low agent voting as 5 jurors; it reads `loop-log-r1.md` + the final AD review and votes "more loops: yes/no" with one
reason; result in `docs/review/jury-r1.md`. Then publish the final build (`node demo/tools/build-pages.mjs`, push
`.work/pages` to Mishtuk/am-concept-d15) and post on board issue #1.

## Queued before loop 1 (owner requests, 2026-12-03)
- **Job photo linking** (after the Instagram collector): photo-editor makes web versions of `downloads/media/social/`
  and `demo/public/data/jobs.json` [{id, storeType (brand-neutral: "Anchor store", "Strip-center store", "Restaurant pad"),
  building A/B/C, town, photos by phase 1-7}]; then deletes the originals in downloads/media/ (owner: conserve space).
- **Click an image -> the place's own photos:** clicking any job photo (slideshows, Projects grid, tour panel) opens a
  viewer with that job's photos in phase order ("Phase N · name" captions) plus a "Related work" row (same building
  type and phase from other jobs). Photos with no job show Related work only. Projects hover then uses same-job phases.
- **Tour panels:** each building type + phase shows matching real job photos (building A/B/C from jobs.json).
