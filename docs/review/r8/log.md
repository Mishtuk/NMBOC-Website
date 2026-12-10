# Round 8 build log

## E1 (Sonnet high) DONE 2026-12-10
- `jobs.json`: Ross Sunnyside `cover` = `job-anchor-sunnyside-ny-p5-3`; `fill-photos.mjs` and `seo-pages.mjs` honour `cover`.
- Placeholders in `fill-photos.mjs`: `[[years]]` (build year minus the founding year in CONTEXT.md) and `[[asof]]`
  (`<time>` with the build year, New York time). No page uses them yet (B2 does).
- Tests 222, pass 220 (the 2 staleness tests are red until Final). New `tests/build-values.test.mjs` (8).
- **Photo tags (lead's call):** Lake Grove `p2-1` and Brick `p4-1`, `p4-2`, `p5-1` stay as tagged. The coder read the photos:
  the tags match what the photos show; the mismatch is a kickoff-post caption on later photos
  (`docs/research/recent-work-2.md` already notes it). A retag would also need `data/media.json` and the slugs. E2 words the
  dots as "photos from phases" and must not present the caption as the phase.
