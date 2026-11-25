# A few ideas for nmboc.com

*Put together by Alex Mishtuk on my own time, using only the public website and free testing tools.
I've only been here a few weeks, so I may be missing context. Please tell me where I'm off.*

The site has a clear wall of the national brands we work for and a 13-month warranty up front. These are a few
places where it might get even better. They are small additions and tune-ups, not a redesign, and most could be
done inside the site we already have.

Here's what I put together, with a bit of detail on each below:

- A "Request Service" button and the 24/7 emergency number at the top of every page
- Faster pages, and a site that's easier for everyone to use
- Careers in the main menu, with open jobs listed
- Showing up better on Google
- The details big clients look for

## 1. "Request Service" and "24/7 Emergency" at the top of every page

**What I noticed.** 24/7 emergency response is a big part of what we offer. I saw it on the Capabilities page
but not on the homepage. The main number is already in the header, which is helpful. The homepage button is
"Request a Consultation", which fits new clients planning a project. An existing client with a leak or a
broken door might like a more direct "I need service" path.

**One way to do it.**

- Next to the phone number in the top bar, add a tap-to-call "24/7 Emergency" label and a "Request Service"
  button, on every page.
- "Request Service" opens a short form: brand, store number, store address, contact name and phone, type of
  problem, how urgent it is, and an optional photo. It goes to whoever the service team picks, ideally someone with after-hours coverage, and the client gets an automatic "we got it" reply.
- For true emergencies, the page says "call now" first and the form second.
- One line for clients who use online work-order systems like ServiceChannel (a platform many national chains
  use to send jobs to contractors): "Already have a work order? Add its number here." That way nothing gets
  entered twice.

**Making it work.** The service team would decide who watches these requests and how fast they're answered.
It may be worth testing the form end to end once it's built. The site already has a form tool (Ninja Forms, an add-on that builds forms), so no
new software should be needed. If it helps, a rough list of form questions could be a starting point for the service team to change.

**Why it might help.** When something breaks, the store calls whoever is easiest to reach. Of the 12 other
company sites I looked at, one (Rycon) has separate "Service Request" and "Urgent Emergency" forms, so there is
a good example to learn from. A form could also give the service team the store number, address and a photo in
the very first message.

**How big a job.** Small to medium: one form, one page and a button.

## 2. Faster, and easier for everyone to use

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
screen about 480 pixels wide. The test also suggested smaller image formats for the Contact page. The site also loads 18 font styles
from Google's servers on every page, which adds to the wait.

I also ran a website checker I use for my own web work. The layout held up well at every screen size and the
colors are easy to read. A few site-wide settings could make it easier for people who get around with a
keyboard or a screen reader: there's no visible outline showing what's selected when you tab through a page,
and a few image links have no name for a screen reader to announce. Pinch-to-zoom is also switched off on
phones.

**One way to do it.**

- Resize the anniversary logo (a few minutes).
- Add an image-shrinking add-on (a WordPress plugin; ShortPixel and Imagify are common; both have free or low-cost plans) so every
  photo, including the Contact page's, is saved at a sensible size automatically.
- Have the Gallery load photos as you scroll, and have each photo load only once (the page currently loads 184 images for 93 photos).
- Load the fonts from our own site, in just the few styles the design uses.
- Turn on pinch-to-zoom (one setting).
- Add a visible outline for keyboard users and names for the image-only links. Both are site-wide settings
  in the theme, so one change covers every page.

**Why it might help.** Facility and construction managers may well look us up on a phone, in a store or on a
job site. The Gallery shows our work, so it would be nice for it to open quickly. The keyboard, screen-reader and zoom
changes help every visitor and line the site up with the accessibility guidelines (WCAG) many companies follow.

**How big a job.** Small to medium. The look stays the same; the pages get lighter and a few theme settings change.

## 3. Careers in the main menu, with open jobs

**What I noticed.** Careers is a short paragraph at the bottom of the Contact page asking people to email a
resume. There's no list of open jobs. Our old job ads on job boards have expired, so there is no current list of open roles.

**One way to do it.**

- Add "Careers" to the main menu, with its own page.
- List open roles (for example Service Technician, Carpenter, Superintendent), each with pay range, schedule,
  how much travel, benefits, and a quick way to apply from a phone.
- Add the small piece of behind-the-scenes code Google uses to show jobs in its free job search.

**Why it might help.** Good technicians are hard to find, and many job-hunt on their phones. Showing pay and benefits up front could help. Google's
job search is free. Most of the 12 other sites I looked at link to a Careers page. New Jersey and Maryland have
rules about including pay ranges in job ads; HR can confirm what applies to us.

**How big a job.** Small to medium: one page plus a short template for each job.

## 4. Show up better on Google

**What I noticed.** When Google lists our pages, there's no short description written for it, so it picks
text on its own, and page titles read like "Home - NMBOC". Lighthouse scores our search basics 92 out of 100,
and the missing descriptions were the one thing it flagged. Most photos also have no text label ("alt text",
a hidden description Google and screen readers use), including all of the Gallery photos.

**One way to do it.**

- Give every page a clear title and a one-sentence description. Example: *"Retail Build-Outs and National
  Facility Maintenance | NMBOC, Ivyland PA"*. This can be done in Yoast, the SEO tool already installed (SEO
  means showing up well in search results).
- Add the brand name to each logo and a short caption to project photos, like "Ross remodel, Philadelphia, PA".

**Why it might help.** The title and description are what people read on Google before deciding to click, so
clear ones could bring in more of the right visitors. Captions would also let the Gallery show up in image
searches as a record of real jobs for real brands.

**How big a job.** Small: a few minutes per page, and the labels are quick but repetitive.

## 5. Details big clients look for

**What I noticed.** Before a national chain or landlord adds a contractor, their facilities and purchasing
teams usually look for a few things. I didn't see these on the pages I read, so they might be nice to add:

- **Where we work:** which states, and how we cover national work.
- **How fast we respond:** for example emergency response times.
- **Paperwork:** a certificate of insurance (called a COI), a W-9 (the tax form that gives clients our business tax ID), state licenses, and our safety record.
- **Real examples:** short project stories and quotes from clients.
- **Numbers:** stores built or serviced, states, years in business.

**One way to do it.** A piece at a time:

- a short "Service Area and Response" section,
- a "Vendor Documents" page where clients can request our onboarding packet through a short form (so things like the W-9 aren't posted publicly),
- 3 to 6 short project stories (brand, location, what we did, how long it took, photos), with client
  permission,
- a strip of real numbers on the homepage,
- a quick check that outside business listings (like Blue Book and Siteline) match the site, since some show
  a different founding year or address and vendor reviewers sometimes cross-check them.

**Why it might help.** The logo wall catches attention, and these details could help with vendor approval.
Several other contractor sites share some of them. It may help to keep each claim on the site easy to back up.

**How big a job.** Larger, because it needs real information and permissions from inside the company.

## A couple of questions I had

- Who looks after the website day to day? That way any ideas can go to the right person.
- If the Request Service idea sounds useful, who would be the best person to receive those requests,
  including after hours?

## Thanks for taking a look

If any of these sound useful, the Request Service button might be a nice place to start, since it ties right
into the service work. I'm happy to talk through any of them whenever it works for you. Some of this may already be on someone's list, and you know the bigger picture
better than I do.
