# Agraayu Ayurveda — clinic website

A bilingual (English / Hindi) multi-page website for an Ayurvedic clinic and Panchakarma
centre. Built with **Astro 7** and **Tailwind CSS v4**. Fully static — no server, no
database, no third-party tracking.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview    # serve the built site
npx astro check    # TypeScript + content schema validation
```

> **All content is placeholder.** The clinic name, doctors, address, phone number,
> testimonials and prices are invented. Work through [Before you go live](#before-you-go-live)
> and replace them with real details.

---

## What's in the site

| Page | English | Hindi |
|---|---|---|
| Home | `/` | `/hi/` |
| About the clinic | `/about/` | `/hi/about/` |
| Therapies (8, grouped by category) | `/services/` | `/hi/services/` |
| Therapy detail | `/services/<slug>/` | `/hi/services/<slug>/` |
| Doctors | `/doctors/` | `/hi/doctors/` |
| Testimonials | `/testimonials/` | `/hi/testimonials/` |
| Gallery | `/gallery/` | `/hi/gallery/` |
| Journal (blog) | `/blog/` | `/hi/blog/` |
| Article | `/blog/<slug>/` | `/hi/blog/<slug>/` |
| Book an appointment | `/appointment/` | `/hi/appointment/` |
| Contact & location | `/contact/` | `/hi/contact/` |
| FAQ | `/faq/` | `/hi/faq/` |
| Privacy & terms | `/privacy/` | `/hi/privacy/` |

46 pages in total. Also included: dark mode with no flash on load, a sitemap with
hreflang pairs, `MedicalClinic` / `FAQPage` / `BlogPosting` structured data, and a
WhatsApp-based appointment form that needs no backend.

---

## Where to edit things

### Clinic details — start here

**[`src/config/site.ts`](src/config/site.ts)** holds the name, phone, WhatsApp number,
email, address, map coordinates, opening hours, social links and registration number.
Change it once and the header, footer, contact page, appointment form, map and structured
data all follow.

The WhatsApp number must be **digits only, with the country code and no `+`**:

```ts
whatsapp: '919876543210',   // ✅  +91 98765 43210
```

### Interface text

**[`src/i18n/ui.ts`](src/i18n/ui.ts)** contains every button label, heading and piece of
microcopy in both languages. English is the source of truth — Hindi is typed as
`Record<keyof typeof en, string>`, so **if you add an English key the build fails until
the Hindi translation exists**. That is deliberate: it stops the two languages drifting.

### Page content

Everything longer than a label lives in [`src/data/`](src/data/), with each field written
as `{ en: '…', hi: '…' }`:

| File | Contains |
|---|---|
| `services.ts` | The 8 therapies: overview, indications, benefits, procedure steps, duration, price, preparation, aftercare |
| `doctors.ts` | Practitioner profiles, qualifications, specialities, consulting hours |
| `testimonials.ts` | Patient stories, ratings, condition treated |
| `faqs.ts` | Questions and answers, grouped into three categories |
| `about.ts` | Story, philosophy, facility, timeline, values, credentials, statistics |
| `doshas.ts` | Vata / Pitta / Kapha explainer on the homepage |
| `gallery.ts` | Gallery tiles and captions |
| `legal.ts` | Privacy policy and terms |

### Adding a therapy

Append an object to the `services` array in `src/data/services.ts`. The routes
`/services/<slug>/` and `/hi/services/<slug>/`, the listing page, the homepage grid (if
`featured: true`), the appointment form dropdown and the structured data all pick it up
automatically. Pick `icon` from the keys in [`src/lib/icons.ts`](src/lib/icons.ts).

### Writing a blog post

Create a Markdown file in `src/content/blog/en/` (or `hi/`). The language comes from the
folder, and the URL from the filename.

```markdown
---
title: 'Your title'
description: 'One or two sentences — used on cards and in search results.'
pubDate: 2026-04-12
author: 'Dr. HIMANSHU AGRAWAL'
tags: ['diet', 'seasons']
draft: false
---

Your article. Headings, **bold**, lists, tables and > blockquotes all work.
```

Astro 7 compiles Markdown with its built-in Sätteri pipeline — GitHub-Flavored Markdown,
smart quotes, automatic heading anchors and syntax highlighting are on by default, with no
plugins to install. Set `draft: true` to hide a post without deleting it.

A post does not need a translation to publish; each language lists only its own folder.

---

## Adding real photographs

Every image slot currently renders `<Placeholder>`, a generated SVG at the correct aspect
ratio, so the layout is already reserved and swapping in a real photo causes no shift.

1. Put the file in `src/assets/` (create the folder), e.g. `src/assets/gallery/reception.jpg`.
2. In the template, import it and replace the placeholder:

```astro
---
import { Image } from 'astro:assets';
import reception from '../assets/gallery/reception.jpg';
---
<Image src={reception} alt="The reception and waiting area" class="rounded-2xl" />
```

Astro will convert to WebP, generate responsive sizes and add width/height for you.

Suggested dimensions:

| Slot | Aspect | Minimum |
|---|---|---|
| Homepage hero | 4:5 | 1000 × 1250 |
| Section images | 16:10 | 1400 × 875 |
| Gallery — normal / wide / tall | 4:3 / 16:9 / 3:4 | 1200 px on the long edge |
| Doctor portraits | 1:1 | 600 × 600 |
| Open Graph image | 1.91:1 | 1200 × 630 |

Replace `public/og-image.svg` with a real 1200 × 630 image (a `.jpg` is fine — update
`ogImage` in `src/config/site.ts` to match) so link previews look right when shared.

---

## Design system

Colours are defined once as CSS custom properties in
[`src/styles/global.css`](src/styles/global.css) and exposed to Tailwind through
`@theme inline`. To restyle the site, change the values under `:root` (light) and `.dark`
(dark) — every component follows, because nothing hard-codes a colour.

| Token | Used for |
|---|---|
| `bg`, `bg-alt`, `surface` | Page and card backgrounds |
| `text`, `text-muted`, `text-subtle` | Text hierarchy |
| `brand`, `brand-hover`, `brand-soft` | Herbal green — primary actions, links |
| `accent`, `accent-soft` | Turmeric — highlights |
| `terracotta`, `terracotta-soft` | Warnings, aggravated-dosha states |
| `border-soft`, `border-strong` | Dividers and outlines |

Fonts are self-hosted through Fontsource (no CDN request, works offline): Fraunces for
headings, Inter for body, and Noto Sans Devanagari — which is moved to the front of the
stack on Hindi pages via `:root:lang(hi)`.

Dark mode uses a `.dark` class on `<html>`, applied by a tiny inline script in
`src/layouts/Base.astro` before first paint, so there is no flash of the wrong theme.

---

## How the appointment form works

There is no backend. On submit, `src/components/BookingForm.astro` validates the fields in
the browser, composes a readable message, and opens
`https://wa.me/<number>?text=<message>` in a new tab. **Nothing is sent until the visitor
presses send in WhatsApp, and nothing is stored on the website.**

- The phone field accepts 10-digit Indian mobiles with or without `+91` / `0`.
- Field labels inside the WhatsApp message follow the page language.
- With JavaScript disabled, a `<noscript>` block shows the phone, email and a direct
  WhatsApp link instead.

To switch to a real form service later, replace the `submit` handler in that component
with a `fetch()` to your endpoint — nothing else in the site depends on it.

---

## Before you go live

1. **`src/config/site.ts`** — real name, phone, WhatsApp number, email, address, map
   coordinates, opening hours, social links, registration number.
2. **`astro.config.mjs`** — set `site` to your real domain. This drives canonical URLs,
   hreflang tags, the sitemap and Open Graph URLs.
3. **`public/robots.txt`** — update the `Sitemap:` line to the same domain.
4. **`src/data/*.ts`** — replace the placeholder therapies, doctors, testimonials, FAQs
   and prices with real ones. Publishing invented patient testimonials as if they were
   real would be misleading, so replace `testimonials.ts` before launch or remove the page
   from `src/lib/nav.ts`.
5. **`src/data/legal.ts`** — the privacy policy accurately describes this static site, but
   have it reviewed before publishing, and update it if you add analytics or a form service.
6. **Photographs** — see above.
7. Run `npm run build` and `npx astro check`; both should be clean.

---

## Deploying

The build output in `dist/` is plain static files and works on any host.

### Cloudflare Pages (what this is set up for)

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | from `.nvmrc` (22) |

Connect the GitHub repo once and every push to `main` redeploys automatically. The free
plan has unlimited bandwidth and unlimited custom domains, and permits commercial use.

Other hosts: **Netlify** — same build command and output directory. **Any web server** —
copy `dist/` to the web root.

> **A note on Vercel and GitHub Pages.** Vercel's free Hobby plan is licensed for
> non-commercial use only, so a clinic site does not qualify. GitHub Pages cannot serve
> from a private repository without a paid GitHub plan.

### The site URL

`site` in `astro.config.mjs` reads the **`SITE_URL`** environment variable and falls back
to the Pages subdomain:

```js
site: process.env.SITE_URL ?? 'https://agraayu.pages.dev',
```

When you attach a real domain, set `SITE_URL` in the host's environment variables
(Cloudflare: *Settings → Environment variables → Production*) and redeploy. Canonical
URLs, hreflang tags, the sitemap and Open Graph URLs all follow — there is no second place
to edit, because `src/pages/robots.txt.ts` generates `robots.txt` from the same value.

### Headers

`public/_headers` sets security headers and caching rules at the edge — hashed assets in
`/_astro/` are cached for a year, HTML always revalidates so content edits go live at
once. Cloudflare Pages and Netlify both read this file; it has no effect in `npm run dev`.

### Trailing slashes

The site builds with `trailingSlash: 'always'`, so `/services/` is the canonical URL.
Internal links, `<link rel="canonical">` and hreflang tags all match, which avoids a
redirect on every navigation. If you change that setting, change it in `astro.config.mjs`
and it flows through `localize()` in `src/i18n/utils.ts` automatically.

`dist/404.html` is served as the not-found page by Cloudflare Pages and Netlify.

---

## Project structure

```
src/
├── config/site.ts        ← clinic details (edit me first)
├── i18n/
│   ├── ui.ts             ← all interface text, en + hi
│   └── utils.ts          ← localize(), useTranslations(), pick(), formatDate()
├── data/                 ← page content, each field { en, hi }
├── lib/
│   ├── icons.ts          ← inline SVG icon set
│   ├── nav.ts            ← navigation structure
│   ├── hours.ts          ← opening-hours formatting and grouping
│   ├── blog.ts           ← post filtering, slugs, reading time, related posts
│   └── schema.ts         ← JSON-LD builders
├── content/blog/{en,hi}/ ← Markdown articles
├── content.config.ts     ← blog collection schema
├── layouts/Base.astro    ← <head>, SEO, structured data, header, footer
├── page-templates/       ← one implementation per page, takes a `lang` prop
├── components/           ← reusable UI
└── pages/                ← thin route wrappers: <About lang="en" />
    └── hi/               ← the same routes in Hindi
```

**Why `page-templates/`:** with 13 pages in 2 languages, duplicating page bodies would
guarantee they drift apart. Each file in `src/pages/` is three lines that delegate to a
shared template, so every page is written once and both languages stay identical in
structure.
