# To-do 6 ruling

Sources: `todo-6-juror.md` and `todo-6-speed.md`, plus a spot-check of the diff (`hero.js` lines 255-300, `sitemap.xml`, `tour.html`). `.claude/` was not checked.

| # | Juror item | Ruling | Exact change |
|---|---|---|---|
| 1 | Slow-4G scroll-at-4s regression (3619 -> 4579 ms) | MUST | Use a phone budget of 8 in `warmImages` (`budget = phone ? 8 : Infinity`) and keep the other phone photos natively lazy. Do not use the juror's `effectiveType !== '4g'` test: DevTools network throttling still reports `'4g'`, so that test would never trigger and the change could not be measured. Eight matches `firstEight`, so the 3D gate does not change. |
| 2 | Font preload removed (+96 ms FCP on fast phone) | SHOULD | Keep the preload removed. Slow-4G FCP improved by 468 ms, which matters more than 96 ms on fast 4G. After item 1, re-run fast-phone 4G. Restore the preload only if FCP is still 580 ms or more (more than 80 ms above 500) and slow-4G FCP stays at or below 1348 ms with the preload back. |
| 3 | Reduced-motion visitors still fetch 20 photos | SHOULD | At the top of `warmImages`, add `if (reduced()) return Promise.resolve();` |
| 4 | `idle` cannot be cancelled before the race | SKIP | Already fixed in the working tree: `let idle = 0` is set before the race and `off()` cancels it. |
| 5 | Three blank lines in `index.html` body | SHOULD | Delete them in `demo/src/pages/index.html` (the source, not only the built page), then rebuild. |
| 6 | `sitemap.xml` tour.html lastmod changed | MUST (revert) | The only change to `tour.html` is removing the preload line, so its content did not change and the sitemap edit is not caused by item 6. Revert line 94 to `2026-12-04`. After every rebuild, check that `git diff demo/public/sitemap.xml` is empty. |
| 7 | CRLF churn across 102 files | SKIP | Not part of this task. Commit as is. Settle `.gitattributes` in a separate change. |

## Re-measure

Use the same method as before: `GZIP=1 node tools/serve.mjs`, `.work/perf/measure.mjs`, cold cache, median of 5 runs, HEAD on a second port, and the same three profiles. Each row must match or beat its "Before" value from `todo-6-speed.md`:

| Profile | Metric | Must be at or below |
|---|---|---|
| Desktop | FCP/LCP | 400 ms |
| Desktop | Scroll ready | 576 ms |
| Desktop | Blocking | 261 ms |
| Phone 4G | FCP/LCP | 500 ms (an 80 ms tolerance applies, see item 2) |
| Phone 4G | Scroll ready | 706 ms |
| Phone 4G | Blocking | 556 ms |
| Phone slow 4G | FCP / LCP | 1348 ms / 1348 ms |
| Phone slow 4G | Scroll ready, scroll at 4 s | **3619 ms** (the blocker) |
| Phone slow 4G | Scroll ready, scroll at 9 s | 3618 ms |

Also run phone CLS (must stay under 0.1), kit check-site on the 4 pages, and `node --test` (189/189).

## Verdict

**GO** once items 1, 3, 5 and 6 are done and every row above meets its number. **NO-GO** if slow-4G scroll-at-4s is still above 3619 ms.
