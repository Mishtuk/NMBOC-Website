# A few ideas for nmboc.com

*Put together by Alex Mishtuk on my own time, using only the public website and free testing tools.
I've only been here a few weeks, so I may be missing context. Please tell me where I'm off.*

The site has a clear wall of the national brands we work for and a 13-month warranty up front. These are a few
places where it might get even better. They are small additions and tune-ups, not a redesign, and most could be
done inside the site we already have.

For each idea: **what I noticed**, **one way to do it**, **why it might help**, and **how big a job it is**.

## At a glance

| # | Idea | Why it might help | Size of job | When |
|---|---|---|---|---|
| 1 | "Request Service" and "24/7 Emergency" at the top of every page | Clients with a problem could reach the right people faster | Small to medium | Could be a good first step |
| 2 | Lighter pages on phones | Some pages took a while to load in a phone test | Small to medium | Quick wins |
| 3 | Careers in the main menu, with open jobs | Could help with hiring technicians | Small to medium | Next |
| 4 | Help Google (and everyone) read the site | Clearer search results | Small | Quick win |
| 5 | Easier to use on a phone | Zoom and steadier loading | Small | Quick win |
| 6 | More proof for big clients | Could help with vendor approval at national chains | Larger, needs company info | Longer term |
| 7 | Small touches | Fewer mixed-up details | Small | Quick win |

The quick wins together are probably a few hours of work. Sizes and times are my own rough estimates, not quotes.

## 1. "Request Service" and "24/7 Emergency" at the top of every page

**What I noticed.** 24/7 emergency response is a big part of what we offer. I saw it on the Capabilities page
but not on the homepage. The main number is already in the header, which is helpful. The homepage button is
"Request a Consultation", which fits new clients planning a project. An existing client with a leak or a
broken door might like a more direct "I need service" path.

**One way to do it.**

- Next to the phone number in the top bar, add a tap-to-call "24/7 Emergency" label and a "Request Service"
  button, on every page.
- "Request Service" opens a short form: brand, store number, store address, contact name and phone, type of
  problem, how urgent it is, and an optional photo. It goes to whichever email address the service team
  chooses, and the client gets an automatic "we got it" reply.
- For true emergencies, the page says "call now" first and the form second.
- One line for clients who use online work-order systems like ServiceChannel (a platform many national chains
  use to send jobs to contractors): "Already have a work order? Add its number here." That way nothing gets
  entered twice.

**Making it work.** The service team would decide who watches these requests and how fast they're answered.
It may be worth testing the form end to end once it's built. The site already has a form tool (Ninja Forms, an add-on that builds forms), so no
new software should be needed. If it helps, I can share a rough list of form questions as a starting point for the service team to change.

**Why it might help.** When something breaks, the store calls whoever is easiest to reach. Of the 12 other
company sites I looked at, one (Rycon) has separate "Service Request" and "Urgent Emergency" forms, so there is
a good example to learn from. A form could also give the service team the store number, address and a photo in
the very first message.

**How big a job.** Small to medium: one form, one page and a button.

## 2. Lighter pages on phones

**What I noticed.** I ran Lighthouse, Google's free website test, on four pages. It scores speed from 0 to
100, and 90 or above counts as good. The test imitates a phone on a slower mobile connection, so real-world
times are often shorter. On a desktop computer the same pages showed in about 1.5 to 3 seconds.

| Page | Phone speed score | Time until the main picture or text shows |
|---|---|---|
| Home | 69 | about 7 seconds |
| Gallery | 60 | about 18 seconds |
| Contact | 62 | about 18 seconds |
| Capabilities | 69 | about 11 seconds |

The main opportunity is photo size. Many photos are saved larger than they're shown. The Gallery page
downloads about 51 MB. The 25th-anniversary logo file is over 13,000 pixels wide (about 3 MB) but shows on
screen about 480 pixels wide. The test also suggested smaller image formats for the Contact page.

**One way to do it.**

- Resize the anniversary logo (a few minutes).
- Add an image-shrinking add-on (a WordPress plugin; ShortPixel and Imagify are common; both have free or low-cost plans) so every
  photo, including the Contact page's, is saved at a sensible size automatically.
- Have the Gallery load photos as you scroll, and remove the photos that appear twice.

**Why it might help.** Facility and construction managers may well look us up on a phone, in a store or on a
job site. The Gallery shows our work, so it would be nice for it to open quickly.

**How big a job.** Small to medium. Nothing about the design changes; the pages just get lighter.

## 3. Careers in the main menu, with open jobs

**What I noticed.** Careers is a short paragraph at the bottom of the Contact page asking people to email a
resume. There's no list of open jobs. Our old job ads on job boards have expired, so there is no current list of open roles.

**One way to do it.**

- Add "Careers" to the main menu, with its own page.
- List open roles (for example Service Technician, Carpenter, Superintendent), each with pay range, schedule,
  how much travel, benefits, and a quick way to apply from a phone.
- Add the small piece of behind-the-scenes code Google uses to show jobs in its free job search.

**Why it might help.** Good technicians are hard to find, and many job-hunt on their phones. Showing pay and benefits up front could help. Google's
job search is free. 10 of the 12 other sites I looked at link to a Careers page. New Jersey and Maryland have
rules about including pay ranges in job ads; HR can confirm what applies to us.

**How big a job.** Small to medium: one page plus a short template for each job.

## 4. Help Google (and everyone) read the site

**What I noticed.**

- When Google lists our pages, there's no short description written for it, so it picks text on its own.
  Page titles read like "Home - NMBOC". Lighthouse scores our search basics 92 out of 100, and the missing
  descriptions were the one thing it flagged.
- Many images have no text label ("alt text": a hidden description that Google and screen readers use).
  On the homepage 29 of 34 images have none, and the Gallery photos have none. One logo label also looks
  like a copy-and-paste mix-up (TJ Maxx).
- A default WordPress page (`/sample-page/`) is still live and listed in the site map that Google reads.

**One way to do it.**

- Give every page a clear title and a one-sentence description. Example: *"Retail Build-Outs and National
  Facility Maintenance | NMBOC, Ivyland PA"*. This can be done in Yoast, the SEO tool already installed (SEO
  means showing up well in search results).
- Label each logo with the brand name and each project photo with a short caption, like "Ross remodel,
  Philadelphia, PA".
- Delete the sample page.

**Why it might help.** The title and description are what people read on Google before deciding to click.
Captions could also turn the Gallery into a clear record of real jobs for real brands.

**How big a job.** Small: a few minutes per page, and the labels are quick but repetitive.

## 5. Easier to use on a phone

**What I noticed.**

- On the pages I tested, the page settings turn off pinch-to-zoom, so visitors can't enlarge small text.
  Accessibility guidelines recommend allowing zoom.
- The homepage shifts a little while it loads, so a tap might land on the wrong thing.
- Lighthouse's accessibility score was 74 to 88 out of 100 on phones. The main items were the zoom setting,
  a logo link with no label, and heading order.

**One way to do it.** Allow zoom (one setting), give images fixed sizes so the page doesn't jump, label
the logo link, and tidy the heading order.

**Why it might help.** It would make the site more comfortable for everyone, including older visitors and
people with poor eyesight.

**How big a job.** Small.

## 6. More proof for big clients

**What I noticed.** Before a national chain or landlord adds a contractor, their facilities and purchasing
teams usually look for a few things. I didn't see these on the pages I read, so they might be nice to add:

- **Where we work:** which states, and how we cover national work.
- **How fast we respond:** for example emergency response times.
- **Paperwork:** a certificate of insurance (called a COI), a W-9 (the tax form that gives clients our business tax ID), state licenses, and our safety record.
- **Real examples:** short project stories and quotes from clients.
- **Numbers:** stores built or serviced, states, years in business.

**One way to do it.** A piece at a time:

- a short "Service Area and Response" section,
- a "Vendor Documents" page where clients can request our onboarding packet,
- 3 to 6 short project stories (brand, location, what we did, how long it took, photos), with client
  permission,
- a strip of real numbers on the homepage.

**Why it might help.** The logo wall catches attention, and these details could help with vendor approval.
Several other contractor sites share some of them. It may help to keep each claim on the site easy to back up.

**How big a job.** Larger, because it needs real information and permissions from inside the company.

## 7. Small touches

- **Second phone number:** 888-242-6100 is on the Contact page with no label. Some business directories list it
  as a fax number. If that's right, a "Fax" label would stop people calling it by mistake.
- **LinkedIn:** a link in the footer. 10 of the 12 other sites I looked at have one, and business clients may
  check it.
- **Industries page:** it lists eight industries with no text under them. One sentence each might help.
  "Ground-Up Commercial Construction" is first in the list and might fit better under services.
- **Company facts online:** some outside business directories (like Siteline, Blue Book and GlobalSpec) list details that differ from the site, such as the founding year, the city, or an older street address. A quick check could help them all match.
- **One wording slip** on the About page ("operations successful project delivery") might be worth a quick
  read-through.

## What would help

- Who looks after the website day to day (someone here or the agency), so ideas go to the right person.
- A yes or no on the quick wins.
- For the Request Service form: who should receive requests, and who checks them after hours.
- Any budget limits. Most of this should need no new software; an image plugin is free or a few dollars a month.

## Where we could start

If we try only one thing, the **Request Service button** could be a good pick. It ties straight into the service
work and is quick to test. Tell me which ideas fit and which don't, and, when it fits around my regular work, I can write any you choose up as a one-page
task. Some may already be on someone's list, and you know the context better than I do. Thanks for reading.
