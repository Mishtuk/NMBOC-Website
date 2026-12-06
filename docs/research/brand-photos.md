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

## Pass 3 (2026-12-05): nmboc.com gallery re-read, five more brands
Re-read the saved gallery page (.work/html/gallery.html): 21 `Completed-Projects-*`, Middletown and Troy Hills images were never downloaded. Fetched read-only, one GET every 10 s, into `downloads/media/brands/_candidates/` (gitignored), looked at all of them on a contact sheet.

| Brand | Photo (`media.json` slug) | Source file on nmboc.com | Stage | Town | Notes |
|---|---|---|---|---|---|
| Michaels | `brand-michaels-storefront` (2560x1920) | Completed-Projects-4-scaled.jpeg | finished | not stated | red sign, clean front |
| Michaels | `brand-michaels-brick` (2048x1365) | Completed-Projects-Middletown-Strip-Mall-5.25.22-5.jpg | finished (2022) | Middletown, PA (file name "Middletown Strip Mall", same project as `comp-strip-center`) | brick pad, sign lit |
| TJ Maxx | `brand-tjmaxx-storefront` (2560x1920) | Completed-Projects-9-scaled.jpeg | finished | not stated | red sign, clean front |
| CAVA | `brand-cava-storefront` (2560x1920) | Completed-Projects-IMG_0582-scaled.jpeg | finished | not stated | sign on brick, side angle |
| Petco | `brand-petco-storefront` (2230x1920, AI-upscaled) | Completed-Projects-Troy-Hills-5.25.22-2.jpg, only 640x480 | in progress (fence, scaffolding at the piers) | not stated ("Troy Hills" is only in the file name) | Real-ESRGAN x4plus, sign text and logo came out clean; cropped 330 px off the left to drop a neighbour's partial sign. Master in `downloads/media/brands/petco/*-x4.png` |

Viewer after this pass: Burlington 3 cards (2 jobs + gallery), Ross 5, HomeGoods 2, Marshalls 2, Sierra 1, Ulta Beauty 2, Michaels 2, HomeSense 1, TJ Maxx 1, CAVA 1, Petco 1 (in progress). The viewer shows at most 6 cards, finished stores first, then in-progress work; a loose photo is its own card captioned from `store-names.json` (store, town).

Rejected in this pass: Burlington close-up of the sign only (IMG_1050; Burlington already has 3 cards), Ikko, Meemom's, Bed Bath & Beyond, Livoti's, Olympia / E. Famous / dressbarn strip, Hair Cuttery strip, Kiko strip (not logo-wall brands or tenant signs too small to read), Main Line Health (not a logo-wall brand), 2026 scaffold storefront with a phone watermark and no brand (20260504_162655), news cover of TJ Maxx Nottingham (NMBOC text collage), Ross Lake Grove open cover (video frame with a crowd).

## Brands with nothing usable found yet (empty state: logo, brand site link, one honest line)
Advance Auto Parts, Allied, Chipotle, dd's DISCOUNTS, Federal Realty, Five Below, Hallmark, Harbor Freight, Kimco Realty, Metro Commercial, Paramount Realty, Pretium, Starbucks, Verizon, Wilder, Club Champion (collages only). HomeGoods and Marshalls have job photos but no clean storefront shot (HomeGoods storefront 480x640 rejected above).

## Not yet searched (superseded by Pass 5 for Instagram; Facebook and LinkedIn still open)
- Instagram older posts, May 2021 to Apr 2023, about 70 post codes from the profile grid; captions were being read (about 45 of them) when the pass paused. One brand hit: CUyDiu1FLHz, Burlington, Bristol CT, "nearing the end of a tenant fit out" (Oct 2021). Burlington already has plenty, so low priority. The rest need their captions read and the full-size photos fetched.
- Instagram posts Dec 2025 to Nov 2026: all project posts already used as jobs; Ross Lake Grove open (DVtm3BHDlON) and Ross Lake Grove start (DR4_QKdDpBa) are only 640 px news covers and one low-res photo.
- Facebook page and LinkedIn posts: not reached.
- Method note: Chrome allows one blob download per tab (open a fresh tab per image; file lands in V:\Downloads as `brandpic-*`); the post page also shows "more posts" images, take only the slide(s) with the post's own date. Instagram CDN URLs cannot be printed by the tool (blocked as query-string data).

## Pages
No brand without a job reached 3 photos (Ulta 2, HomeSense 1), so no new brand page. The page rule is unchanged (a brand needs a confirmed job); a brand without a page shows its gallery photos in the viewer.

## Pass 2 (2026-12-04): stopped, no new photos
- Logged-out Instagram post pages answer, but only with a 640 px square crop of one image (CUyDiu1FLHz: Burlington Bristol CT, no usable full-size URL). The profile page served without login lists no post codes, so the ~70 older codes (only in the owner's signed-in Chrome grid, not saved to disk) cannot be rebuilt by curl. A request to Instagram's profile-info API endpoint was blocked by the permission classifier and not retried.
- Resume: re-collect the post codes from the signed-in profile grid into a file (one code per line), then curl each post page (og:image, 5 s apart). Facebook and LinkedIn not tried (login walls).

## Pass 3: Instagram
Not retried. The older post codes (about 70) exist only in the owner's signed-in grid, and logged-out post pages give a 640 px crop. No login, no private API, no owner browser used. Resume only with a saved list of post codes.

## Pass 4 (2026-12-05): paused before any photo was fetched
Owner approved the signed-in Chrome for @nmboc_. Opened my own tab on the profile grid and tried to collect all post codes by auto-scrolling in one JavaScript call; the call timed out after 45 s (page busy), so no codes were read, no post opened, no image saved. `media.json` and the build are untouched. Own tab closed; the owner's four Instagram tabs were not touched.
Next steps: scroll the grid in short steps (a few scrolls per JS call, keep a `window.__codes` set, save the codes to a file), then read each older post's caption (May 2021 to Apr 2023), and fetch qualifying slides for the empty brands listed above (method note in "Not yet searched"). Last post code reached: none.

## Pass 5 (2026-12-05): Instagram grid read, 7 photos added
Own tab in the owner's signed-in Chrome, read-only. Scrolled the grid in short steps: 341 posts (Oct 2019 to 4 Dec 2026); code list with dates in `downloads/media/brands/_instagram-codes.txt` (gitignored). Read all 341 captions (post pages fetched one at a time, about 2 s apart, caption from the page meta), searched for the empty brands, then saved every slide of the hits (one zip download per fresh tab, 1440 px originals, no upscale needed).

| Brand | Post | Town | Photos used | Stage |
|---|---|---|---|---|
| Five Below | CyTLsP5Mf8r (Oct 2023, "latest completion") | Staten Island, NY | storefront with grand-opening banner, inside with New and Now wall (camera date stamp cropped off) | finished |
| Five Below | CgIR60aM2Y0 (Jul 2022) | Gaithersburg, MD | slides 3 and 4: wall graphics and fixtures going in | in progress |
| dd's DISCOUNTS | Cq6XG6hLoWR (Apr 2023, "future home of DD's Discounts") | Cheltenham, PA | sheathed entrance canopy, empty floor with new flooring | in progress |
| Starbucks | CscGU-mLaQG (May 2023, demolition of a former bank) | Galloway, NJ | slide 1, gutted space | in progress |

Brand evidence for dd's and Starbucks rests on NMBOC's own caption (no sign yet in the photos); Five Below shows its signs. Rejected: Five Below Gaithersburg slides 1 and 2 (bare floors, no brand), Starbucks slide 2 (worker in frame), Five Below Staten Island slide 3 (bare shell, stamp), CKhkIdSLa6W Five Below Andorra Philadelphia facade (Jan 2021, only 720 px wide and neighbours' tenant signs), CVOeqYwF3Xv Five Below Willow Grove start (not fetched, a start post), Club Champion DVgeTb4jsMz (collages, as before), Federal Realty DXhnXsqjsMG (Touch-a-Truck, people), Marshalls restroom CK2XMuwo8cg (not a storefront). HomeGoods and Marshalls posts in the grid (DYAbw0Plpnv, DYAf112Fjth, DYXjtisjmeU, Db8iyGVI5G0) are already jobs; no new clean storefront shot found.
Still missing (no caption in all 341 names them): Advance Auto Parts, Allied, Chipotle, Federal Realty (only the truck day), Hallmark, Harbor Freight, Kimco Realty (only a small sign in the Five Below photo), Metro Commercial, Paramount Realty, Pretium, Verizon, Wilder, Club Champion (collages only). Instagram is done; Facebook and LinkedIn remain unsearched.

## Pass 6 (Facebook/LinkedIn, 2026-12-05)
Read-only, signed-in Chrome, one new tab (closed). No new brand photos saved.

| Brand | Source / post | Date | Caption | Verdict |
|---|---|---|---|---|
| Club Champion | LinkedIn urn:li:activity:7435341828415201281 | ~Mar 2026 | "Just wrapped this project up for Club Champion in Springhouse, PA" | 2 slides at 800x800 (feed size); same post as Instagram DVgeTb4jsMz, already rejected as collage/before-after graphics. Not saved. |
| Federal Realty | LinkedIn urn:li:activity:7453514673225678849 | ~May 2026 | "supported Federal Realty ... Take Your Kid to Work Day ... Touch-a-Truck", Wynnewood Shopping Center, PA | Event with NMBOC trucks and children, not a store job. Rejected. |

- Other 12 brands: no post text on LinkedIn (68 posts, Jan 2026 to Dec 2026, company page `national-maintenance-&-build-out-company`) names them.
- Facebook page (profile.php?id=100050520895835, 551 followers): scrolled back to Nov 2025; the feed is mostly birthday posts and mirrors Instagram project posts (Ocean City, Sunnyside, etc.). My text capture caught mostly comments, so post bodies were not fully read; no brand name from the list was seen. Facebook name search ("nmboc Chipotle") returns only unrelated posts. Older than Nov 2025 not scanned.
- Goal B: IG DdFGCxtpA7m is a single-image post (no slides). Its image is 1440x754 (wide "Join Us ... Flag Raising Ceremony" flyer, 9/11/2026), saved as `downloads/media/news/DdFGCxtpA7m_1.jpg`. No 25th-anniversary logo is visible in this image, so it is a wider alternative cover, not a logo-complete one.
