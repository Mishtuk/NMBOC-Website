# Ideas to help nmboc.com work even harder

*Put together by Alex Mishtuk on my own time, using only the public website and free testing tools.
I've only been here a few weeks, so I'm sure there's context I'm missing. Tell me where I'm off.*

The site that went live this year looks sharp: real project photos, a strong wall of the national brands we
work for, and a 13-month warranty, which I didn't see on any of the competitor homepages I looked at. These
ideas are not a redesign. They are additions and tune-ups to the site we already have, and most can be done
inside it by whoever looks after it.

For each idea: **what I noticed**, **what to do**, **why it matters**, and **how big a job it is**.

## At a glance

| # | Idea | Why it matters | Size of job | When |
|---|---|---|---|---|
| 1 | "Request Service" and "24/7 Emergency" at the top of every page | Clients with a problem reach the right people faster | Small to medium | This month |
| 2 | Make pages load faster on phones | Some pages are slow on a phone test | Small to medium | Start this week |
| 3 | Careers in the main menu, with open jobs | Helps hire technicians | Small to medium | This month |
| 4 | Help Google (and everyone) read the site | Better search results, easier for all visitors | Small | This week |
| 5 | Easier to use on a phone | Zoom works, page stops jumping while loading | Small | This week |
| 6 | Proof that big clients look for | Helps with vendor approval at national chains | Larger, needs our info | Over the next few months |
| 7 | Small touches | Fewer mixed-up details | Small | This week |

The "this week" items together are a few hours of work. Sizes and times are my own estimates, not quotes.

## 1. "Request Service" and "24/7 Emergency" at the top of every page

**What I noticed.** 24/7 emergency response is one of the strongest things we offer, but the homepage
doesn't mention it; it's on the Capabilities page. The main number is in the header, which is good. The
homepage's main button, though, is "Request a Consultation", which is meant for new clients planning a
project. An existing client with a leak or a broken door could use a more direct "I need service" path.

**What to do.**
- Next to the phone number in the top bar, add a tap-to-call "24/7 Emergency" label and a "Request Service"
  button, on every page.
- "Request Service" opens a short form: brand, store number, store address, contact name and phone, type of
  problem, how urgent it is, and an optional photo. It goes to whichever email address the service team chooses, and the client gets an automatic
  "we got it" reply.
- For true emergencies, the page says "call now" first and the form second.
- One line for clients who use online work-order systems like ServiceChannel (the platforms many national
  chains use to send jobs to contractors): "Already have a work order? Add its
  number here," so nothing gets entered twice.

**Making it work.** The service team decides who watches these requests and how fast they're answered, and
the form is tested end to end before it goes live. The site already has a form tool, so no new software is
needed. I'm happy to draft the form questions and wording with the service team.

**Why it matters.** Service work is repeat business, and when something breaks the store calls whoever is
easiest to reach. Of the 12 competitor sites I studied, only one clearly separates "request service" from
"emergency", so this would help us stand out. It also gets the service team the store number, address and a
photo in the very first message.

**How big a job.** Small to medium: one form, one page and a button.

## 2. Make pages load faster on phones

**What I noticed.** I ran Lighthouse, Google's free website test, on four pages. It scores speed from 0 to
100, and 90 or above counts as good. The test imitates a phone on a slower mobile connection, so real-world
times are often shorter; on a desktop computer the same pages show in 1.5 to 3 seconds. The slow pages are
slow either way, just less so.

| Page | Phone speed score | Time until the main picture or text shows |
|---|---|---|
| Home | 69 | about 7 seconds |
| Gallery | 60 | about 18 seconds |
| Contact | 62 | about 18 seconds |
| Capabilities | 69 | about 11 seconds |

The main cause: photos are saved much bigger than they're shown. The Gallery page downloads about 51 MB, roughly 20 times the size of a typical web
page, and on the Contact page, large photos make up most of its size. One example: the 25th-anniversary
logo file is over 13,000 pixels wide (about 3 MB) but shows on screen about 480 pixels wide.

**What to do.**
- Resize the anniversary logo (a few minutes).
- Add an image-shrinking plugin (ShortPixel and Imagify are common; both have free or low-cost plans) so every
  photo, including the Contact page's, is saved at a sensible size automatically.
- Have the Gallery load photos as you scroll, and remove the photos that appear twice.

**Why it matters.** Facility and construction managers often look us up on a phone, in a store or on a job
site. People tend to give up on slow pages, and Google counts page speed as one of many factors in search
results. The Gallery is our best proof of quality, so it should be quick to see.

**How big a job.** Small to medium. Nothing about the design changes; the pages just get lighter.

## 3. Careers in the main menu, with open jobs

**What I noticed.** Careers is a short paragraph at the bottom of the Contact page asking people to email a
resume. There's no list of open jobs. Our past job ads on job boards described good pay and benefits, but
those ads expire.

**What to do.**
- Add "Careers" to the main menu, with its own page.
- List open roles (for example Service Technician, Carpenter, Superintendent), each with pay range, schedule,
  how much travel, benefits, and a quick way to apply from a phone.
- Add the small piece of behind-the-scenes code Google uses to show the jobs in its free job search.

**Why it matters.** Good technicians are hard to find, and many job-hunt on their phones. Clear pay and
benefits up front tends to bring more applicants, and Google's job search is free exposure. 10 of the 12
competitors I looked at link to a Careers page. New Jersey and Maryland have rules about including pay ranges
in job ads; HR can confirm what applies to us.

**How big a job.** Small to medium: one page plus a short template for each job.

## 4. Help Google (and everyone) read the site

**What I noticed.**
- When Google lists our pages, there's no short description written for it, so it picks text on its own.
  Titles read like "Home - NMBOC". Lighthouse scores our search basics 92 out of 100, and the missing
  descriptions are the main thing it flags.
- Most images have no text label ("alt text": a hidden description that Google and screen readers use).
  On the homepage 29 of 34 images have none, and the Gallery photos have none. One logo label also needs a quick
  update (TJ Maxx).
- A default WordPress page (`/sample-page/`) is still live and listed in the site map that Google reads.

**What to do.**
- Give every page a clear title and a one-sentence description. Example: *"Retail Build-Outs and National
  Facility Maintenance | NMBOC, Ivyland PA"*. This is done in Yoast, the SEO tool already installed (SEO means
  showing up well in search results).
- Label each logo with the brand name and each project photo with a short caption, like "Ross remodel,
  Philadelphia, PA".
- Delete the sample page.

**Why it matters.** The title and description are what people read on Google before deciding to click.
Labelled photos can show up in image searches, and captions turn the Gallery into a visible record of real
jobs for real brands.

**How big a job.** Small: a few minutes per page, and the labels are quick but repetitive.

## 5. Easier to use on a phone

**What I noticed.**
- Pinch-to-zoom is turned off on every page, so visitors can't enlarge small text. Accessibility guidelines
  count that as a failure.
- The homepage shifts around while it loads, so it's easy to tap the wrong thing.
- Lighthouse's accessibility score is 74 to 88 out of 100 on phones. The main causes are the zoom setting,
  a logo link with no label, and headings out of order.

**What to do.** Turn zoom back on (one setting), give images fixed sizes so the page doesn't jump, label the
logo link, and tidy the heading order.

**Why it matters.** It makes the site comfortable for everyone, including older visitors and people with
poor eyesight.

**How big a job.** Small.

## 6. Proof that big clients look for

**What I noticed.** Before a national chain or landlord adds a contractor, their facilities and purchasing
teams usually check a few things. Like many company sites, ours shows few of these so far:
- **Where we work:** which states, and how we cover national work.
- **How fast we respond:** for example emergency response times.
- **Paperwork:** insurance certificate (COI), W-9, licenses by state, safety record.
- **Real examples:** short project stories and quotes from clients.
- **Numbers:** stores built or serviced, states, years in business.

**What to do.** A piece at a time:
- a short "Service Area and Response" section,
- a "Vendor Documents" page where clients can request our onboarding packet,
- 3 to 6 short project stories (brand, location, what we did, how long it took, photos), with client
  permission,
- a strip of real numbers on the homepage.

**Why it matters.** The logo wall gets attention; these details help us get approved and stay chosen. Several
competitors show some of this. Only commitments we can really keep should go on the site.

**How big a job.** Larger, because it needs real information and permissions from inside the company.

## 7. Small touches

- **Second phone number:** 888-242-6100 is on the Contact page with no label. If it's the fax, a "Fax" label
  stops people from calling it by mistake.
- **LinkedIn:** a link in the footer. Most competitors have one, and business clients often check it.
- **Industries page:** it lists eight industries with no text under them. One sentence each would help, (and
  "Ground-Up Commercial Construction" might read better under services, but that's your call).
- **Company facts online:** some outside business directories (like Blue Book and Levelset) list details that
  differ from the site, such as the founding year or an older address. Worth a quick check so they all match.
- **One wording slip** on the About page ("operations successful project delivery") is worth a quick
  read-through.

## What would help

- Who looks after the website day to day (someone here or the agency), so ideas go to the right person.
- A yes or no on the "this week" items.
- For the Request Service form: who should receive requests, and who checks them after hours.
- Any budget limits. Most of this needs no new software; an image plugin is free or a few dollars a month.

## Where I'd start

If only one thing gets tried, I'd suggest the **Request Service button**. It ties straight into the service
work, it's quick to test, and it helps clients right away. Tell me which ideas fit and which don't, and I'll write each one up as a
one-page task. Some may already be on someone's list, and you know the context better than I do. Thanks for
reading.
