# Ideas to help nmboc.com work even harder

*Put together by Alex Mishtuk on my own time, using only the public website and free testing tools.
Just ideas, no pressure. Happy to help with any of them.*

The site that went live this year looks sharp: real photos of our crews and projects, a strong wall of
national brands we work for, and a 13-month warranty that none of the dozen competitor sites I looked at even
mention. The ideas below are not a redesign. They are additions and tune-ups to the site we already have,
and most can be done inside it by whoever looks after it.

For each idea: **what I noticed**, **what to do**, **why it matters**, and **how big a job it is**.

## At a glance

| # | Idea | Why it matters | Size of job |
|---|---|---|---|
| 1 | "Request Service" and "24/7 Emergency" at the top of every page | Clients with a problem reach us faster | Small to medium |
| 2 | Make pages load faster on phones | Some pages take up to 18 seconds on a phone test | Small to medium |
| 3 | Careers in the main menu, with open jobs | Helps hire technicians | Small to medium |
| 4 | Titles and descriptions for Google | Better showing in search results | Small |
| 5 | Labels on logos and photos | Search engines and screen readers can read them | Small |
| 6 | Easier to use on a phone | Zoom works, page stops jumping while loading | Small |
| 7 | Proof that big clients look for | Helps pass vendor approval at national chains | Larger (needs our info) |
| 8 | Small touches | Fewer mixed-up details | Small |

## 1. "Request Service" and "24/7 Emergency" at the top of every page

**What I noticed.** Our 24/7 emergency response is one of the strongest things we offer, but it is only
mentioned on the Capabilities page. The homepage's main button is "Request a Consultation", which is meant for
new clients planning a project. A store manager with a flooded bathroom or a broken front door has to hunt for
the service email at the bottom of the page.

**What to do.**
- Put a tap-to-call "24/7 Emergency" phone number and a "Request Service" button in the top bar of every page.
- "Request Service" opens a short form: brand, store number, store address, contact name and phone, type of
  problem, how urgent it is, and an optional photo. It goes straight to service@ and the person gets an
  automatic "we got it" reply.
- For true emergencies, the page says "call now" first and the form second.
- One line for clients who use work-order systems like ServiceChannel: "Already have a work order? Add its
  number here."

**Why it matters.** Service is repeat business. When something breaks, the vendor who is easiest to reach
gets the call. Of 12 competitor sites I studied, only one makes this easy, so it would set us apart. It also
puts the details the service team needs (store number, address, photo) in front of them from the first message.

**How big a job.** Small to medium: the site already has a form tool, so this is one new form, one new page
and a button.

## 2. Make pages load faster on phones

**What I noticed.** I ran Google's free speed test (Lighthouse) on four pages. Scores are out of 100:

| Page | Phone speed score | Time until the main picture or text shows on a phone | Page size |
|---|---|---|---|
| Home | 69 | about 7 seconds | 1.4 MB |
| Gallery | 60 | about 18 seconds | 51 MB |
| Contact | 62 | about 18 seconds | 3.1 MB |
| Capabilities | 69 | about 11 seconds | 1.6 MB |

(The test imitates a phone on a slower mobile connection, so real times are often shorter, but the ranking
of slow pages holds. On a desktop computer the same pages take 1.5 to 3 seconds.)

Most of the weight is photos saved much larger than they appear. One example: the 25th-anniversary logo is
about 3 MB and over 13,000 pixels wide, but it shows on screen at about 480 pixels wide. The Gallery loads all
of its photos at once, including some twice.

**What to do.**
- Resize the anniversary logo (a few minutes).
- Add an image-shrinking plugin (ShortPixel or Imagify are common) so every photo is saved at a sensible size
  automatically.
- Set the Gallery to load photos as you scroll ("lazy loading") and remove the duplicates.

**Why it matters.** Facility and construction managers often look us up on a phone, in a store or on a job
site, sometimes on weak signal. Most people leave a page that takes more than a few seconds. Google also
ranks faster sites higher. The Gallery is our best proof of quality, so it should be the fastest page to see,
not the slowest.

**How big a job.** Small to medium. No design changes, the pages just get lighter.

## 3. Careers in the main menu, with open jobs

**What I noticed.** Careers is a short paragraph at the bottom of the Contact page asking people to email a
resume. There is no list of open jobs. Our past job ads (for example on Indeed) offered good pay and benefits,
but they expire and disappear.

**What to do.**
- Add "Careers" to the main menu with its own page.
- List open roles (for example Service Technician, Carpenter, Superintendent), each with: pay range,
  schedule, how much travel, benefits, and a quick way to apply from a phone.
- Add the small bit of hidden code Google uses to show jobs in its free job search.

**Why it matters.** Good technicians are hard to find and they mostly job-hunt on their phones. A clear
careers page with pay and benefits up front gets more and better applicants, and Google job search is free
advertising that doesn't expire. 10 of the 12 competitors have Careers in their menu. Some states we work in
(New Jersey and Maryland) now require pay ranges in job ads, so listing them also keeps us on the right side
of that (worth confirming with HR).

**How big a job.** Small to medium: one page, plus a short template for each job.

## 4. Titles and descriptions for Google

**What I noticed.** When Google shows our pages, it has no short description to use, so it picks random text.
Page titles read like "Home - NMBOC" or "Contact - NMBOC". Google's own test gives our pages 92 out of 100 for
search basics, and the missing descriptions are the main thing holding that back. There is also a leftover
WordPress test page (`/sample-page/`) that Google can still find.

**What to do.**
- Give every page a clear title and a one-sentence description. Example: *"Retail Build-Outs and National
  Facility Maintenance | NMBOC, Ivyland PA"*.
- Delete the leftover sample page.

**Why it matters.** The title and description are what people read in Google before deciding to click.
A clear one ("retail build-outs", "24/7 facility maintenance") brings the right visitors.

**How big a job.** Small. A few minutes per page in the SEO plugin the site already has (Yoast).

## 5. Labels on logos and photos

**What I noticed.** Most images have no text description (called "alt text"). On the homepage, 29 of 34
images have none, and none of the Gallery's photos do. One logo is mislabeled: the TJ Maxx logo is tagged
"Club Champion Logo".

**What to do.** Add the brand name to each logo (for example "TJ Maxx") and a short caption to each project
photo (for example "Ross remodel, Philadelphia, PA").

**Why it matters.** Google can't see pictures; it reads these labels, so labelled photos can show up in image
searches. People who use screen readers hear them too. Captions also turn the Gallery from "nice photos" into
a record of real jobs for real brands.

**How big a job.** Small, but a bit repetitive.

## 6. Easier to use on a phone

**What I noticed.**
- Pinch-to-zoom is turned off on every page, so people can't enlarge small text. This also counts as an
  accessibility failure under the standard guidelines (WCAG).
- On the homepage, the page shifts around while it loads, so a visitor can tap the wrong thing.
- Google's accessibility test scores our pages 74 to 88 out of 100 on phones. Common causes: the logo link has
  no label, and some headings are out of order.

**What to do.** Turn zoom back on (one setting), give images and the logo fixed sizes so the page doesn't
jump, add the missing labels, and tidy the heading order.

**Why it matters.** It makes the site comfortable to use for everyone, including older visitors and anyone
with poor eyesight, and it avoids accessibility complaints.

**How big a job.** Small.

## 7. Proof that big clients look for

**What I noticed.** Before a national chain or landlord adds a new contractor, their facilities and
purchasing teams check certain things. Our site doesn't answer them yet:
- **Where we work:** which states, and where we cover nationally.
- **How fast we respond:** for example emergency response times.
- **Paperwork:** insurance certificate (COI), W-9, licenses by state, safety record.
- **Real examples:** project stories and quotes from clients.
- **Numbers:** stores built or serviced, states, years in business.

**What to do.** Over time, add:
- a short "Service Area and Response" section,
- a "Vendor Documents" page where clients can request our onboarding packet,
- 3 to 6 short project stories (brand, location, what we did, how long it took, photos), with client
  permission,
- a strip of real numbers on the homepage.

**Why it matters.** The logo wall gets attention. These details help us get approved and stay chosen. Most
competitors show at least some of this, and only commitments we can really keep should go on the site.

**How big a job.** Larger, because it needs real information and permission from inside the company. Best
done a piece at a time.

## 8. Small touches

- **Fax number:** 888-242-6100 appears on the Contact page with no label. If it's the fax, label it, so no one
  calls it by mistake. Write all phone numbers the same way.
- **LinkedIn:** add a link in the footer. 10 of the 12 competitors have one, and business clients check it.
- **Industries page:** it lists eight industries as headings with no text under them. One sentence each
  would help, and "Ground-Up Commercial Construction" is a service rather than an industry.
- **Company facts online:** some business directories list us as founded in 1991 and at older addresses,
  while our site says 2001. One fact sheet would let someone correct those listings.
- **Typo** on the About page: "operations successful project delivery".

## Suggested order

1. **This week:** titles and descriptions, delete the sample page, resize the anniversary logo, turn zoom
   back on, label the fax, fix the TJ Maxx label, LinkedIn link. About an hour or two in total.
2. **This month:** Request Service and Emergency buttons with the short form, the Careers page, the image
   plugin and Gallery speed-up, labels on logos and photos.
3. **This quarter:** service area and response, vendor documents, project stories and numbers.

Happy to help with any of these, or to go into more detail on one of them.
