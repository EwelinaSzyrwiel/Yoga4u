# Yoga4U website

Website for Yoga4U: yoga, pranayama and retreats with Ewelina Szyrwiel (London).
It is a plain static site (HTML + CSS + a little JavaScript) with no build step, so it can be hosted free on Netlify, GitHub Pages or Cloudflare Pages.

## Structure

```
index.html        Home page (all main sections)
privacy.html      Privacy policy (draft, review before launch)
css/styles.css    All styling (colours and fonts are set at the top)
js/main.js        Menu, breathing guide, retreat tabs, gallery, contact form
images/           Photos (see images/README.md for file names and sizes)
favicon.svg       Browser tab icon
```

## Preview locally

Double-click `index.html`, or run the small local server:

```powershell
powershell -ExecutionPolicy Bypass -File .claude/serve.ps1
```

Then open http://localhost:8765.

## Before going live: checklist

- [ ] Add photos to `images/` (names in `images/README.md`), including `og-share.jpg` for link previews
- [ ] Create a free form at formspree.io and replace `YOUR_FORM_ID` in `index.html`
- [ ] Add a contact email address (contact section, footer, privacy policy)
- [ ] Review the privacy policy (the ICO has a free generator for small businesses)
- [ ] Add qualifications, insurance and full bio to the About section
- [ ] Check all copy with Ewelina (class descriptions were shortened where the original text was cut off)
- [ ] Connect the yoga4u.uk domain to the host and turn on HTTPS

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
