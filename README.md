# Voquare - Calm clinic management software

Pre-launch marketing website for **Voquare**, web software for clinics in India:
patients, appointments, medical records, billing, staff and permissions - in one
calm, auditable place. Built with Next.js 16 (App Router), TypeScript, Tailwind
CSS 4, HeroUI and Framer Motion.

## Run it (Windows)

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Node 20+ required (developed on Node 24). No other setup is needed - the launch
list and demo requests are stored in local JSON files (see below).

## Pages

- `/` - Home: hero, trust strip, dashboard preview (built from real UI
  components, not a screenshot), feature highlights, how it works, roles,
  "built for real clinic workflows", FAQ, launch signup.
- `/for-clinics` - For clinic owners/admins: full feature tour, role cards,
  pricing approach, desktop app / backups / audit log callouts, demo request form.
- `/about` - What Voquare is, who it is for (small/mid clinics in India first),
  principles, roadmap, contact.

## Email signup & demo requests

The launch-list form posts to `POST /api/notify`; the demo form on For Clinics
posts to `POST /api/demo`. Both validate on the client and the server, dedupe
(notify: by email; demo: by clinic + contact), and only show success after the
server confirms the write.

- Signups are stored in `data/signups.json` (email + source + timestamp).
- Demo requests are stored in `data/demo-requests.json`
  (name, clinic name, phone/email, number of doctors, timestamp).

This is the pre-launch list only - no other personal data is collected, and
there is no email provider wired up yet.

## Design

Deliberately different from the NahiQ website it is modelled on:

- **Palette:** calm clinical - deep teal (`#0E5F5B` / `#0F766E`), soft sage,
  warm off-white background (`#FAF8F2`), slate text. No purple, no orange.
- **Typography:** Fraunces (serif display headings) + Inter (body), loaded via
  `next/font/google`.
- **Component library:** HeroUI (`@heroui/react`) for buttons, cards, tabs,
  accordion, inputs and selects - with a small client-boundary wrapper
  (`src/components/ui/heroui.tsx`) because HeroUI's barrel calls
  `React.createContext` at module load and cannot be imported directly from
  Server Components, and a `CtaButton` wrapper (`src/components/ui/CtaButton.tsx`)
  because a component (`as={Link}`) cannot be passed as a prop across the RSC
  boundary.
- **Logo:** generated mark - a clean geometric "V" with a soft pulse line in
  deep teal - at `public/brand_assets/voquare-logo.png`. The mark has a white
  background, so it is always shown inside a white rounded tile, proportions
  and colours untouched, in the navigation, footer and mobile menu. The favicon
  (`public/favicon.ico`, `public/favicon.png`) and `public/apple-touch-icon.png`
  are the same mark.

## Photography

Real, freely usable clinic/healthcare photos from Unsplash, downloaded into
`public/images/` so the site is self-contained (no hotlinking). Every source
URL was verified to return HTTP 200 before downloading; one candidate
(photo-1551601651-2cba4a1a3a25) returned 404 and was not used. Source photo IDs:
hero-doctor 1576091160399-112ba8d25d1d, consult 1666214280557-f1b5022eb634,
reception 1519494026892-80bbd2d6fd0d, ward 1538108149393-fbbd81895907,
doctor-tablet 1576091160550-2173dba999ef, stethoscope 1505751172876-fa1923c5c528,
lab 1584982751601-97dcc096659c, nurse 1631217868264-e5b90bb7e133,
records 1579684385127-1ef15d508118, corridor 1586773860418-d37222d8fce3,
care 1559757148-5c350d0d3c56.

## Brand notes & known placeholders

- **Pricing:** intentionally not invented. The For Clinics page states
  "Simple per-clinic pricing - talk to us" with a what's-included list.
- **Contact email:** `contact@voquare.com` is a placeholder, marked as such
  wherever it appears.
- **Testimonials:** none - the site deliberately uses a "built for real clinic
  workflows" section instead of invented quotes.
- **Legal pages:** privacy and terms are listed as "coming soon" in the footer;
  they will be published before launch.
- **Dashboard preview:** an illustrative mockup built from real UI components
  with sample data, labelled as such on the page.

## Project structure

```
src/
  app/                    App Router routes + /api/notify + /api/demo
  components/
    layout/               Nav, Footer
    sections/             DashboardPreview
    ui/                   Logo, NotifyForm, DemoForm, Faq, Reveal,
                          heroui (client-boundary re-exports), CtaButton
  lib/data.ts             Features, roles, FAQs, what's-included
data/                     signups.json, demo-requests.json (pre-launch lists)
public/
  brand_assets/           voquare-logo.png, voquare-mark.png
  images/                 Unsplash clinic photography (local copies)
```
