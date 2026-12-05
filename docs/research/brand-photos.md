# Brand photos: NMBOC's own photos per brand

Searched 2026-12-04. Public sources only: nmboc.com uploads (saved page copies in .work/html), NMBOC's public Instagram `@nmboc_` (profile grid plus post pages, signed-in Chrome of the owner, no forms, no contact). Originals live in `downloads/media/brands/<brand-slug>/` (gitignored). Wiring: `demo/tools/brand-photos.mjs` writes the variants and tags `demo/data/media.json` (`brand`, `finish`); `brand-work.json` `extras` feeds the brand viewer and the "More <brand> photos" section on brand pages.

## Already on the site before this pass (no new work needed)
- Jobs with brand (job-meta.json, 13 jobs from Instagram): Burlington 2, Ross 5, HomeGoods 2, Marshalls 2, Sierra 1, plus an unbranded restaurant job. These give the five brand pages.
- Gallery photos from nmboc.com that show a brand's store: comp-ulta (Ulta Beauty), comp-homesense (HomeSense), comp-burlington (Burlington). Now tagged with `brand`, so the viewer and (for Burlington) the brand page show them.

## Added
| Brand | Photo | Source | Brand evidence | Town | Stage | Why |
|---|---|---|---|---|---|---|
| Ulta Beauty | `brand-ulta-storefront` (2016x1512), `downloads/media/brands/ulta-beauty/ulta-beauty-storefront-2022-nmboc-gallery.jpg` | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Ulta-5.25.22-1.jpg (nmboc.com gallery, file name "Completed-Projects-Ulta") | "ULTA BEAUTY" sign and "opening soon" banner visible | not stated | finished (store about to open, 2022) | clean full storefront, sign install done, no face as subject |

## Looked at and rejected
- HomeGoods storefront (nmboc.com `Completed-Projects-Homegoods-5.25.22-1.jpg`, sign visible): only 480x640. Upscaled with realesrgan-x4plus: the reflection of the sign on a car hood turned to garbled text (artefact), and parked cars fill the lower half. Not used. Original and x4 kept in `downloads/media/brands/homegoods/`.
- Ross Somers Point NJ front (`Front-of-Ross-Somers-Point-NJ-scaled.jpg`): blank facade, boarded door, no sign; brand rests on file name only. Not used.
- Capriotti's, Yardbird, Greene Turtle, McCafferty, Troy Hills (nmboc.com gallery): not logo-wall brands. Downloaded to `downloads/media/brands/_unsorted/` only, not used.
- Club Champion, Springhouse PA (Instagram DVgeTb4jsMz, Mar 2026): both slides are NMBOC-made collages or before/after text graphics (skip rule). TJ Maxx Langhorne PA (DVeGEbkjoYV): text collage with a person in one panel. Skipped. Their 640 px news covers stay as news items.

## Brands with nothing usable found yet
Advance Auto Parts, Allied, CAVA, Chipotle, dd's DISCOUNTS, Federal Realty, Five Below, Hallmark, Harbor Freight, Kimco Realty, Metro Commercial, Michaels, Paramount Realty, Petco, Pretium, Starbucks, TJ Maxx (only the collages above), Verizon, Wilder, Club Champion.

## Not yet searched (resume here)
- Instagram older posts, May 2021 to Apr 2023, about 70 post codes from the profile grid; captions were being read (about 45 of them) when the pass paused. One brand hit: CUyDiu1FLHz, Burlington, Bristol CT, "nearing the end of a tenant fit out" (Oct 2021). Burlington already has plenty, so low priority. The rest need their captions read and the full-size photos fetched.
- Instagram posts Dec 2025 to Nov 2026: all project posts already used as jobs; Ross Lake Grove open (DVtm3BHDlON) and Ross Lake Grove start (DR4_QKdDpBa) are only 640 px news covers and one low-res photo.
- Facebook page and LinkedIn posts: not reached.
- Method note: Chrome allows one blob download per tab (open a fresh tab per image; file lands in V:\Downloads as `brandpic-*`); the post page also shows "more posts" images, take only the slide(s) with the post's own date. Instagram CDN URLs cannot be printed by the tool (blocked as query-string data).

## Pages
No brand without a job reached 3 photos (Ulta 2, HomeSense 1), so no new brand page. The page rule is unchanged (a brand needs a confirmed job); a brand without a page shows its gallery photos in the viewer.

## Pass 2 (2026-12-04): stopped, no new photos
- Logged-out Instagram post pages answer, but only with a 640 px square crop of one image (CUyDiu1FLHz: Burlington Bristol CT, no usable full-size URL). The profile page served without login lists no post codes, so the ~70 older codes (only in the owner's signed-in Chrome grid, not saved to disk) cannot be rebuilt by curl. A request to Instagram's profile-info API endpoint was blocked by the permission classifier and not retried.
- Resume: re-collect the post codes from the signed-in profile grid into a file (one code per line), then curl each post page (og:image, 5 s apart). Facebook and LinkedIn not tried (login walls).
