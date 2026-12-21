# Mechanical-Business

Website for **Axion Professional Solutions** (Karachi), a mechanical & engineering company and civil contractor.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber · GSAP.

## Run

```bash
npm install
cp .env.example .env.local   # fill in enquiry email settings
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Where to edit content

Everything is in [`src/content/site.ts`](src/content/site.ts): company details, services, projects, industries, gallery.
Content lives in `src/content/site.ts`; photos are built from the Facebook export with `node scripts/build-media.mjs` (output: `public/work`, `src/content/media.generated.ts`).
Images live in `public/images/`.

## Features

- Cinematic 3D hero and a pinned scroll-driven fly-through (joint -> inside the duct -> out over the plant at dusk), built with Three.js / React Three Fiber; falls back to real photos without WebGL or with reduced motion, and stops rendering off-screen
- Interactive exploded 3D assembly viewer, self-drawing CAD-style drawings, Lenis smooth scrolling, scroll progress line, pinned horizontal process rail
- Dark and light themes (follows the system setting, with a manual toggle)
- Mobile-first layouts, WhatsApp button, enquiry form with server-side validation, honeypot, rate limit and safe file handling
- SEO: metadata, sitemap, robots, structured data

## Enquiry delivery

The form posts to `/api/enquiry` and emails the company via [Resend](https://resend.com). Set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`.
Without them the form tells visitors delivery is not configured (enquiries are not silently lost).

## Not built yet

Exploded-assembly viewer, blueprint-to-photo animation, interactive project 3D models, CMS (Sanity), multilingual, downloadable PDFs, news section, image lightbox.
