# Peer scorecard: nmboc.com against 10 comparable sites

**Correction 2026-11-25 (fact-check v5, `docs/review/factcheck-v5.md`):** the read-from-page columns overcounted.
True counts: 24/7 line on home 4 of 10 (Chain Store, RMS, T&J, RMM), Careers in the main menu 7 of 10 (9 of 10 link it
from the homepage), zoom allowed 8 of 10 (Retail Fix It has a second viewport tag with user-scalable=no), and RMM
says "100% guaranteed" (no warranty period). Use these numbers, not the table below where they differ.

Date: 2026-11-25. Read-only, public pages only. Extends `competitors.md` (features seen) and `client-platforms.md` section 3 (smaller peers) with numbers measured the same way on every site.

## Method

- One script, `.work/peer-score.mjs` (Node 24, no packages, gitignored). Raw output: `.work/peer-score.json`. A small second script, `.work/peer-phone.mjs`, checks whether a phone number sits in the top of the page. Page copies are in `.work/html-peers/`.
- For each site: the home page, then the contact and careers pages only if the home page links to them. Images on home: HEAD requests for `Content-Length`, first 60 only. At most 1 request per second per site, normal Chrome User-Agent, no forms, no logins.
- Headers read from the home response. TLS 1.3 by `openssl s_client -tls1_3`. DMARC and SPF through Cloudflare DNS-over-HTTPS.
- "Measured" columns are exact. "Read" columns come from regex on the page text and links, then corrected by eye against the page copy and the two earlier research files. They are floors: a feature shown only by JavaScript, an image or a popup can be missed.
- Peers (10): A F Alber, Plescia, Rycon, MYCON, T&J Companies, Chain Store Maintenance, Gallant, Retail Fix It, Retail Maintenance Specialists, Retail Maintenance Management. Dropped as too big or off-target: ServiceChannel, ABM, Lessen, CoolSys, Vixxo, Branch. No candidate was blocked, so the reserves (Poettker, James J. Kenney, Greystone) were measured but are not scored. Rycon and Plescia are larger than NMBOC; the rest are about its size or smaller.
- Image bytes are a floor (some images answer HEAD without a size, and only 60 are counted). Missing alt counts an empty `alt=""` as missing, which overstates sites that mark decorative images on purpose.

## Scorecard A: measured

| Site | Home HTML | Images / MB | Missing alt | Meta desc | Title has service or place | Zoom | JSON-LD business type | Security headers (of 5) | TLS 1.3 | DMARC | SPF |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **NMBOC** | 150 KB | 34 / 5.8 | 29 of 34 (85%) | No | No ("Home - NMBOC") | Blocked | No (Organization only) | 0 | Yes | reject | Yes |
| A F Alber | 24 KB | 18 / 1.0 | 0 | Yes | Service | OK | GeneralContractor | 4 (HSTS, XFO, nosniff, Referrer) | Yes | p=none | Yes |
| Plescia | 472 KB | 46 / 20.8 | 0 | Yes | Service and place | OK | GeneralContractor, LocalBusiness | 0 | Yes | no record | Yes |
| Rycon | 401 KB | 122 / 3.2 | 1 (1%) | Yes | Service | OK | HomeAndConstructionBusiness | 1 (nosniff) | Yes | quarantine | Yes |
| MYCON | 68 KB | 14 / 4.8 | 10 of 14 (71%) | No | No | Blocked | None | 0 | Yes | quarantine | Yes |
| T&J Companies | 332 KB | 73 / 2.9 | 1 (1%) | Yes | Service | OK | LocalBusiness | 3 (HSTS, CSP, Referrer) | Yes | reject | Yes |
| Chain Store Maint. | 589 KB | 12 / 0.2 | 7 of 12 (58%) | Yes | No (name only) | OK | None (WebSite) | 2 (HSTS, nosniff) | Yes | reject | Yes |
| Gallant | 543 KB | 159 / 1.4 | 3 (2%) | Yes | Service | OK | None (Organization) | 1 (nosniff) | Yes | quarantine | Yes |
| Retail Fix It | 498 KB | 51 / 3.0 | 44 of 51 (86%) | No | No (name only) | OK | None (Organization) | 1 (nosniff) | Yes | quarantine | Yes |
| Retail Maint. Specialists | 160 KB | 31 / 1.9 | 29 of 31 (94%) | Yes | Service | OK | None (WebSite) | 0 | Yes | p=none | Yes |
| Retail Maint. Mgmt | 75 KB | 19 / 1.8 | 18 of 19 (95%) | No | Service | OK | None | 0 | Yes | p=none | Yes |

Notes: NMBOC's viewport tag is `maximum-scale=1.0, user-scalable=0`, which stops pinch zoom. Gallant has 159 images, 60 sized. NMBOC's DMARC is the strongest setting (`reject`), better than most peers.

## Scorecard B: read from the page (Y = seen, - = not seen, regex plus eye)

| Site | Phone in header | 24/7 or emergency on home | Service request path | Work-order platform named | Service area | Response time | Careers in nav | Jobs with pay | Case studies | Named testimonials | Stats | Safety, insurance, licence | Warranty | Client logos |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **NMBOC** | Y | - | - | - | vague ("nationwide") | - | - (bottom of Contact only) | - | - (Gallery) | - | 25 years only | - | Y (13 months) | Y |
| A F Alber | - | - | - | - | Y (regions) | - | Y | - | Y | Y | Y | Y | - | Y |
| Plescia | - | - | - | - | Y (large page) | - | Y | - | Y | Y | Y | Y | - | Y |
| Rycon | - | Y | Y (service vs urgent forms) | - | Y (offices) | - | Y | - | Y | - | Y | Y | - | Y |
| MYCON | - | - | - | - | Y | - | Y | Y | Y | - | Y | Y | - | - |
| T&J Companies | Y | Y | Y | Y (6 named) | Y (9 states) | - | Y | - | Y (1) | Y (role titles) | Y | Y | - | Y |
| Chain Store Maint. | Y | Y | Y | - | Y (USA, Canada, PR) | - | Y | - | - | - | - | Y | - | Y |
| Gallant | Y | Y | - | - | Y | Y (4 hours) | Y | - | Y | Y | Y | Y | - | Y |
| Retail Fix It | - | Y | Y (own portal) | - | Y | - | Y | - | - | Y | - | Y | - | Y |
| Retail Maint. Specialists | Y | Y | - | - | Y (nationwide) | - | Y | - | - | Y (one) | Y | - | - | Y |
| Retail Maint. Mgmt | Y | Y | - | - | vague | - | - | - | - | - | - | - | - | Y |

Caveats: "Y" for safety is loose (the word safety, insured or licensed appears on home or contact). Pay is only counted when the careers page itself shows a dollar figure. Several "-" for testimonials, stats and case studies on Chain Store, Retail Fix It and Retail Maint. Mgmt could be hidden behind scripts.

## Where NMBOC leads / is level / is behind

Leads:
- DMARC `reject`: 8 of 10 peers are weaker (4 have p=none or no record, 4 quarantine). 2 are level (T&J, Chain Store).
- Warranty claim: 0 of 10 peers state one. NMBOC states 13 months.
- Home page weight: 7 of 10 peers have a heavier HTML file (median about 365 KB against NMBOC's 150 KB).

Level:
- TLS 1.3 and SPF: all 10 peers and NMBOC have both.
- Phone in the header: 5 of 10 peers do, NMBOC does.
- Client logos: 9 of 10 peers, NMBOC too.
- Security headers: 4 peers also have none; NMBOC has none.

Behind:
- Zoom: 9 of 10 peers allow pinch zoom; NMBOC blocks it (an accessibility failure, WCAG 1.4.4).
- Meta description: 7 of 10 peers have one; NMBOC has none.
- Title with service or place: 7 of 10 say what the company does; NMBOC's is "Home - NMBOC".
- Alt text: 7 of 10 peers miss less than NMBOC (85%); 5 of them miss 2% or less.
- Image weight: 9 of 10 peers send fewer image bytes (NMBOC 5.8 MB; the median peer is about 2 MB; only Plescia is larger).
- Business schema (GeneralContractor, LocalBusiness): 4 of 10 peers; NMBOC has Organization only.
- Security headers: 6 of 10 peers send at least one (A F Alber 4, T&J 3, Chain Store 2); NMBOC sends none.
- 24/7 or emergency on the home page: 7 of 10 peers. NMBOC: none.
- A separate service request path: 4 of 10 peers (Rycon, T&J, Chain Store, Retail Fix It). NMBOC: none.
- Careers link in the main nav: 9 of 10 peers. NMBOC: only at the bottom of Contact.
- Case studies: 6 of 10 peers. Named or role-titled testimonials: 6 of 10. Stats beyond years: 7 of 10. Safety or insurance information: 8 of 10. NMBOC has none of these on the pages read.

Nobody does (so no peer pressure either way): response time as a number (only Gallant), pay shown on a careers page (only MYCON), a coverage map, a work-order platform strip (only T&J).

## What this means for the proposal

Add or move up (cheap, and most peers already do them):
1. Allow pinch zoom and write a real meta description and page titles ("Retail build-outs and 24/7 facility maintenance, PA, NJ, MD, DE"). 9, 7 and 7 of 10 peers do these; each is a few minutes in WordPress.
2. Careers link in the main nav: 9 of 10 peers have it. Raise it in the order of work. A careers page that shows pay would put NMBOC ahead of 9 of 10 for hiring.
3. Alt text on the 29 unlabeled images, and compress the 5.8 MB of home images (modern formats, lazy loading). Most peers are well under that.
4. Emergency line and Request Service on the home page: 7 of 10 peers show a 24/7 line, but only 4 give a separate request path. The Request Service idea stays first; the gap is real but not empty, so do it well (Rycon's two-form split, T&J's platform line).
5. A stats strip with real numbers and a safety or insurance block: 7 and 8 of 10 peers. Keep them in the plan, gated on true figures from NMBOC.
6. Testimonials and one case study: 6 of 10 peers. Keep, with client permission, behind the items above.
7. Add business schema (GeneralContractor with address, phone, hours) and basic security headers (HSTS first, then nosniff and Referrer-Policy): 4 and 6 of 10 peers. Low rank, one-time setup, helps directories and search.

Keep as differentiators (few or no peers do them): the warranty claim (0 of 10), naming ServiceChannel and Corrigo (1 of 10, only after the owner confirms), a stated response time (1 of 10; keep optional and honest, never fixed tiers), pay on job posts (1 of 10), and a plain-text "Where we work" page (no peer has a map).

Drop from the list: any item about TLS, SPF or DMARC. NMBOC is already level or ahead on all three, so there is nothing to fix. A coverage map stays out; peers show text lists only.

Sources: the peer home pages, fetched 2026-11-25 (afalber.com, plescia-cd.com, ryconinc.com, mycon.com, tandjcompanies.com, chainstore.com, egallant.com, retailfixit.com, retailmsc.com, rmmservices.com, nmboc.com); Cloudflare DNS-over-HTTPS for DMARC and SPF.
