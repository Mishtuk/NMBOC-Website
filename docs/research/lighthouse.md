# Lighthouse measurements for nmboc.com

Run 2026-11-24 with Lighthouse 12 (local, headless Chrome), live site, read-only. Raw JSON and screenshots: `downloads/research/lighthouse/` (gitignored). The PageSpeed API fallback was not needed.

## Scores (mobile / desktop)

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| / | 69 / 79 | 74 / 85 | 82 / 81 | 92 / 92 |
| /gallery/ | 60 / 72 | 78 / 87 | 82 / 81 | 92 / 92 |
| /contact/ | 62 / 81 | 88 / 89 | 82 / 81 | 92 / 92 |
| /capabilities/ | 69 / 84 | 74 / 85 | 82 / 81 | 92 / 92 |

## Metrics (mobile / desktop)

| Page | LCP | CLS | TBT | FCP | Speed Index | Weight | Requests |
|---|---|---|---|---|---|---|---|
| / | 6.8 s / 1.5 s | 0.155 / 0.301 | 40 / 0 ms | 1.8 / 0.5 s | 2.8 / 1.3 s | 1.4 MB / 6.9 MB | 28 / 57 |
| /gallery/ | 17.8 s / 3.2 s | 0.005 / 0.003 | 20 / 0 ms | 2.9 / 0.9 s | 25.5 / 5.5 s | 51.4 MB / 51.3 MB | 123 / 122 |
| /contact/ | 18.0 s / 3.1 s | 0.006 / 0.025 | 120 / 0 ms | 3.3 / 0.8 s | 6.2 / 1.3 s | 3.1 MB / 3.1 MB | 34 / 34 |
| /capabilities/ | 10.7 s / 2.7 s | 0.009 / 0.004 | 40 / 0 ms | 2.8 / 0.8 s | 3.9 / 1.2 s | 1.6 MB / 2.9 MB | 27 / 29 |

Note: the mobile run is Lighthouse's throttled slow-4G profile, so mobile LCP is pessimistic. The weight gap on / is lazy-loading differing by viewport.

## Top opportunities (mobile; estimated savings)

- / : modern image formats 1.05 s / 340 KB; render-blocking CSS/JS 0.6 s; unused JavaScript 0.45 s / 134 KB; unused CSS 0.3 s / 33 KB.
- /gallery/ : modern image formats 8.4 s / 13.4 MB; optimized images 5.1 s / 3.6 MB; render-blocking 1.2 s; unused JS 0.45 s; preconnect 0.33 s.
- /contact/ : modern image formats 9.2 s / 1.8 MB; optimized images 6.6 s / 1.3 MB; render-blocking 1.35 s; server response 1.0 s; unused JS 0.75 s.
- /capabilities/ : modern image formats 2.8 s / 519 KB; responsive images 1.1 s / 187 KB; unused JS 0.9 s; render-blocking 0.8 s; server response 0.7 s.
- Desktop adds: responsive images (1.4 MB on /capabilities/), optimized images (1.3 MB on /contact/).

## Accessibility failures (same on all pages unless noted)

- `meta-viewport` (all 4): viewport has `maximum-scale=1.0, user-scalable=0`, which blocks pinch zoom.
- `link-name` : home 3 links, contact/gallery/capabilities 1 each (logo link to `/` has no accessible name; two image-only links to /capabilities/ on home).
- `heading-order` : home 2, contact 1, capabilities 1 (h4 `et_pb_module_header` used with no h3 above).
- `target-size` passed.

## SEO failures

- `meta-description` missing on all 4 pages (the only SEO failure; score 92). Title, canonical, robots, crawlable links, hreflang not flagged.

## Best Practices failures

- `deprecations` (2 items) on all pages, score 81-82. Likely theme or plugin code (Divi/WordPress markup is visible in the HTML).

## Layout shift

- Home: CLS 0.155 mobile, 0.301 desktop (poor; threshold is 0.1). Cause is the hero row (`et_pb_row_0`) shifting on load. Contact has a small shift from an `h2`.

## Mobile observations (390x844 screenshots)

Caveat: headless Chrome often lays out wider than the requested 390 and crops, so the right-edge clipping below may be a capture artifact. Lighthouse's emulated mobile run did not flag horizontal overflow. Re-check on a real phone or DevTools emulation before claiming it.

- Home hero: headline, subhead and paragraph are cut off at the right edge in the capture ("Built Right. Maintai..."). Text is white on a busy photo with a dark overlay; large type reads fine, the small paragraph is weaker.
- Home: the logo bar is clean. No menu or hamburger is visible in the first screen of either page (nav control not seen in the capture; verify).
- Home: the yellow "Request a Consultation" button sits below the fold at 844 px height. "Call 888-340-6900" is an underlined text link, visible in the full-page capture but only after scrolling; it is a link, but it is small and low in the hero.
- Home full page: large blank gaps in "Our Core Solutions" where images had not loaded (lazy-load or animated reveal), so on a slow phone this section looks empty.
- Contact: hero photo is a plain parking lot and building, the "Connect With NMBOC" heading is clipped at the right, and the body starts only after a 450 px image. Phone and form were not visible above the fold.
- Tap targets: Lighthouse `target-size` passed on both pages.

## What this changes in PROPOSAL.md

1. Lead with images: gallery is 51 MB and 123 requests; contact is 3.1 MB. Convert to AVIF/WebP, resize, and lazy-load. This alone fixes most of the 17 s mobile LCP.
2. Add the missing meta descriptions to every page (cheap, the only SEO gap).
3. Fix pinch-zoom (remove `user-scalable=0`), name the logo and image links, and repair heading order.
4. Fix home layout shift (CLS 0.155 / 0.301) by reserving hero space.
5. Put a tappable phone button and the consultation CTA above the fold on mobile, on / and /contact/.
6. Note that server response is 0.7-1.0 s on some pages, so ask about hosting or caching.
7. Quote the measured baselines (home 69 / gallery 60 / contact 62 mobile performance) as the before numbers for a later re-test.
8. Verify the mobile hero clipping on a real device before including it as a finding.
