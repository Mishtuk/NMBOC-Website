# To-do juror 1 (items 3,4,5,9,10,11,12)

Verdict: PASS WITH FIXES. Static shots cannot prove sticky, hover or click behaviour; those need a live check.

| Item | Issue | Level | Exact fix |
|---|---|---|---|
| 3 Ways we work | 1280: about 300px of empty space under the list; 390: descriptions cut mid-word ("national...", "ope...") | SHOULD | Remove the empty block (min-height or grid stretch); show full text at 390 or add a "Read more" link |
| 3 Ways we work | Sticky removal only proven by code, not by shot | SHOULD | Add a scroll screenshot at 1280 proving the heading stays put, or a live check |
| 4 Latest jobs | Done: 6 large cards, each with a photo, 2-up at 1280, 1-up at 390 | PASS | none |
| 4 Latest jobs | "Dated from our own..." floats right of the heading at 1280, looks detached | NIT | Align the note under the heading |
| 5 Brands | Shot shows logo grid only; "Photos coming" state and per-brand photos not shown. 13 brands still have no photos | MUST (owner goal: images for every brand) | Add photos for the 13 brands, or keep the placeholder and state that it is not done |
| 5 Brands | 1280 section heading hidden under the sticky header in capture | NIT | Retake shot with scroll-margin-top on the section |
| 9 What you can count on | Done: 6 cards with icons, 3 dashed placeholders tagged "wording pending" | PASS | none |
| 9 What you can count on | "Safety" heading below it sits disconnected, tags floating right | SHOULD | Put Safety inside or directly under the grid with the same width |
| 10 Where to meet us | Done: map and "Open in Google Maps" next to address at 1280 | PASS | none |
| 10 Where to meet us | Address repeated 3 times (block, big band, footer) | SHOULD | Drop the big band address line or the block copy |
| 10 Where to meet us | "Jobs on this site" header wraps letter-by-letter at 390 | MUST (cramped at 390) | Widen column or shorten to "Jobs" |
| 11 Open roles | Roles list not sticky by code; static shot shows normal flow, no proof of drift | SHOULD | Live scroll check at 1280 and 390 |
| 11 Open roles | Role photos are keyword stand-ins; e.g. "Lead Commercial Electrician" shows a metal building | SHOULD | Use matching photos or label them as placeholders |
| 12 Clickable images | Each card is one link with Apply; click not visible in shot | SHOULD | Live click test: image click preselects role and opens form |
| 12 Clickable images | 390 role thumbnails are tiny (about 60px) | NIT | Give thumbnails at least 96px at 390 |
| All 390 | Fixed bottom bar (Emergency, Service, Bid, Apply) sits on top of footer in capture | SHOULD | Add bottom padding to footer equal to bar height |
