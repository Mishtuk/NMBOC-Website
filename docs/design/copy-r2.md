# Copy for refine-2 (W5 copy prep)

Exact strings for the coder, per `docs/design/refine-2.md` sections 7.1-7.4, 8.1-8.3 and the jury-r2 "Notes for the coder". Paste verbatim. US English, sentence case, no "The ..." headings, no staff names in news, no claim NMBOC has not made publicly. Facts come from `docs/research/` (news-posts.md, recent-work-2.md, social-posts.md), `COPY.md`, the current `demo/public/*.html` and `demo/public/data/*.json`. Section 11 is the fact-check table. Apostrophes render as typographic (the site already uses `&rsquo;`); the strings below use plain ones.

Counts: 55 news items, 9 flags (see end).

## 1. Home "News from NMBOC" (7.1 row 6)
| Slot | String |
|---|---|
| h2 | News from NMBOC |
| sec-lede | Recent posts from NMBOC's own Instagram. |
| Type tags (mono) | Project · Event · Team · Holiday · Hiring |
| Card link, non-Project | See the post |
| Card link, Project with a job | See the job photos |
| Visually hidden suffix (external) | (opens in a new tab) |
| Link under the cards (arrow-link) | All news |

Card text is `title` (h3) then `text` (one line) from `data/news.json`. Project items with `job: null` use "See the post".

## 2. `data/news.json`
55 items, newest first, last 12 months (2025-12-05 to 2026-11-30). Rules applied:
- Birthday posts are **grouped by calendar month** into one "Team birthdays" item (call 6): date and URL are the month's latest birthday post in the source; no names, no counts (the source is a sample, so a count would be unsafe). Months with no birthday post in the source have no item.
- Owners, superintendents and staff are never named. Posts that name them are described by role only.
- `url` is copied from the source. No item has `url: null`.
- Project `job` slugs exist in `jobs.json`. Six project items have `job: null` (no job on this site): Middletown, Barnes & Noble, Club Champion, TJ Maxx Langhorne, Andorra and TJ Maxx Nottingham.
- Same-date order: the project item comes before the birthday item on 2026-11-25, so the Home strip shows ICSC, Thanksgiving, Burlington.

```json
[
  {
    "date": "2026-11-30",
    "type": "event",
    "title": "Two weeks to ICSC New York",
    "text": "A look ahead to ICSC New York.",
    "url": "https://www.instagram.com/nmboc_/p/DgF7LO3JeL7/",
    "job": null
  },
  {
    "date": "2026-11-26",
    "type": "holiday",
    "title": "Thanksgiving thanks",
    "text": "Thanks to our team, clients and partners.",
    "url": "https://www.instagram.com/nmboc_/p/DgOYHO-pxA2/",
    "job": null
  },
  {
    "date": "2026-11-25",
    "type": "project",
    "title": "Burlington project in Columbia, MD",
    "text": "Work is moving along at our Burlington project in Columbia, MD.",
    "url": "https://www.instagram.com/nmboc_/p/DgLGJ1Pm9fr/",
    "job": "anchor-columbia-md"
  },
  {
    "date": "2026-11-25",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/DgKscZpo5ZL/",
    "job": null
  },
  {
    "date": "2026-11-23",
    "type": "event",
    "title": "ICSC New York: Your Big Box Retail Specialist",
    "text": "Posts ahead of ICSC New York, under the line Your Big Box Retail Specialist.",
    "url": "https://www.instagram.com/nmboc_/p/DgF6pb9pn4i/",
    "job": null
  },
  {
    "date": "2026-11-11",
    "type": "holiday",
    "title": "Veterans Day",
    "text": "NMBOC marked Veterans Day.",
    "url": "https://www.instagram.com/nmboc_/p/DfmoGiIJj4e/",
    "job": null
  },
  {
    "date": "2026-11-10",
    "type": "project",
    "title": "Retail project in Middletown, PA",
    "text": "Flooring and ceiling tile work on a retail project in Middletown, PA.",
    "url": "https://www.instagram.com/nmboc_/p/Dfks_K-I4ab/",
    "job": null
  },
  {
    "date": "2026-10-31",
    "type": "holiday",
    "title": "Halloween",
    "text": "NMBOC shared a Halloween graphic.",
    "url": "https://www.instagram.com/nmboc_/p/DfLaZDpJ1xf/",
    "job": null
  },
  {
    "date": "2026-10-26",
    "type": "project",
    "title": "Ross project in Howell, NJ",
    "text": "Construction is ongoing at Ross in Howell, NJ.",
    "url": "https://www.instagram.com/nmboc_/p/De9y6WlI4_O/",
    "job": "anchor-howell-nj"
  },
  {
    "date": "2026-10-23",
    "type": "project",
    "title": "Sierra in Bridgeville, PA is open",
    "text": "NMBOC has wrapped up construction at Sierra in Bridgeville, PA. The store is now open.",
    "url": "https://www.instagram.com/nmboc_/p/De2ACsjG0D_/",
    "job": "anchor-bridgeville-pa"
  },
  {
    "date": "2026-10-18",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/DejsuDmJxHF/",
    "job": null
  },
  {
    "date": "2026-10-15",
    "type": "holiday",
    "title": "Thanks to our owners on National Boss's Day",
    "text": "A National Boss's Day thank-you to NMBOC's owners.",
    "url": "https://www.instagram.com/nmboc_/p/DehsqOzp2yv/",
    "job": null
  },
  {
    "date": "2026-10-01",
    "type": "event",
    "title": "B. Blair Golf Outing",
    "text": "NMBOC was proud to attend the B. Blair Golf Outing.",
    "url": "https://www.instagram.com/nmboc_/p/Dd9wIvBo8bc/",
    "job": null
  },
  {
    "date": "2026-09-27",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/Ddrky5oJg07/",
    "job": null
  },
  {
    "date": "2026-09-24",
    "type": "event",
    "title": "ICSC Retail Forward Philadelphia",
    "text": "A note for people heading to ICSC Retail Forward Philadelphia.",
    "url": "https://www.instagram.com/nmboc_/p/DdrPTFVO3lM/",
    "job": null
  },
  {
    "date": "2026-09-24",
    "type": "project",
    "title": "Sierra project in Bridgeville, PA",
    "text": "The Sierra project in Bridgeville, PA is moving forward as planned.",
    "url": "https://www.instagram.com/nmboc_/p/DdrLHODDpui/",
    "job": "anchor-bridgeville-pa"
  },
  {
    "date": "2026-09-22",
    "type": "project",
    "title": "Ross project in Sunnyside, NY",
    "text": "Our Ross project in Sunnyside, NY is making steady progress.",
    "url": "https://www.instagram.com/nmboc_/p/DdmHVWOjsfH/",
    "job": "anchor-sunnyside-ny"
  },
  {
    "date": "2026-09-12",
    "type": "event",
    "title": "9/11 flag raising recap and 25 years",
    "text": "Recap of the 9/11 Flag Raising Ceremony, which also marked 25 years for NMBOC.",
    "url": "https://www.instagram.com/nmboc_/p/DdMv3wzo_AC/",
    "job": null
  },
  {
    "date": "2026-09-11",
    "type": "event",
    "title": "9/11 ceremony and our 25th anniversary",
    "text": "The 9/11 ceremony will also mark NMBOC's 25th Anniversary.",
    "url": "https://www.instagram.com/nmboc_/p/DdFGCxtpA7m/",
    "job": null
  },
  {
    "date": "2026-08-26",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/Dcgk9H4OmKW/",
    "job": null
  },
  {
    "date": "2026-08-19",
    "type": "event",
    "title": "Neighbors invited to our 9/11 ceremony",
    "text": "NMBOC invites neighbors and the community to join its 9/11 ceremony.",
    "url": "https://www.instagram.com/nmboc_/p/DcOUyGAOMuc/",
    "job": null
  },
  {
    "date": "2026-08-12",
    "type": "project",
    "title": "HomeGoods project in Bridgeville, PA",
    "text": "Construction is progressing at the HomeGoods project in Bridgeville, PA.",
    "url": "https://www.instagram.com/nmboc_/p/Db8iyGVI5G0/",
    "job": "anchor-bridgeville-pa-2"
  },
  {
    "date": "2026-08-06",
    "type": "event",
    "title": "National Night Out, Northampton Township",
    "text": "Thanks to everyone who visited NMBOC at Northampton Township's National Night Out.",
    "url": "https://www.instagram.com/nmboc_/p/DbtZ2vZnXCR/",
    "job": null
  },
  {
    "date": "2026-07-23",
    "type": "hiring",
    "title": "We're hiring: Construction Coordinator",
    "text": "NMBOC posted an opening for a Construction Coordinator.",
    "url": "https://www.instagram.com/nmboc_/p/DbJcoDGJZAD/",
    "job": null
  },
  {
    "date": "2026-07-23",
    "type": "hiring",
    "title": "We're hiring: Project Manager",
    "text": "NMBOC posted an opening for a Project Manager.",
    "url": "https://www.instagram.com/nmboc_/p/DbJcZSnpRO2/",
    "job": null
  },
  {
    "date": "2026-06-30",
    "type": "event",
    "title": "Flags for veterans with Northampton Township police",
    "text": "A NMBOC superintendent joined the Northampton Township Police Department to place 660 flags for veterans.",
    "url": "https://www.instagram.com/nmboc_/p/DaN5iXKDlX6/",
    "job": null
  },
  {
    "date": "2026-06-29",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/DaK5dyWuUc-/",
    "job": null
  },
  {
    "date": "2026-06-24",
    "type": "project",
    "title": "Burlington store complete in Montgomery Village, MD",
    "text": "The Burlington store in Montgomery Village, MD is complete and ready for its grand opening.",
    "url": "https://www.instagram.com/nmboc_/p/DZ-gFRpjujp/",
    "job": "anchor-montgomery-village-md"
  },
  {
    "date": "2026-06-19",
    "type": "project",
    "title": "Ross project in Parsippany, NJ",
    "text": "The Ross project in Parsippany, NJ continues to move forward on schedule.",
    "url": "https://www.instagram.com/nmboc_/p/DZxfRYIjqUQ/",
    "job": "anchor-parsippany-nj"
  },
  {
    "date": "2026-06-17",
    "type": "project",
    "title": "Ross project in Sunnyside, NY",
    "text": "Progress continues at our Ross project in Sunnyside, NY.",
    "url": "https://www.instagram.com/nmboc_/p/DZspIleHfEL/",
    "job": "anchor-sunnyside-ny"
  },
  {
    "date": "2026-06-13",
    "type": "team",
    "title": "6th Annual Fishing Trip",
    "text": "NMBOC's 6th Annual Fishing Trip, aboard the Miss Avalon in Avalon, NJ.",
    "url": "https://www.instagram.com/nmboc_/p/DZi1vtaDjZp/",
    "job": null
  },
  {
    "date": "2026-05-28",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/DY42WltjnlW/",
    "job": null
  },
  {
    "date": "2026-05-27",
    "type": "project",
    "title": "Ross project in Somers Point, NJ",
    "text": "Work at Ross in Somers Point, NJ is taking shape across all phases of the project.",
    "url": "https://www.instagram.com/nmboc_/p/DY2iStZFht7/",
    "job": "anchor-somers-point-nj"
  },
  {
    "date": "2026-05-25",
    "type": "holiday",
    "title": "Memorial Day",
    "text": "A Memorial Day message of gratitude.",
    "url": "https://www.instagram.com/nmboc_/p/DYw6Lc3Fpz7/",
    "job": null
  },
  {
    "date": "2026-05-21",
    "type": "event",
    "title": "Thank you, ICSC 2026 Las Vegas",
    "text": "Thanks from NMBOC after ICSC 2026 in Las Vegas, Booth 151Y.",
    "url": "https://www.instagram.com/nmboc_/p/DYm0u8XFo-L/",
    "job": null
  },
  {
    "date": "2026-05-15",
    "type": "project",
    "title": "Marshalls project in Buffalo, NY",
    "text": "Work is moving forward at the Marshalls project in Buffalo, NY, while the store stays open.",
    "url": "https://www.instagram.com/nmboc_/p/DYXjtisjmeU/",
    "job": "anchor-buffalo-ny"
  },
  {
    "date": "2026-05-12",
    "type": "event",
    "title": "Heading to ICSC 2026 Las Vegas",
    "text": "NMBOC is heading to ICSC 2026 Las Vegas.",
    "url": "https://www.instagram.com/nmboc_/p/DYPtCQ9DhHq/",
    "job": null
  },
  {
    "date": "2026-05-08",
    "type": "project",
    "title": "Ross project in Somers Point, NJ",
    "text": "Work is underway at the Somers Point Ross location.",
    "url": "https://www.instagram.com/nmboc_/p/DYGW6FMDFR_/",
    "job": "anchor-somers-point-nj"
  },
  {
    "date": "2026-05-06",
    "type": "project",
    "title": "HomeGoods project kicks off in Brick, NJ",
    "text": "Officially kicking off our HomeGoods project in Brick, NJ.",
    "url": "https://www.instagram.com/nmboc_/p/DYAf112Fjth/",
    "job": "anchor-brick-nj"
  },
  {
    "date": "2026-05-06",
    "type": "project",
    "title": "Finished Marshalls store in Cheektowaga, NY",
    "text": "Proud to deliver a finished Marshalls location in Cheektowaga, NY.",
    "url": "https://www.instagram.com/nmboc_/p/DYAbw0Plpnv/",
    "job": "anchor-cheektowaga-ny"
  },
  {
    "date": "2026-05-04",
    "type": "holiday",
    "title": "International Firefighters Day",
    "text": "NMBOC recognized firefighters for their bravery, sacrifice and commitment.",
    "url": "https://www.instagram.com/nmboc_/p/DX7YmzViYv_/",
    "job": null
  },
  {
    "date": "2026-04-29",
    "type": "project",
    "title": "Ocean City, NJ project update",
    "text": "NMBOC has completed the latest phase of its Ocean City, NJ project.",
    "url": "https://www.instagram.com/nmboc_/p/DXucAlrDvYG/",
    "job": "restaurant-ocean-city-nj"
  },
  {
    "date": "2026-04-24",
    "type": "event",
    "title": "Take Your Kid to Work Day, with Federal Realty",
    "text": "Touch-a-Truck with Federal Realty at Wynnewood Shopping Center.",
    "url": "https://www.instagram.com/nmboc_/p/DXhnXsqjsMG/",
    "job": null
  },
  {
    "date": "2026-04-18",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/DXRriIVDpWn/",
    "job": null
  },
  {
    "date": "2026-03-26",
    "type": "project",
    "title": "Barnes & Noble at Noble Town Center",
    "text": "Project update: Barnes & Noble at Noble Town Center in Jenkintown, PA.",
    "url": "https://www.instagram.com/nmboc_/p/DWW-oBeleDZ/",
    "job": null
  },
  {
    "date": "2026-03-10",
    "type": "project",
    "title": "New Ross store opens in Lake Grove, NY",
    "text": "Welcome to the new Ross Dress for Less store in Lake Grove, NY, with thanks to our superintendent.",
    "url": "https://www.instagram.com/nmboc_/p/DVtm3BHDlON/",
    "job": "anchor-lake-grove-ny"
  },
  {
    "date": "2026-03-05",
    "type": "project",
    "title": "Club Champion project in Springhouse, PA",
    "text": "Just wrapped up a project for Club Champion in Springhouse, PA.",
    "url": "https://www.instagram.com/nmboc_/p/DVgeTb4jsMz/",
    "job": null
  },
  {
    "date": "2026-03-04",
    "type": "project",
    "title": "TJ Maxx remodel in Langhorne, PA",
    "text": "Week 3 highlights of our TJ Maxx remodel project in Langhorne, PA.",
    "url": "https://www.instagram.com/nmboc_/p/DVeGEbkjoYV/",
    "job": null
  },
  {
    "date": "2026-02-18",
    "type": "project",
    "title": "Andorra Shopping Center in Philadelphia, PA",
    "text": "Project completed at Andorra Shopping Center in Philadelphia, PA.",
    "url": "https://www.instagram.com/nmboc_/p/DU6BTD3DnYL/",
    "job": null
  },
  {
    "date": "2026-01-29",
    "type": "event",
    "title": "2026 Vendor Appreciation Night",
    "text": "Thanks to everyone who came out for an evening of fun and relaxation.",
    "url": "https://www.instagram.com/nmboc_/p/DUHegthjDeB/",
    "job": null
  },
  {
    "date": "2026-01-28",
    "type": "project",
    "title": "TJ Maxx remodel in Nottingham, MD",
    "text": "New project: a TJ Maxx remodel in Nottingham, MD.",
    "url": "https://www.instagram.com/nmboc_/p/DUEaFHpDnTY/",
    "job": null
  },
  {
    "date": "2026-01-24",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/DT6Hv2iDl-x/",
    "job": null
  },
  {
    "date": "2026-01-20",
    "type": "event",
    "title": "First event of our 25th anniversary year",
    "text": "The first company event of NMBOC's 25th anniversary year, at Lucky Strike in Feasterville.",
    "url": "https://www.instagram.com/nmboc_/p/DTwRmmyDFnS/",
    "job": null
  },
  {
    "date": "2025-12-25",
    "type": "team",
    "title": "Team birthdays",
    "text": "Birthday wishes to NMBOC team members.",
    "url": "https://www.instagram.com/nmboc_/p/DSsi8GCDpH0/",
    "job": null
  },
  {
    "date": "2025-12-05",
    "type": "project",
    "title": "Ross project in Lake Grove, NY",
    "text": "We are officially underway at our newest Ross project in Lake Grove, NY.",
    "url": "https://www.instagram.com/nmboc_/p/DR4_QKdDpBa/",
    "job": "anchor-lake-grove-ny"
  }
]
```

## 3. News page (`news.html`, 7.2)
| Slot | String |
|---|---|
| h1 | News |
| lede | Project updates, events and team news, from NMBOC's own Instagram posts. |
| Month h2 (mono) | November 2026 (month name and year; one per month with items) |
| Row link | See the post (Project with job: See the job photos) |
| Empty state (`.pg-empty`) | No posts to show yet. |

The lede is the text already on the built `news.html`.

## 4. About leadership stand-ins (7.3 row 3, call 13)
The site already has all eight names, titles and lines (`demo/public/about.html`, same as COPY.md:242). Card = initials in the frame, caption, h3 name, mono title, one line. Frame is decorative (`aria-hidden="true"`); the name carries the meaning.

Frame caption (every card, mono): **Photo to come**

| Initials | h3 | Title (mono) | One line |
|---|---|---|---|
| JF | John Folz | President | Leads corporate strategy, national client partnerships and operational oversight. |
| SF | Stephen Folz | Vice President | Oversees estimating, operational management and large-scale project execution. |
| BF | Brian Folz | VP of Service Operations | Leads nationwide facility maintenance programs and multi-site service delivery. |
| LF | Leslie Folz | CFO | Oversees financial management, budgeting and fiscal controls. |
| SD | Scott Duretz | Director of Operations | Supports daily operations and successful project delivery across internal teams and field operations. |
| BM | Bill McCabe | Project Manager | Oversees complex multi-location construction programs. |
| JK | Joe Kornsey | Project Manager | Provides field leadership and project execution oversight. |
| TM | Tom McQuiggan | Project Manager | Manages open-store remodels and ADA compliance upgrades. |

Change from the built page: McCabe's line drops the word "retail" (the built page and COPY.md say "multi-location retail construction programs"; nmboc.com says "multi-location construction programs"). Update COPY.md:242 and about.html to match (FLAG 1).

## 5. About Safety (7.3 row 5b)
| Slot | String |
|---|---|
| h2 | Safety |
| Line under h2 | Safety records and credentials will be listed here once NMBOC confirms them. |
| Card h3-size text (all three, `--muted`) | To confirm with NMBOC |

| Card label (mono) | One line |
|---|---|
| Safety record (EMR) | Experience modification rate from the insurer's letter. |
| Certifications | Certifications and licenses NMBOC holds, shown with its own paperwork. |
| Crew training | Training the crew has completed, from NMBOC's own records. |

`features.html`, "Facts to confirm with NMBOC", three added items (same style as the existing ruled list):
- Safety record (EMR), from the insurer's letter
- Certifications and licenses held
- Crew training records

No numbers, badges or logos on any of them.

## 6. About "Where we work" and "Retail we serve"
| Slot | String |
|---|---|
| Link under the map (arrow-link) | See our headquarters in 3D |
| Link target | /tour.html?building=D |
| Table column heads | State · Jobs on this site · Towns |
| `<caption>` | Jobs with photos on this site, not a full count. We work nationwide. |
| Existing HQ photo caption (keep) | Headquarters · Ivyland, PA |

Table rows (from `jobs.json`, sorted by count then name):
| State | Jobs on this site | Towns |
|---|---|---|
| NJ | 5 | Howell, Parsippany, Somers Point, Brick, Ocean City |
| NY | 4 | Sunnyside, Buffalo, Cheektowaga, Lake Grove |
| MD | 2 | Columbia, Montgomery Village |
| PA | 2 | Bridgeville |

Retail we serve, the six existing terms, unchanged and in this order (about.html, COPY.md:244):
1. Big box retail
2. National retail chains
3. Grocery and specialty retail
4. Restaurant chains on retail pads
5. Shopping-center pad buildings
6. Retail property management portfolios

Note (FLAG 2): nmboc.com's own tiles read differently (research online-presence-2.md:118: "Restaurants and Hospitality", "Property Management Portfolios", and others). Terms 4 to 6 are our reworded versions, kept as the spec says; the owner should confirm them.

## 7. About visuals: captions and alt (7.3 row 2)
Statement slideshow (4:5 loop, finished stores, P6 bank):
| Slot | String |
|---|---|
| Visible caption (mono, optional) | Finished stores |
| Slideshow group label (aria-label) | Finished stores |
| Each slide alt | The photo's own `alt` in `photos.json`, unchanged. All 22 phase-6 photos (`comp-*` and `job-*-p6-*`) have a scene description and none names a person. |

Example slide alts (photos.json): `comp-ulta` "Completed Ulta Beauty storefront with orange awnings"; `job-anchor-bridgeville-pa-p6-2` "Checkout area of a finished store with an orange feature wall and stocked shelves"; `job-anchor-cheektowaga-ny-p6-3` "Wide aisle with clothing racks and a wood-look floor".

No caption claims a client or date. Leadership frames: no alt (decorative), caption "Photo to come".

## 8. HQ note and labels (8.1-8.3)
Already in `demo/public/data/tour.json` (building D `note`, `ui.bandHq`); confirmed, no change needed.
| Slot | String |
|---|---|
| One-line note (stepper hidden, HQ selected) | Our headquarters in Ivyland, PA. A stylized model, not a plan of the building. |
| Home band line (existing `ui.bandHq`) | Ivyland HQ · as built. Pick a phase to see a store built. |
| Picker label (visible) | Ivyland HQ |
| Picker aria-label | Ivyland headquarters |
| Legend (mono) | Building |
| Canvas aria-label (`canvasLabel` + name) | 3D model of the Ivyland HQ |
| Other three picker labels | Anchor · Strip center · Pad |
| Their aria-labels | Anchor store · Strip-center store · Pad building |

The note says "stylized" and "not a plan", so it does not imply an exact model. It adds no address, orientation or detail. "as built" in the band line means the building as it stands, not a build history.

## 9. Home "What do you need today?" (7.1 row 8)
| Slot | String |
|---|---|
| Mono label | Start here |
| h2 (existing) | What do you need today? |

Chips (targets fixed by the spec):
| # | Label | Target |
|---|---|---|
| 1 | Store emergency, call now | tel:+18883406900 (visually hidden suffix: ", 888-340-6900") |
| 2 | Something is broken | /request-service.html#form |
| 3 | Plan a remodel or build-out | /request-a-bid.html#form |
| 4 | New store or pad building | /commercial-construction.html |
| 5 | Maintenance for many stores | /facility-maintenance.html |
| 6 | Looking for work | /careers.html#apply |

Only chip 1 changed from the spec ("Store emergency right now"): "call now" says what the tap does. Optional, when the chips sit away from the Home emergency line: add the existing line "Fire, gas smell or someone hurt? Call 911 first." (plain text, no link).

Cards:
| Card | h3 | One line | Button |
|---|---|---|---|
| service | Something needs fixing | Emergency line answered 24/7. | Request service |
| bid | Planning a project | Remodels, build-outs and new stores for national brands. | Request a bid |
| apply | Looking for work | Applying takes about 2 minutes on a phone. | Apply |

The apply line is existing COPY.md:73 word for word. The service and bid lines are the spec's wording and are not word for word in COPY.md; they are supported (see check table). Word-for-word alternatives from COPY.md: service "Or call 888-340-6900, answered 24/7 for emergencies." (the phone line, so it would repeat); bid "Remodels, tenant improvements and interior build-outs for national brands, done with as little disruption to the store as we can." (long for a card).

Phone line under the cards (existing, COPY.md:74): Or call 888-340-6900, answered 24/7 for emergencies.

## 10. Careers (7.4)
"Before you apply" block (mono label **Before you apply**), three lines:
1. Applying takes about 2 minutes on a phone.
2. We don't ask for your Social Security number, date of birth or pay history.
3. Questions · employment@nmboc.com (mailto:employment@nmboc.com; COPY.md:253 word for word)

No caption under the sticky apply photo (the text block is the caption area); slideshow group label: People at work.

Images (alt = photos.json, unchanged):
| Slug | Alt |
|---|---|
| team-field-measure | Field worker in a hard hat and hi-vis vest measuring a metal track |
| build-shelving-install | Worker on a platform installing fixtures above shelves |
| maint-cabinet-repair | Technician in an NMBOC shirt repairing a cabinet on a tile floor |
| build-ceiling-work | Worker on a scissor lift finishing a ceiling in a store |
| maint-stair-rail | Technician in a hi-vis NMBOC shirt repairing a stair ramp edge |
| maint-restroom-repair | Technician in an NMBOC shirt working under a restroom sink |
| maint-window-glass | Worker on a ladder servicing a storefront window |

Careers top image: slideshow group label "People at work"; slide alts as in the table (bank: team-field-measure, build-shelving-install, maint-cabinet-repair, build-ceiling-work, maint-stair-rail). Apply photo: same group label; bank maint-stair-rail, maint-restroom-repair, build-shelving-install, maint-window-glass, build-ceiling-work.

## 11. Fact-check
Source key: NP = docs/research/news-posts.md, SP = docs/research/social-posts.md, RW = docs/research/recent-work-2.md. "OK" = the string is a word-for-word piece of a source quote (checked by script). "reworded from source" = same fact, shorter or in NMBOC's third person; no added fact. Every URL was matched to a source line and every date to its source row (script, no mismatches); every `job` slug exists in `jobs.json`; no item holds a staff name or a number absent from the source.

### 11a. News items
| Date | Title | text | Source file:line | Verdict |
|---|---|---|---|---|
| 2026-11-30 | Two weeks to ICSC New York | A look ahead to ICSC New York. | news-posts.md:7 | reworded from source |
| 2026-11-26 | Thanksgiving thanks | Thanks to our team, clients and partners. | news-posts.md:8 | reworded from source |
| 2026-11-25 | Burlington project in Columbia, MD | Work is moving along at our Burlington project in Columbia, MD. | social-posts.md:16, recent-work-2.md:8 | OK |
| 2026-11-25 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:9 | reworded from source; month group, latest post |
| 2026-11-23 | ICSC New York: Your Big Box Retail Specialist | Posts ahead of ICSC New York, under the line Your Big Box Retail Specialist. | news-posts.md:10 | reworded from source; first of two posts |
| 2026-11-11 | Veterans Day | NMBOC marked Veterans Day. | news-posts.md:13 | reworded from source |
| 2026-11-10 | Retail project in Middletown, PA | Flooring and ceiling tile work on a retail project in Middletown, PA. | social-posts.md:17, social-posts.md:56 | reworded from source |
| 2026-10-31 | Halloween | NMBOC shared a Halloween graphic. | news-posts.md:26 | reworded from source; caption not read |
| 2026-10-26 | Ross project in Howell, NJ | Construction is ongoing at Ross in Howell, NJ. | social-posts.md:18, recent-work-2.md:9 | OK |
| 2026-10-23 | Sierra in Bridgeville, PA is open | NMBOC has wrapped up construction at Sierra in Bridgeville, PA. The store is now open. | social-posts.md:19, recent-work-2.md:10 | reworded from source |
| 2026-10-18 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:27 | reworded from source; month group, latest post |
| 2026-10-15 | Thanks to our owners on National Boss's Day | A National Boss's Day thank-you to NMBOC's owners. | news-posts.md:28 | reworded from source; owners not named |
| 2026-10-01 | B. Blair Golf Outing | NMBOC was proud to attend the B. Blair Golf Outing. | news-posts.md:33 | OK |
| 2026-09-27 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:34 | reworded from source; month group, latest post |
| 2026-09-24 | ICSC Retail Forward Philadelphia | A note for people heading to ICSC Retail Forward Philadelphia. | news-posts.md:36 | reworded from source |
| 2026-09-24 | Sierra project in Bridgeville, PA | The Sierra project in Bridgeville, PA is moving forward as planned. | social-posts.md:20, social-posts.md:56 | OK |
| 2026-09-22 | Ross project in Sunnyside, NY | Our Ross project in Sunnyside, NY is making steady progress. | social-posts.md:21, recent-work-2.md:12 | OK |
| 2026-09-12 | 9/11 flag raising recap and 25 years | Recap of the 9/11 Flag Raising Ceremony, which also marked 25 years for NMBOC. | news-posts.md:38 | reworded from source |
| 2026-09-11 | 9/11 ceremony and our 25th anniversary | The 9/11 ceremony will also mark NMBOC's 25th Anniversary. | news-posts.md:39 | reworded from source |
| 2026-08-26 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:40 | reworded from source; month group, latest post |
| 2026-08-19 | Neighbors invited to our 9/11 ceremony | NMBOC invites neighbors and the community to join its 9/11 ceremony. | news-posts.md:43 | reworded from source |
| 2026-08-12 | HomeGoods project in Bridgeville, PA | Construction is progressing at the HomeGoods project in Bridgeville, PA. | social-posts.md:22, recent-work-2.md:11 | OK |
| 2026-08-06 | National Night Out, Northampton Township | Thanks to everyone who visited NMBOC at Northampton Township's National Night Out. | news-posts.md:44 | reworded from source |
| 2026-07-23 | We're hiring: Construction Coordinator | NMBOC posted an opening for a Construction Coordinator. | news-posts.md:46 | reworded from source |
| 2026-07-23 | We're hiring: Project Manager | NMBOC posted an opening for a Project Manager. | news-posts.md:47 | reworded from source |
| 2026-06-30 | Flags for veterans with Northampton Township police | A NMBOC superintendent joined the Northampton Township Police Department to place 660 flags for veterans. | news-posts.md:48 | reworded from source; superintendent not named |
| 2026-06-29 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:49 | reworded from source; month group, latest post |
| 2026-06-24 | Burlington store complete in Montgomery Village, MD | The Burlington store in Montgomery Village, MD is complete and ready for its grand opening. | social-posts.md:23, recent-work-2.md:13 | reworded from source; caption says PA; site uses MD |
| 2026-06-19 | Ross project in Parsippany, NJ | The Ross project in Parsippany, NJ continues to move forward on schedule. | social-posts.md:24, social-posts.md:56 | OK |
| 2026-06-17 | Ross project in Sunnyside, NY | Progress continues at our Ross project in Sunnyside, NY. | social-posts.md:25, recent-work-2.md:12 | OK |
| 2026-06-13 | 6th Annual Fishing Trip | NMBOC's 6th Annual Fishing Trip, aboard the Miss Avalon in Avalon, NJ. | news-posts.md:51 | reworded from source |
| 2026-05-28 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:55 | reworded from source; month group, latest post |
| 2026-05-27 | Ross project in Somers Point, NJ | Work at Ross in Somers Point, NJ is taking shape across all phases of the project. | social-posts.md:26, social-posts.md:56 | reworded from source |
| 2026-05-25 | Memorial Day | A Memorial Day message of gratitude. | news-posts.md:57 | reworded from source |
| 2026-05-21 | Thank you, ICSC 2026 Las Vegas | Thanks from NMBOC after ICSC 2026 in Las Vegas, Booth 151Y. | news-posts.md:58 | reworded from source |
| 2026-05-15 | Marshalls project in Buffalo, NY | Work is moving forward at the Marshalls project in Buffalo, NY, while the store stays open. | social-posts.md:27, recent-work-2.md:15 | reworded from source |
| 2026-05-12 | Heading to ICSC 2026 Las Vegas | NMBOC is heading to ICSC 2026 Las Vegas. | news-posts.md:60 | OK |
| 2026-05-08 | Ross project in Somers Point, NJ | Work is underway at the Somers Point Ross location. | social-posts.md:28, recent-work-2.md:16 | OK |
| 2026-05-06 | HomeGoods project kicks off in Brick, NJ | Officially kicking off our HomeGoods project in Brick, NJ. | social-posts.md:29, recent-work-2.md:17 | OK |
| 2026-05-06 | Finished Marshalls store in Cheektowaga, NY | Proud to deliver a finished Marshalls location in Cheektowaga, NY. | social-posts.md:30, recent-work-2.md:18 | OK |
| 2026-05-04 | International Firefighters Day | NMBOC recognized firefighters for their bravery, sacrifice and commitment. | news-posts.md:61 | reworded from source |
| 2026-04-29 | Ocean City, NJ project update | NMBOC has completed the latest phase of its Ocean City, NJ project. | social-posts.md:31, recent-work-2.md:19 | reworded from source; brand not named in caption |
| 2026-04-24 | Take Your Kid to Work Day, with Federal Realty | Touch-a-Truck with Federal Realty at Wynnewood Shopping Center. | news-posts.md:62 | OK |
| 2026-04-18 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:63 | reworded from source; month group, latest post |
| 2026-03-26 | Barnes & Noble at Noble Town Center | Project update: Barnes & Noble at Noble Town Center in Jenkintown, PA. | social-posts.md:32, social-posts.md:56 | reworded from source |
| 2026-03-10 | New Ross store opens in Lake Grove, NY | Welcome to the new Ross Dress for Less store in Lake Grove, NY, with thanks to our superintendent. | news-posts.md:66, recent-work-2.md:77 | reworded from source; superintendent not named |
| 2026-03-05 | Club Champion project in Springhouse, PA | Just wrapped up a project for Club Champion in Springhouse, PA. | social-posts.md:33, recent-work-2.md:29 | reworded from source |
| 2026-03-04 | TJ Maxx remodel in Langhorne, PA | Week 3 highlights of our TJ Maxx remodel project in Langhorne, PA. | social-posts.md:34, recent-work-2.md:30 | reworded from source |
| 2026-02-18 | Andorra Shopping Center in Philadelphia, PA | Project completed at Andorra Shopping Center in Philadelphia, PA. | social-posts.md:35, social-posts.md:56 | reworded from source |
| 2026-01-29 | 2026 Vendor Appreciation Night | Thanks to everyone who came out for an evening of fun and relaxation. | news-posts.md:67 | reworded from source |
| 2026-01-28 | TJ Maxx remodel in Nottingham, MD | New project: a TJ Maxx remodel in Nottingham, MD. | social-posts.md:36, recent-work-2.md:32 | reworded from source |
| 2026-01-24 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:68 | reworded from source; month group, latest post |
| 2026-01-20 | First event of our 25th anniversary year | The first company event of NMBOC's 25th anniversary year, at Lucky Strike in Feasterville. | news-posts.md:71 | reworded from source |
| 2025-12-25 | Team birthdays | Birthday wishes to NMBOC team members. | news-posts.md:76 | reworded from source; month group, latest post |
| 2025-12-05 | Ross project in Lake Grove, NY | We are officially underway at our newest Ross project in Lake Grove, NY. | social-posts.md:37, recent-work-2.md:20 | OK; Dec 2025 |

Notes on 11a: all dates are the source's. SP shows project dates without a year ("Nov 25 2026" ... "Dec 5 2025"); the table header says Dec 2025 to Nov 2026, so the year is read from it (FLAG 3). The title "ICSC New York: Your Big Box Retail Specialist" quotes NMBOC's own line (NP:10). Birthday group items point at one post each; the month may hold more birthday posts than the source lists (FLAG 4).

### 11b. Other strings
| Item | String | Source file:line | Verdict |
|---|---|---|---|
| News lede | Project updates, events and team news, from NMBOC's own Instagram posts. | demo/public/news.html:95 | OK (existing) |
| Home sec-lede | Recent posts from NMBOC's own Instagram. | NP:1 ("own Instagram") | reworded from source |
| Type tags, link texts, empty state | Project/Event/Team/Holiday/Hiring; See the post; See the job photos; All news; No posts to show yet. | refine-2.md:429, 7.1/7.2 | OK (spec); "See the job photos" and the empty state are new writer strings |
| Leadership names, titles | 8 cards | COPY.md:242; demo/public/about.html:121-128; online-presence-2.md:128 | OK |
| Leadership lines 1-4, 6-8 | as in section 4 | COPY.md:242; nmboc.com .work/html/about-nmboc.html (Oxford commas dropped) | OK / reworded from source |
| Leadership line, Scott Duretz | Supports daily operations and successful project delivery across internal teams and field operations. | COPY.md:242; source reads "Supports daily operations successful project delivery across internal teams and on-site field operations." | reworded from source (typo fixed, "on-site" dropped) |
| Leadership line, Bill McCabe | Oversees complex multi-location construction programs. | .work/html/about-nmboc.html; COPY.md:242 says "multi-location retail construction programs" | **FLAG 1** (COPY adds "retail"); use the source wording |
| Photo to come | Photo to come | refine-2.md 7.3 row 3 | OK (spec) |
| Safety h2 line | Safety records and credentials will be listed here once NMBOC confirms them. | online-presence-2.md:136 ("Not on the site: certifications, licences, insurance, EMR or safety stats") | OK (no claim; placeholder) |
| EMR line | Experience modification rate from the insurer's letter. | refine-2.md 7.3 row 5b; presence-and-buyers.md:58 | OK |
| Certifications line | Certifications and licenses NMBOC holds, shown with its own paperwork. | presence-and-buyers.md:88; online-presence-2.md:136 | OK (no claim) |
| Crew training line | Training the crew has completed, from NMBOC's own records. | presence-and-buyers.md:88 | OK (no claim) |
| features.html three items | see section 5 | COPY.md:293-296 list style | OK |
| Where we build caption | Jobs with photos on this site, not a full count. We work nationwide. | refine-2.md 7.3 row 6; COPY.md:245 ("Nationwide, across the United States") | OK |
| Where we build table | NJ 5 / NY 4 / MD 2 / PA 2 and towns | demo/public/data/jobs.json (13 jobs; PA: two Bridgeville jobs, one town) | OK (counted) |
| See our headquarters in 3D | See our headquarters in 3D | refine-2.md 7.3 row 6 | OK (spec) |
| Retail we serve, 6 terms | as section 6 | COPY.md:244; demo/public/about.html:144 | OK (existing); **FLAG 2** (reworded vs nmboc.com tiles, online-presence-2.md:118) |
| About slide caption and alt | Finished stores; photos.json alts | demo/public/data/photos.json | OK |
| HQ note | Our headquarters in Ivyland, PA. A stylized model, not a plan of the building. | demo/public/data/tour.json:144; refine-2.md:8.1 | OK (existing) |
| HQ band line | Ivyland HQ · as built. Pick a phase to see a store built. | demo/public/data/tour.json:7 | OK (existing) |
| HQ picker aria-label | Ivyland headquarters | refine-2.md 8.3 (gives labels only for the other three) | reworded (new writer string) |
| Start here chips 2-6 | as section 9 | refine-2.md:434 | OK (spec) |
| Chip 1 | Store emergency, call now | refine-2.md:434 says "Store emergency right now" | reworded from spec, same target; revert if the lead prefers |
| Card h3s | Something needs fixing; Planning a project; Looking for work | refine-2.md:434; demo/public/index.html:298-300 | OK (existing) |
| Card line, apply | Applying takes about 2 minutes on a phone. | COPY.md:73 | OK (existing) |
| Card line, service | Emergency line answered 24/7. | spec; COPY.md:205 ("888-340-6900 is our 24/7 emergency response line") | **FLAG 5** (not word for word in COPY.md; supported) |
| Card line, bid | Remodels, build-outs and new stores for national brands. | spec; COPY.md:66, 68 ("Remodels, tenant improvements and interior build-outs for national brands"; "New stores and pad buildings") | **FLAG 5** (same) |
| Buttons | Request service; Request a bid; Apply | demo/public/index.html:298-300; COPY.md:74 | OK (existing) |
| Phone line | Or call 888-340-6900, answered 24/7 for emergencies. | COPY.md:74; index.html:302 | OK (existing) |
| Before you apply, line 1 | Applying takes about 2 minutes on a phone. | COPY.md:73 | OK |
| Before you apply, line 2 | We don't ask for your Social Security number, date of birth or pay history. | COPY.md:267; careers.html:138 | OK |
| Before you apply, line 3 | Questions · employment@nmboc.com | COPY.md:253 | OK (word for word) |
| Careers alts | photos.json alts | demo/public/data/photos.json | OK |

### 11c. Flags
1. McCabe line: COPY.md and about.html add "retail" that nmboc.com does not have. Safer: "Oversees complex multi-location construction programs." (used above).
2. Retail we serve terms 4 to 6 are reworded versus nmboc.com's industry tiles. Safer: keep per spec and add "Retail we serve wording" to the facts-to-confirm list.
3. Project post dates come from SP, which gives month and day without a year in most rows. Year taken from the table header (Dec 2025 to Nov 2026).
4. Birthday items are grouped by month from a sampled list (Jan to Oct was sampled, not complete). The text states no count, so this is safe. Months Feb, Mar and Jul have no item.
5. The Home card lines for service and bid are the spec's wording, not verbatim COPY.md. Both are supported by COPY.md; verbatim fallbacks are given in section 9.
6. "Questions: employment@nmboc.com" is not verbatim COPY.md (ledger uses "Questions ·"). Same fact and same address.
7. Montgomery Village: the post says "PA"; jobs.json and recent-work-2.md say MD (likely a caption typo, RW:13). The item uses MD; resolved: Montgomery Village is in Montgomery County, MD; jobs.json agrees, no owner question.
8. Ocean City: the post names no brand. The item is titled by town only (RW:19; the "Landmark Cafe" link is an inference, not used).
9. Barnes & Noble and Club Champion are named as clients in public NMBOC posts but are not in the Home brand wall (27 names). Safer if the lead prefers: add them to the wall only with the owner's OK, or keep these two items link-only.
