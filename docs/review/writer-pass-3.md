# Writer pass 3: gift v8

2026-11-25, writer. Source: `docs/review/reevaluation.md` section 3. Edited only `docs/pitch/`. Not committed.
`website-ideas.md`: 182 lines (v7) to 115 lines (v8, at about 120 characters per line); four ideas instead of five.

## Structure
- Order: 1 service path (S1, S3 line, optional states line, S2), 2 Careers, 3 Google (titles, logo and homepage labels), 4 lighter photos and small touches.
- Cut entirely: idea 5; the phone-score table; the font sentence and bullet; Ninja Forms, photo upload and $60 detail; the Contact image-format sentence; image-plugin names and prices.
- Questions: first two kept; third now asks about client work-order platforms for the Request Service page.

## Wording changes (old to new)
- Line 3: "on my own time, using only the public website and free testing tools" to "from the public website, before I started. I haven't logged in to or changed anything." (drop "before I started" if edits happen after 2026-11-30.)
- Idea 1 opening: from "not in the menu bar ... most other pages don't have a call or request button" to opening with what exists (number and service email at the bottom of every page and on the homepage buttons, "which is handy"), then the gap; "I need service" sentence kept.
- Idea 1 bullets: tap-to-call "24/7 Emergency" plus Request Service button in the shared top bar; button opens a short call-first page (service email, "Already have a work order? Keep using your platform"); optional states line and the page-not-found page shows the number. Form section cut to two sentences ("a web form may not be needed ... a later step"). "How big": "Small: one shared header change, one short page, and a check on phones."
- "Why": Rycon and "4 of them already put a 24/7 line" kept; form sentence dropped. Peers now called "10 other contractors" (not "closer to our size"), per factcheck-v5.
- Careers: "pay range" replaced by "the basics people look for (pay, schedule, travel, benefits), as much as HR is comfortable sharing"; pay-law sentence now "Some states, including New Jersey and Maryland ... HR would know what applies to us" (New York dropped); size line "Small for the page and the menu link; the job details would come from HR."; "7 in the main menu" and "9 link from homepage" per the corrected counts.
- Google: size line "Small: a few minutes per page. Logo and homepage labels are quick; Gallery captions would need project names from us."; captions moved to "later"; "Ivyland PA" title example kept. "Lighthouse" is now explained here (first use).
- Speed (now idea 4): facts first in prose (Gallery about 51 MB, a logo file over 13,000 px shown at about 480, desktop 1.5 to 3 seconds), then "On Lighthouse's slow-phone setting ... about 18 seconds ... (one test per page; real phones are often faster)". "A free accessibility check" replaces "a website checker I use for my own web work". "Pinch-to-zoom is also switched off" to "Pages also can't be pinched larger on many phones."
- Bullets: four (resize two logo files and the largest Gallery image; check what the site already uses for images, shrink once; look into 184 images for 93 photos; three small touches). "How big": "Small. The look stays the same; the pages get lighter."
- Close: the "Request Service button might be a nice place to start" line replaced by "I'm happy to talk through any of them, or write up more detail for whoever looks after the site. Whether any of it is worth the agency's time is your call." Kept "Some of this may already be on someone's list ..."; ends with thanks.
- Also dropped: the Gallery image-search sentence and the "layout held up well, colors easy to read" sentence (it came from the private checker).

## Number trace (all in `docs/research/`)
- Gallery 51.4 MB: `lighthouse.md` (the crawl's 52.37 MB is a different count; v8 uses 51 as the brief says). 13,607 px logo, shown about 480: `site-audit.md`, `site-crawl.md`. 184 images, 93 unique: `site-crawl.md`.
- Slow-phone ~18 s: `lighthouse.md` (Gallery 17.8, Contact 18.0); desktop 1.5 to 3.2 s same file. SEO 92 and the missing description as the only SEO failure: `lighthouse.md`.
- 4 of 10 with a 24/7 line, 9 of 10 Careers link (7 in menu), 7 of 10 meta descriptions: `peer-scorecard.md` correction note and `factcheck-v5.md`. 7 of 12 Careers links and Rycon's two forms: `competitors.md`. Indeed 40%: `hiring.md`. NJ and MD pay ranges: `hiring.md`.
- Kept the Careers "12 other sites" 7-of-12 figure from v7 (competitors.md: 7 confirmed, 2 ambiguous).

## Kept out (private only)
Path checks, certificate logs, detected plugins other than Yoast, Smush, security items, the stock-named photo, versions, the crawl, and checker counts do not appear.

## Other files
- `docs/pitch/README.md`: table rewritten for four ideas; request-service-form marked as a later step; `big-clients-template.md` marked as the former idea 5; PDF noted as v7 until rebuilt.
- Not touched (outside the brief): `NMBOC-Website-Ideas.pdf` (still v7, needs a Desktop rebuild), and stale "idea N" headings in `speed-and-access-checklist.md` ("Idea 2", now idea 4) and `big-clients-template.md` ("idea 5"); `request-service-form.md` still describes a full form and `careers-template.md` still shows a pay range, both for the owner or boss to adjust after a yes.
