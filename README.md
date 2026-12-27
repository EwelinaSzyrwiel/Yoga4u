# Yoga4U website

Website for Yoga4U: yoga, pranayama and retreats with Ewelina Szyrwiel (London).
It is a plain static site (HTML + CSS + a little JavaScript) with no build step, so it can be hosted free on Netlify, GitHub Pages or Cloudflare Pages.

**The full project plan (done, next steps, phases and renewals) is in [PLAN.md](PLAN.md).**

## Structure

```
index.html        Home page: hero, cards that open each page, welcome text
classes.html, timetable.html, book.html, about.html, retreats.html,
gallery.html, faq.html, contact.html   One page per topic (the old homepage sections)
privacy.html      Privacy policy (from the corrected Yoga4U policy, Dec 2026)
health.html       Health & wellbeing form (students fill it in before their first class)
retreat-poland.html  Poland retreat poster, June 2027 (images in images/poland/, poster.jpg to share)
pl/                Polish versions of every page (same styles, script and photos). When you
                   change text, prices or dates on an English page, change pl/ too.
terms.html        Booking, cancellation and safety terms
css/styles.css    All styling (colours and fonts are set at the top)
js/main.js        Menu, breathing guide, retreat tabs, gallery, contact form
images/           Photos (see images/README.md for file names and sizes)
favicon.png       Browser tab icon (business card emblem)
```

## Preview locally

Double-click `index.html`, or run the small local server:

```powershell
powershell -ExecutionPolicy Bypass -File .claude/serve.ps1
```

Then open http://localhost:8765.

## Before going live: checklist

- [ ] Add photos to `images/` (names in `images/README.md`), including `og-share.jpg` for link previews
- [ ] Add the Facebook, Instagram and WhatsApp community addresses at `SOCIAL` near the middle of `js/main.js` (one place for every page)
- [ ] Bookwhen address goes in `data-booking-url` in `book.html` and `pl/book.html`
- [ ] Create a free form at formspree.io and replace `YOUR_FORM_ID` in `contact.html`, `health.html`, `pl/contact.html` and `pl/health.html`
- [x] Add a contact email address (ewelina@yoga4u.uk in the contact section, footer and privacy policy)
- [ ] Review the privacy policy (the ICO has a free generator for small businesses)
- [ ] Add qualifications, insurance and full bio to the About section
- [ ] Check all copy with Ewelina (class descriptions were shortened where the original text was cut off)
- [x] Connect the yoga4u.uk domain to the host and turn on HTTPS (see "Hosting and domain" below)

## Hosting and domain

- **Host:** GitHub Pages, published from the `main` branch. The `CNAME` file tells Pages to serve the site at yoga4u.uk.
- **Domain:** yoga4u.uk, registered at 123 Reg (paid until 26 Aug 2027, auto-renew off, so renew it before then).
- **DNS (managed in 123 Reg):** `@` A records point to GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and `www` is a CNAME to `ewelinaszyrwiel.github.io`. Leave the MX and SPF (TXT) records alone: they deliver email.
- **Email:** ewelina@yoga4u.uk (123 Reg Professional Email, renews 25 Aug 2027).

## Roadmap

1. **Timetable & prices:** weekly schedule (day, time, class, level, location) and a clear price list, including a first-class or intro offer.
2. **Online booking:** a booking tool (e.g. Momoyoga, Bsport, TeamUp or Calendly) linked from every "Book" button.
3. **Teacher bio page:** full story, qualifications, training, and a short video.
4. **Testimonials:** real student quotes (with permission) on the home page.
5. **Retreat pages:** one page per destination with dates, itinerary, accommodation, prices and a deposit or booking form.
6. **Newsletter:** a Mailchimp or Buttondown sign-up for retreat announcements.
7. **Online classes:** live-stream or on-demand library once launched.
8. **Polish language version**, if useful for the Poland retreats.
9. **Analytics:** a privacy-friendly option such as Plausible, so no cookie banner is needed.
10. **Google Business Profile** for the studio address, to show up in local "yoga near me" searches.

## Learn page and photos

- `learn.html` / `pl/learn.html`: introduction to yoga philosophy, meditation and pranayama, with links to trusted outside reading (NHS, NIH, Internet Encyclopedia of Philosophy, Wikipedia).
- All photos of people on the site are Ewelina's own.
- Two landscape photos come from Wikimedia Commons and must keep their credit captions on `retreats.html`:
  - `images/retreat-spain.jpg`: Tim Adams, CC BY 3.0 (Puente Nuevo, Ronda)
  - `images/retreat-uk.jpg`: Julian Herzog, CC BY 4.0 (Derwentwater, Lake District)

## Legal pages

- `terms.html`: classes, passes, workshops (Consumer Contracts Regulations 2013, Consumer Rights Act 2015), with the model cancellation form.
- `retreat-terms.html`: retreats are package holidays (Package Travel Regulations 2018). **Do not take any retreat payment until insolvency protection is in place**, and name the provider in each booking confirmation.
- Retreat payments: 3 instalments (30% at booking, 35% at 90 days, 35% at 60 days before). Cancellation scale 90/60/30 days: proposed defaults, so confirm they suit you.
- `privacy.html`: still needs the ICO registration number and the email provider.
