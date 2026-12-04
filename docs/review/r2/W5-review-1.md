# W5 review 1 (part A: Home + News), art director

Commit b9d1b70. True-390 / 1024 / 1280 shots, light and dark, via `node demo/tools/qa/shots.mjs "" home,news ...`; scaled copies in `.work/shots/adw5r1/`.
Probe: no horizontal scroll at any width, no `The ...` headings, no small targets on Home (news: the shared breadcrumb "Home" 33x48, pre-existing, not this wave).
Page height: Home 7269px at 1280, 12253px at 390.

## Verdict: FIX

The page still flows. Order: Three ways, Job log (tint), Facts (dark), Brands, News (tint), Careers, What do you need today (dark). Light and dark bands alternate cleanly. The Job log reads well at every width, and News is business-appropriate: ICSC, Thanksgiving, a Burlington job, and "Team birthdays" with no names. `news.html` is clean. Every string matches copy-r2. External links carry `rel="noopener noreferrer"`, `target=_blank` and a hidden "(opens in a new tab)". The extra post title in the hidden text is fine because it makes each link name unique. The table uses real `caption`, `thead` and `th scope="col"`, and every link target returns 200. The "What do you need today?" band is no longer barren.

Four problems are left. The chip rows are ragged at every width. At 390 the Home page carries about 400px of empty logo panels. The Work column says the same thing six times. The footer has no News link.

## Deviation rulings
1. Status "Complete": **accept**. It matches the captions, and "Open" would overstate them.
2. Client "Not named": **reject**. It reads as if something is being withheld. Use **"Restaurant"**. That is a store type, as 7.7 asks. The photos and research show a kitchen and booth seating (recent-work-2.md:19), and the job id is already `restaurant-...`. W7's ban covers the 3D-model words "Pad building" and "Anchor store", not the word "Restaurant". Fix 5.
3. `.status` spans for check-site: **accept**.
4. Table `role` attributes: **accept** (Safari grid tables).
5. 48px Photos links: **accept**.
6. Chips wrap under 520: **superseded by fix 1**.
7. `overflow-wrap:anywhere` in stacked cells: **accept**.
8. One link per news row: **accept** (matches copy-r2).
9. "Nov 25, 2026" dates with ISO `datetime`: **accept**.
10. 911 line under the chips: **accept**. Copy-r2 allows it, and the hero emergency line is far away.
11. `news.html` stays generated: **accept**.
12. No recent-work names on Home: **accept**. The Job log already shows brand, town, month and status.

Known gap, note only: `/projects.html#job-log` does not exist until part B.

## Fixes

1. **Should: put the chips on a grid.** At 1280 the six chips sit five plus one, with "Looking for work" alone on the second row. At 1024 they sit four plus two. At 390 they stack in six ragged widths, about 340px tall. In `demo/public/css/site.css`, edit lines 472-475:
   - Replace the `.chips` rule with `.chips { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-1); margin: var(--s-1) 0 var(--s-2); padding: 0; list-style: none; }`.
   - Add `@media (min-width: 820px) { .chips { grid-template-columns: repeat(3, minmax(0, 1fr)); } }`. That gives two rows of three, lined up with the three cards below.
   - In the `.chip` rule, change `display: inline-flex` to `display: flex` and add `padding-block: .5rem` so a chip whose text wraps keeps its spacing. Keep `min-height: 48px`.
   - Delete line 474 (`white-space: nowrap` at >=520). Make line 475 apply at every width: `a.chip[href^="tel:"] { white-space: normal; }`.

   Result: three rows at 390, two rows at 1024 and up, and no overflow at 200% text. Re-run check-site on `/`.
2. **Should: hide the empty news panels on phones.** At 390 the two non-photo cards each open with a roughly 210px panel showing only the faint NMBOC mark, so the strip reads as "image missing" and adds length. At 820 and up, the three cards side by side make the panels read as intentional, so keep them there. Add to `site.css` near line 1110: `@media (max-width: 819px) { .nc-media:has(.nc-ph) { display: none; } }`.
3. **Should: drop the Work column when every row says the same thing.** On Home, all six rows say "Store project", and the column carries no information. On Projects (all 13 rows) Ocean City reads "Interior fit-out", so keep the column there. In `demo/tools/fill-photos.mjs` `jobLogTable`:
   - Set `const oneWork = new Set(rows.map((r) => r.work)).size < 2;`.
   - Give the Work `th` and each Work `td` the class `jl-work`. Add ` no-work` to the table class when `oneWork` is true.
   - CSS: `.joblog.no-work .jl-work { display: none; }`.

   Hiding the column with CSS, instead of leaving it out of the markup, keeps the `nth-child` rules for the stacked layout under 640px correct. It also saves one line per row at 390. Add one assertion to `tests/fill-photos.test.mjs`: six rows with the same Work value produce `no-work`, and mixed values do not.
4. **Should: add News to the footer.** Spec 7.2 says the footer "Pages" column links News, and it also helps the site show up in search (item 18). In `demo/src/partials/footer.html`, after line 20 (`Projects`), add `<li><a href="/news.html">News</a></li>`. Rebuild.
5. **Should: replace "Not named" with "Restaurant"** (ruling 2).
   - In `demo/data/job-meta.json`, add `"client": "Restaurant"` to the `restaurant-ocean-city-nj` row.
   - In `demo/tools/seo-pages.mjs:59`, carry `client: m.client || null`.
   - In `demo/tools/seo-pages.mjs:254`, use `client: j.brand || j.client || 'Not named'`.
6. **Nice: flag Lake Grove's status for the fact-checker.** The row shows "Kickoff" (Dec 2025 post), but a Mar 2026 post says the store opened. If the fact-checker confirms the later post, set month `2026-03` and status `Open` in `job-meta.json` so the log does not show a finished store as just started. This stays with the fact-checker; it does not block this wave.

## Lead ruling (Desktop)
6. Lake Grove (Nice item): confirmed. docs/research/recent-work-2.md:77, Mar 2026 post DVtm3BHDlON says "Welcome to the new Ross Dress for Less store in Lake Grove, NY!". In demo/data/job-meta.json set anchor-lake-grove-ny status "Open", month "2026-03", post "https://www.instagram.com/nmboc_/p/DVtm3BHDlON/", quote "Welcome to the new Ross Dress for Less store in Lake Grove, NY!" (word for word). Keep the Dec 2025 post where the job page cites the start.
