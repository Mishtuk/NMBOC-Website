# nmboc.com against the website kit's standards

2026-11-24. Read-only comparison with `Mishtuk/Base-Website-Design-Template` (`standards/definition-of-done.md`,
`standards/security-checklist.md`), using the kit's own checker run against the live site:
`node V:/BaseWebsiteTemplate/tools/check-site.mjs --live https://www.nmboc.com / /capabilities/ /contact/ /gallery/`
(raw output: `.work/check-site.txt`, not committed). Nothing in the kit repo was changed.

**Result: FAIL, 28 problems on 4 pages** (the kit requires exit 0). Most are repeats of the same few causes,
which are theme-wide (Divi) and so fixable once for every page.

## Where it does well (passed the kit's checks)

| Kit standard | Result |
|---|---|
| No horizontal scroll or clipping, 320 to 1600 px and at 200% text | Pass on all 4 pages |
| No duplicate ids, no console or CSP errors, no broken links | Pass |
| Text contrast on rendered backgrounds (4.5:1) | Pass |
| `lang`, one `h1`, page title present, canonical, JSON-LD present | Pass |
| No headings starting with "The" + a word | Pass |
| No flashing or strobe motion | Pass (only fades and transforms) |
| Real photos of real crews and projects, no stock people | Pass (by eye) |
| Hero has one primary and one secondary action | Pass ("Request a Consultation" + call) |
| Spacing, faint borders, one accent colour, no gradients or glows | Mostly pass (by eye) |

## Where it falls short (failed or missing)

| Kit standard | What the site does | Pages | Fix (in current WordPress) |
|---|---|---|---|
| Visible focus ring on every control (keyboard use) | No visible ring on the menu, buttons, footer links, form fields | all 4 | One CSS rule in Divi theme options: `:focus-visible { outline: 2px solid ... }` |
| Nothing moves under reduced motion | Fade-in (`fadeTop`) and gallery transforms still run with reduced motion on | all 4 | Turn off Divi entrance animations, or a `prefers-reduced-motion` CSS rule |
| Every link has an accessible name | Image-only links (logo, card images) have no name | all 4 | Add alt text to the linked images |
| Title and meta description | No meta description | all 4 | Yoast, per page |
| Tap targets at least 48 px tall | Card title links and footer email links are 24 px tall on phones | home, contact | More padding on those links |
| No `transition: all` (slop lint) | Theme links use `transition: all` | all 4 | Name the properties in custom CSS (low priority) |
| Viewport allows zoom (WCAG 1.4.4) | `user-scalable=0, maximum-scale=1` (from the site audit; the checker didn't flag it) | all | Divi setting / child theme |
| Images: `srcset`, explicit sizes, lazy below the fold, AVIF/WebP, none over 2x display size | Anniversary PNG 13,607 px (3 MB) shown at ~480 px; gallery 51 MB, all eager; JPEG/PNG only | all | Image optimizer plugin, lazy-load the gallery |
| Fonts self-hosted woff2, at most 2 weights | Google Fonts from a third-party host: Open Sans in 12 styles + DM Sans in 6 | all | Self-host 2 weights of one family (or a Divi local-fonts option) |
| No third-party requests or tracking before consent | Google Fonts and Google Analytics (gtag) load on first visit, no consent notice | all | Consent banner; or self-host fonts and use privacy-friendly analytics |
| Security headers: HSTS, CSP, nosniff, frame-ancestors, referrer and permissions policy | None sent (site audit) | all | Cloudflare Transform Rules or WP Engine headers |
| Forms: honeypot, rate limit, Turnstile, injection test, 303 redirect | Ninja Forms; spam protection not verified from outside | contact | Check Ninja Forms settings; add Turnstile |

## How it compares overall

- **Layout and look: good.** It meets the kit on responsive layout, contrast, headings, real photography and a
  calm, single-accent style. This is the strongest part of the agency's build.
- **Accessibility details: weak.** Focus rings, reduced motion, link names, tap sizes and zoom all fail. Each is
  a theme-wide setting or one CSS rule, so a few hours fixes all four pages at once.
- **Speed and privacy: weak.** Oversized images, third-party fonts in 18 styles and analytics before consent
  are the opposite of the kit's rules. An image plugin, local fonts and a consent banner cover most of it.
- **Security: below the kit's bar** (no headers). Fix at the host or Cloudflare, not in WordPress.

## Relevance to the gift document

The gift (`docs/pitch/website-ideas.md`) already covers speed, zoom, search descriptions and image labels.
New items this comparison adds, for `minor-notes.md` or a later conversation, not the gift: keyboard focus
rings, reduced-motion fades, third-party fonts, analytics before consent. Keyboard focus and reduced motion
are accessibility basics the kit treats as must-pass; raise them only if the website owner asks about
accessibility.
