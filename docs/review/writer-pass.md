# Writer pass: website-ideas.md

## Tone changes
- Title now "A few ideas for nmboc.com"; byline humbler, both required phrases kept.
- Opening: dropped "looks sharp", "strong", "didn't see on any competitor homepage". Now compliments only the logo wall and warranty.
- Labels: "what to do" -> "one way to do it"; "why it matters" -> "why it might help"; table "When" column now "Quick win / Next / Longer term".
- Softened with "might", "could", "may": all claims about benefits. Removed "stand out", "one of the strongest things we offer", "accessibility failure" (now "guidelines recommend allowing zoom"), "you know / that's your call", "I'd suggest".
- Competitors: kept as examples to learn from (Rycon), not a scoreboard.
- Closing heading "Where I'd start" -> "Where we could start".

## Facts removed (not supported by research)
- "about 20 times a typical page" (no source).
- "Google counts page speed as a ranking factor", "people give up on slow pages", "service work is repeat business" (general claims, not in research).
- "Contact page: large photos make up most of its size" -> "test suggested smaller image formats" (lighthouse.md).
- "real project photos" / "looks sharp" (not verified).
- "one logo label is mislabeled" -> "looks like a copy-and-paste mix-up".

## Facts checked (claim -> file)
- Anniversary logo 13,607 px wide, 3.09 MB, shown ~480 px -> site-audit.md s1
- Gallery ~51 MB; 93 files shown twice -> lighthouse.md metrics; site-audit.md s4
- Scores 69/60/62/69; LCP 6.8/17.8/18.0/10.7 s mobile; desktop 1.5-3.2 s -> lighthouse.md
- Slow-4G throttled mobile profile -> lighthouse.md note
- SEO 92, only failure is missing meta description -> lighthouse.md
- Accessibility 74-88, zoom blocked, logo link no name, heading order -> lighthouse.md
- Home CLS 0.155 mobile -> lighthouse.md
- Alt: home 29/34, gallery 184/184; tjmax alt "Club Champion Logo" -> site-audit.md s5
- Titles "Home - NMBOC"; /sample-page/ in sitemap; Yoast + Ninja Forms installed -> site-audit.md
- 24/7 on Capabilities, home has only "Request a Consultation" -> site-audit.md, competitors.md
- Careers only at bottom of Contact, mailto -> site-audit.md
- Past ads with pay and benefits, expired -> presence-and-buyers.md
- 10 of 12 have Careers; 10 of 12 LinkedIn; 1 of 12 full service/emergency split (Rycon) -> competitors.md feature table
- ServiceChannel = platform many retailers use -> presence-and-buyers.md, competitors.md
- NJ/MD pay-range rules, "HR to confirm" -> site-requirements.md s4 (search summaries)
- Trade surveys: pay, stability, benefits -> presence-and-buyers.md Part B
- JobPosting / Google for Jobs -> site-requirements.md s4
- 888-242-6100 unlabeled, directories list as fax -> site-audit.md s6
- Industries: 8 empty headings, Ground-Up first -> site-audit.md
- Directory mismatches (founding year, older address) -> presence-and-buyers.md
- About typo wording -> site-audit.md
- 13-month warranty; logo wall -> competitors.md, presence-and-buyers.md
- Proof items (service area, COI, W-9, licenses, safety, stats, case studies) -> presence-and-buyers.md Part B/C, competitors.md
- Form fields -> site-requirements.md s3 (suggestion only)

## Left as estimates
- "Quick wins are a few hours" and all job sizes: marked as the author's rough estimates.
- Image-plugin cost "free or a few dollars a month": original claim, ShortPixel/Imagify named in site-audit.md; pricing not in research, kept soft ("free or low-cost").
