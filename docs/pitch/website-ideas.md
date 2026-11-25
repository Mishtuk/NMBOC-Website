# A few ideas for nmboc.com

*Put together by Alex Mishtuk on my own time, using only the public website and free testing tools.
I'm still fairly new here, so I may be missing context. Please tell me where I'm off.*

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
but not on the homepage. The main number is on the homepage buttons and at the bottom of each page, but not
in the menu bar at the top, and most other pages don't have a call or request button. The homepage button is
"Request a Consultation", which fits new clients planning a project. An existing client with a leak or a
broken door might like a more direct "I need service" path.

**One way to do it.**

- In the menu bar at the top, add the main number as a tap-to-call "24/7 Emergency" link and a "Request
  Service" button. The menu bar is one shared template in the theme, so one change should put them on every page.
- "Request Service" opens a short form: brand, store number, store address, contact name and phone, type of
  problem, how urgent it is (or the priority shown on their work order), and a photo if possible. It goes to whoever the service team picks, ideally someone with after-hours coverage, and the client gets an automatic "we got it" reply.
- For true emergencies, the page says "call now" first and the form second.
- One line for clients who send jobs through an online work-order system (platforms many national chains
  use, such as ServiceChannel or Corrigo): "Already have a work order? Add its number here," with a short
  choice for which platform it came from. That way nothing gets entered twice. Which platforms we work in is
  something we'd confirm first.

**Making it work.** The service team would decide who watches these requests and how fast they're answered.
A lot of service work probably already arrives through those client platforms, so this form would mostly
cover the stores that don't use one. It may be worth testing it end to end once it's built. The site already
has a form tool (Ninja Forms, an add-on that builds forms). It can do the form and the email to the service team
for free, and the "we got it" reply is usually set up as a second email. Photo upload and sending emergencies to a different person need its paid
add-on, about $60 the first year and about $100 a year after, if the site's plan doesn't already include it. The free version would skip the photo (people
could reply to the confirmation email with one) and use two simple forms, or one choice field, for emergency
and routine. If it helps, a rough list of form questions could be a starting point for the service team to change.

**Why it might help.** When something breaks, the store calls whoever is easiest to reach. Of the 12 other
company sites I looked at, Rycon has separate "Service Request" and "Urgent Emergency" forms (a few others have
a partial version), so there is a good example to learn from. I also looked at 10 smaller contractors doing
similar work, and 4 of them already put a 24/7 line on their homepage. A form could also give the service team the store number, address and a photo in
the very first message.

**How big a job.** Small to medium: one form (a couple of hours to build), one page and a button.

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

I also ran a website checker I use for my own web work. In my checks the layout held up well at most screen
sizes and the colors are easy to read. A few small changes could make it easier for people who get around
with a keyboard or a screen reader: there's no visible outline showing what's selected when you tab through a
page, and a few image links have no name for a screen reader to announce. Pinch-to-zoom is also switched off
on phones.

**One way to do it.**

- Resize the anniversary logo (about ten minutes).
- Add an image-shrinking add-on (a WordPress plugin) so every photo, including the Contact page's, is saved at
  a sensible size automatically. The free plans of the common ones (ShortPixel, Imagify) only cover about
  100 to 200 images a month, so the first pass over what is probably a few hundred existing images could use one low-cost month
  (about $10) or EWWW, which has a free option that runs on our own site.
- Look into having the Gallery load photos as you scroll. The gallery add-on doesn't list a setting for it, so
  it may need a small custom step. It would also help to find why the page loads 184 images for 93 photos.
- Load the fonts from our own site, in just the few styles the design uses. This takes a small font plugin or a font upload in the theme.
- Turn on pinch-to-zoom. The theme has no setting for it, so this is a small code snippet or a free plugin.
- Add a visible outline for keyboard users. That one is a single site-wide change in the theme.
- Give the image-only links a name (the logo and the image-only links on the homepage cards). Each image
  gets its own label, so this is quick but done one at a time.

**Why it might help.** Facility and construction managers may well look us up on a phone, in a store or on a
job site. The Gallery shows our work, so it would be nice for it to open quickly. The keyboard, screen-reader and zoom
changes help every visitor and line the site up with the accessibility guidelines (WCAG) many companies follow.

**How big a job.** Small to medium. The look stays the same; the pages get lighter and a few small pieces get added.

## 3. Careers in the main menu, with open jobs

**What I noticed.** Careers is a short paragraph at the bottom of the Contact page asking people to email a
resume. There's no list of open jobs. The job-board ads I could find have expired, so I couldn't find a current list of open roles.

**One way to do it.**

- Add "Careers" to the main menu, with its own page.
- List open roles (for example Service Technician, Carpenter, Superintendent), each with a pay range (a low and
  a high), schedule, how much travel, benefits, and a short way to apply from a phone.
- Add the small piece of behind-the-scenes code Google uses to show jobs in its free job search.

**Why it might help.** Good technicians are hard to find, and many job-hunt on their phones. Showing pay and benefits up front could help. Google's
job search is free. 7 of the 12 other sites I looked at link to a Careers page, and of 10 smaller contractors doing
similar work, 9 link to it from their homepage (7 in the main menu). Shorter applications also tend
to get finished more often: Indeed reports that forms with 20 screening questions lose about 40% of
candidates (their own data). New Jersey, Maryland and New York require a pay range in job posts for jobs there,
and I didn't find one for Pennsylvania; HR can confirm what applies to us.

**How big a job.** Small to medium: one page plus a short template for each job, a few hours in all.

## 4. Show up better on Google

**What I noticed.** When Google lists our pages, there's no short description written for it, so it picks
text on its own, and page titles read like "Home - NMBOC". Lighthouse scores our search basics 92 out of 100,
and the missing descriptions were the one thing it flagged (7 of the 10 smaller contractors I looked at
have them). Most photos also have no text label ("alt text",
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
- **How we respond:** a clear way to reach a person at any hour. Response times are usually set client by
  client, so we'd only state what we can always keep.
- **Paperwork:** a certificate of insurance (called a COI), a W-9 (the tax form that gives clients our business tax ID), state licenses, our safety record, which client work-order platforms we're set up on, and any
  memberships we hold.
- **Real examples:** short project stories and quotes from clients.
- **Numbers:** stores built or serviced, states, years in business.

**One way to do it.** A piece at a time:

- a short "Service Area and Response" section, with the states we cover as plain text,
- a "Vendor Documents" page where clients can request our onboarding packet (including the COI) through a short form or email (so things like the W-9 aren't posted publicly),
- 3 to 6 short project stories (brand, location, what we did, how long it took, photos), with client
  permission, and a quote or two with the person's job title,
- a strip of real numbers on the homepage,
- a quick check that outside business listings (like Blue Book and Siteline) match the site, since some appear
  to show a different founding year or address and vendor reviewers sometimes cross-check them. The same goes
  for any profile we have on client work-order platforms (trades, coverage, licenses, insurance, hours).

**Why it might help.** The logo wall catches attention, and these details could help with vendor approval.
Several other contractor sites share some of them. It may help to keep each claim on the site easy to back up.

**How big a job.** Larger, because it needs real information and permissions from inside the company.

## A couple of questions I had

- Who looks after the website day to day? That way any ideas can go to the right person.
- If the Request Service idea sounds useful, who would be the best person to receive those requests,
  including after hours?
- Which client work-order platforms are we already set up on, so the form and the paperwork list can say so?

## Thanks for taking a look

If any of these sound useful, the Request Service button might be a nice place to start, since it ties right
into the service work. I'm happy to talk through any of them. Some of this may already be on someone's list, and you know the bigger picture
better than I do.
