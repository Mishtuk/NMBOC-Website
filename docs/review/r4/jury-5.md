# Jury 5: the five owner questions (judge's verdicts)

## 1. Brand photos from public Facebook / LinkedIn (13 brands)
**DO-variant: do it, narrowly.** The owner twice said signed-in Chrome and Instagram are fine, so the earlier veto was over-cautious; real photos beat placeholders.
- Read-only: navigate and screenshot or save public images only. No like, follow, comment, post, message, or "connect".
- Only NMBOC's own public pages and posts that show that brand's store/job. No client or employee private profiles.
- Downloads to `downloads/media/brand-<slug>/`, gitignored. Record source URL per image in `data/media.json` (`source`, `sourcePage`).
- Run through `tools/brand-photos.mjs` / `media-build.mjs`; check upscaling (memory rule: Real-ESRGAN only if shown larger than source).
- Stop on any login wall prompt, CAPTCHA, or "suspicious activity" warning; note the brand in one line and move on.
- Brands with no real NMBOC photo keep the current placeholder. Never use stock.

## 2. Re-read full Instagram captions for 3 skipped jobs
**DO.** Cheap, same permission as Q1, and the caption is the only evidence of authorship.
- Targets: dd's DISCOUNTS Cheltenham PA, Starbucks Galloway NJ, Five Below Gaithersburg MD.
- Add a job page only if the caption says NMBOC did the work (e.g. "our crew", "NMBOC completed"). Ambiguous or "grand opening" only: skip and log why.
- Use the existing job-data flow (`tools/jobs-build.mjs`, then `seo-pages.mjs`); no new template.

## 3. Home "Latest news" slider (WCAG 2.2.2)
**DON'T change; leave it.** `public/js/reels.js` already pauses on mouse hover and focus inside, stops for good on drag/wheel/arrow/dot, is off when off-screen or tab hidden, and has no auto-advance under reduced motion. Motion is a 1.2 s slide, no flashing, no buttons, which matches the owner's rule.
- Only optional gap: touch users who never touch the slider keep auto-advance. Accept: the dots are a control, and a swipe stops it.
- Optional tiny add (not required): stop after one full cycle (`n` advances) so it cannot run forever. In `schedule()` count advances and set `took = true` at `n`. Judge: skip unless an a11y audit flags it.

## 4. Burlington Columbia MD hero LCP ~3.1 s on throttled phone
**DO, but fix it for all job heroes, not one.** Cause: `pic()` in `tools/seo-pages.mjs` (line 163) with `big:true` makes the 1600w the `src`, and the srcset only has 480/960/1600 (`tools/media-build.mjs` line 67). A 390 px phone at 2-3x DPR picks 960 or 1600; 480 is too soft and 960 too heavy.
- Add 720 to the width list in `media-build.mjs` (`[480,720,960,1600]`) and to `sizes` in `data/media.json`; regenerate `comp-burlington-720.webp` (and others on rebuild).
- `pic()` already filters by existing files, so the srcset picks up 720 automatically; no code change there.
- Make sure `sizes` for HERO stays `100vw` on phone. Keep `fetchpriority="high"`. Check `src` fallback: for `big`, consider `mid=960` when 960 exists (the 1600 default `src` hurts only no-srcset browsers, low value).
- Re-measure Burlington with throttled Lighthouse; target LCP under 2.5 s.

## 5. 25th-anniversary news cover cropped at both ends
**DO-variant: neither a wider frame nor contain.** The file itself is the problem. `news-ddfgcxtpa7m` (9/11 ceremony and our 25th anniversary, `data/news.json` ~line 167) is a 1100x1098 square Instagram image that is already cut: only flag stars, stripes and a red bar edge show. `object-fit: contain` would show the same cut-off art with bars; a wider frame cannot restore missing pixels. (The other anniversary-year post, "First event...", uses `comp-floor-glass`, which is fine.)
- Option A (best look, still public info): re-fetch that post in signed-in Chrome (same allowance as Q1) and check whether the carousel has an uncropped slide or logo frame; replace the media entry's source.
- Option B (fallback, no network): change `"image"` on that news entry to `facility-nmboc-building` (a real NMBOC photo, already used by the birthday posts) and keep the anniversary text. Rebuild via `tools/news-images.mjs`.
- Do not add CSS `contain` or a matching background; it would look like a broken graphic.
