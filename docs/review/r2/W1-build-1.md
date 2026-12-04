# W1 build 1: type, compact spacing, no-break (owner items 8, 9, 10)

Built from `docs/design/refine-2.md` sections 1 and 5; jury rulings (`jury-r2.md`) do not touch these sections.

## What changed
- **Fonts (self-hosted, no CDN).** `@fontsource-variable/instrument-sans` and `@fontsource/ibm-plex-mono` are the devDependencies (the Barlow and DM Sans ones are removed). Files copied to `demo/public/fonts/` (`instrument-sans-latin-wdth-normal.woff2`, `ibm-plex-mono-latin-500-normal.woff2`) and `downloads/fonts/`; the three old files are deleted. `head.html` preloads Instrument Sans. `@font-face` plus metric-matched fallbacks as in 1.2.
- **Tokens and roles (`site.css`, `tour.css`).** Font and step tokens per 1.3 (`--label`, `--font-mono` added). h1 640/85%, h2 620/88%, Home h1 640/82%, h3 600, numerals 600/80% tabular, display shorthands get `font-stretch`. All `700` weights are `600`. Caps labels, `.when`, `.count`, `.tour-legend`, `.slides-count` are Plex Mono 500 at 13px/.04em; figcaptions and `.pv-cap` are mono sentence case. `strong, b` 600.
- **Glyph masks (1.5).** `\2192`, `\2190`, `\2715` text arrows are replaced by the three SVG masks (`.arrow-link`, `.lb-btns`, `.pv-close`).
- **Compact spacing (5.1/5.2).** `--section`, `--head-gap`, `--s-6` (was undefined), head bottom padding `--s-3`, head + section gap `--head-gap`, h2 rule/margins, `.sec-lede + *`, Careers gaps, `.head-band`, `.gallery` gap.
- **No-break (5.3).** CSS nowrap list plus `.nobr`; `demo/tools/nobr.mjs` runs last in `build.mjs` (text nodes only; skips head, script, style, svg, button, tel links, already-nowrap classes; idempotent). `tests/nobr.test.mjs` covers it. `demo/tools/qa/split-phrases.mjs` is the split-phrase pass (320/390/1280, all 14 pages): none found.
- `fill-photos.mjs` no longer inserts U+2011 (not in the font subset); its tests and the one `multi-site` source word were changed to a plain hyphen.

## Deviations (reasons)
1. **`--head-top` max is 3.75rem, not 3rem** (`clamp(1.5rem, .55rem + 3.9vw, 3.75rem)`, about 59 px at 1280). The kit check-site fails any inner h1 that sits more than 40 px closer to the header than Home's (98 px), and 43 px failed on About and Careers. When W6 changes Home's first view, this can be revisited.
2. **`check-site` split-phrase pass** lives in this repo (`tools/qa/split-phrases.mjs`), not in the kit, because the kit is another repo.
3. **Nowrap list trimmed where it overflowed at 200% text or 320/390 (check-site fails those):** `.pal-nm` ("Limestone & Terracotta"), `.pp-text .label` and `[data-tp-kicker]` (JS-set kicker "Anchor store · Phase 6 of 7") are not nowrap; `.btn` and `.tour-seg span` are nowrap only from 640px up (long call buttons and the phone segmented control wrap); `.gallery .tag`, `.still-cap`, `.leaders .label/.tag` (long job titles and captions) wrap; `.hbtns .btn` stays nowrap. The split-phrase pass skips `.btn` and `.tour-seg span` under 640.
4. (merged into 3)
5. **`nobr.mjs` wraps whole text runs in a plain span** when the parent is not a known block (li, a, span, div): a flex parent would lose the spaces around a bare phrase span. `.svc-panel a span` became `.svc-panel a > span` so the new inner spans do not become blocks (header dropdown belongs to W2; one selector only).
6. **`.theme-lbl` rule kept** (as a mono label) because the element is still in the header markup; W2 removes both with the theme button (section 3).
7. JS-set text (tour data, slideshow captions) is not wrapped: spec says CSS only there (`.pp-text .label, [data-tp-kicker]` nowrap).

## Results
`node --test`: 98 pass. check-site exit 0 on all 14 pages (one Home keyboard failure appeared only while four checks ran in parallel; it passes alone). `split-phrases.mjs`: none at 320/390/1280. Shots (true 390 and 1280) of Home, commercial-construction (service), Careers, Projects: `.work/shots/qa/{home,gu,careers,proj}-{1280,390}-light-*.jpg`.

## Fix 1 (from `W1-review-1.md`)
- **1 Blocker, label overflow on W7 pages:** `.sp-card .label, .sp-head .label` wrap (`seo-pages.css`); `jobLine()` in `seo-pages.mjs` wraps each half (kind, town + state, month) in `.nobr` so a job line breaks only at its dots.
- **2 Blocker, build order:** `nobr.mjs` now runs after `generate()` and before `seo.mjs` (`build.mjs`); job, state and news pages now carry `.nobr` spans (news 2, job 13, state 14).
- **3 split-phrases:** default list adds `/news.html`, two job pages, two state pages; it now also fails when `scrollWidth > innerWidth` (any page, three widths). Job lines on cards and heads are excluded from the one-line test because they wrap at their dots on purpose (the `.nobr` halves are tested).
- **4 W7 CSS voice:** crumbs and table heads are Plex Mono 500 `.04em`; `.sp-card-t` is 600 at 88% width.
- **5 State table:** cells `vertical-align: middle`, Posted cell nowrap, town and state joined with `&nbsp;`.
- **6 State facts:** three columns on every width (`.sp-head .facts`).
- **7 News:** month groups 48 px apart (no double section padding); month head `h2.label` in `--text` with `--s-2` margin.
- **8 Careers titles:** `careers.js` puts a no-break space before the slash and wraps `Construction-Service` in `.nobr` (JSON titles unchanged, so role ids are stable).
- **9 Middle dots:** `.sep` (margin .2em) on job-page phase headings (`phaseWord`), Home "Covered by" (source and `panel.js`, which also serves the tour panel).
- **Handed over, not done:** 10 (Home building-type control `Strip-center store` wrap: W6 rebuilds it as a 2x2 grid under 640 and restores `.tour-seg span` nowrap) and 11 (`.colors-btn`, `.menu-group > span` label voice, `.theme-lbl`: W2).
- Results: `node --test` 112 pass; split-phrases none (19 pages x 3 widths, no sideways scroll); check-site see report.
- Found while verifying: `.sp-cards` drop to one column under 640 when text is large (rem-based `auto-fill`), because the two-up job cards overflowed at 200% text; careers titles use a word joiner after `Construction-` instead of a `.nobr` span (a nowrap span overflowed at 200%). check-site: exit 0 on all 14 pages, a job page (`homegoods-brick-nj`), a state page (`new-jersey`) and `news.html`. A second job page fails check-site only on cross-page "duplicate heading" (W7 content: "More work", "See a store like this in 3D"), not on W1 items.

## Fix 2 (from `W1-review-2.md`)
- **1 State table:** under 640 the Town column is hidden (`seo-pages.css`; the town is in the job name), Posted stays nowrap. `split-phrases.mjs` now also fails when a `.sp-table-wrap` scrolls sideways (320, 390, 1280, all four state pages: none).
- **2 Phone in call buttons:** `nobr.mjs` no longer skips `tel:` links that have class `btn`, so the number gets its own `.nobr` span (the button wraps after "Call 24/7:"); test added. To keep that number from overflowing at 200% text, `.btn-call` side padding is `min(1.375rem, 4vw)` (site.css).
- **3 Facts:** the Posted range is `2025–26` (en dash, `yearRange` in `seo-pages.mjs`). The facts row is `auto-fit, minmax(min(6rem, 100%), 1fr)`: three across at 390, one column at 200% text (the three-column rule overflowed there on new-york).
- Results: `node --test` 113 pass; split-phrases none; check-site exit 0 on request-service, request-a-bid, Home, commercial-construction, facility-maintenance, 404 and the four state pages.
