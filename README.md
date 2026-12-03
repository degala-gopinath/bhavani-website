# Bhavani Fashion Designing Institute — Website

**Dream It. Design It. Wear It!**

React 18 + Tailwind CSS 3 + Vite 5. **Frontend only** — no backend, no database, no server code. Seven pages, pre-rendered to static HTML at build time for SEO, hosted as plain static files.

> **Live build.** No pending, staging or coming-soon labels; no course fees, prices or durations.
> Both branches (Dilsukhnagar and Boduppal) are open, Monday to Friday, 10 am – 5 pm.
> Set the final domain in `src/data/seo.js` (`siteUrl`) to add canonical URLs and `sitemap.xml`.

---

## 1. Set up in VS Code (step by step)

1. Install **Node.js 18 or newer** (LTS from <https://nodejs.org>). Check with `node -v` in a terminal.
2. Unzip the project and open the folder in VS Code (**File → Open Folder…**).
3. Open the built-in terminal: **Terminal → New Terminal**.
4. Install dependencies (first time only):
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
   Open the address it prints (usually <http://localhost:5173>). Pages reload automatically when you save a file.
6. Make the production build (static files in `dist/`):
   ```bash
   npm run build
   ```
   This builds the site, pre-renders every page to HTML, and runs a **content check** that fails the build if any
   prohibited name, phone number, price, “lorem” text or raw PNG appears.
7. Preview the built site locally:
   ```bash
   npm run preview
   ```
   Then open <http://localhost:4173>.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm run build` | **Live** build → `dist/` (indexable, pre-rendered pages) |
| `npm run build:live` | Same live build, using `.env.live` |
| `npm run preview` | Serve `dist/` locally |
| `npm run images` | Optimise images from `assets-source/` into `public/images/` |

Recommended VS Code extensions: *ESLint*, *Tailwind CSS IntelliSense*, *Prettier*.

---

## 2. Project structure

```
├── public/                      Files copied to the site as-is
│   ├── images/
│   │   ├── logo/                Horizontal monogram logo (transparent WebP) + social share image
│   │   ├── posters/             10 posters        (-400 / -800 / 1080px WebP each)
│   │   ├── design-posters/      29 design posters
│   │   ├── carousels/           26 carousel images (in local working folders — order NOT approved)
│   │   ├── courses/  gallery/  hero/  testimonials/   empty, ready for future approved photos
│   ├── favicon.ico, favicon-32.png, apple-touch-icon.png, icon-192/512.png, site.webmanifest
│   ├── robots.txt               Staging: blocks all crawlers
│   └── _headers                 noindex + caching headers for Netlify / Cloudflare Pages
├── scripts/
│   ├── optimize-images.mjs      npm run images
│   ├── prerender.mjs            Writes one HTML file per page + robots.txt + sitemap.xml
│   └── check-content.mjs        Fails the build on prohibited content
├── src/
│   ├── config/site.js           ★ Phone, WhatsApp, Instagram, Maps, approval switches
│   ├── data/
│   │   ├── courses.js           ★ The 12 courses (fees/durations are placeholders)
│   │   ├── branches.js          ★ Dilsukhnagar + Boduppal
│   │   ├── assets.js            ★ Image registry — every image, its alt text and caption
│   │   ├── carousels.js         Carousel groups (all unapproved → not shown publicly)
│   │   ├── testimonials.js      Empty until genuine testimonials arrive
│   │   └── seo.js               ★ Page titles, descriptions, domain, indexing switch
│   ├── services/enquiry.js      Enquiry form → pre-filled WhatsApp message (no backend)
│   ├── utils/                   head.js (meta tags + JSON-LD), routes.js, motion.js
│   ├── components/              Header, Footer, CourseCard, EnquiryForm, Lightbox, Carousel, …
│   ├── pages/                   Home, Courses, Boduppal, Gallery, About, Testimonials, Contact, NotFound
│   ├── styles/                  index.css (brand colours at the top), fonts.js
│   ├── App.jsx                  Layout + routes
│   ├── main.jsx                 Browser entry
│   └── entry-server.jsx         Build-time pre-render entry
├── docs/                        Reports and checklists
├── .env / .env.example          Staging settings
└── .env.live                    Production settings (used by npm run build:live)
```

★ = the files you will edit most often.

---

## 3. Common updates (no JSX changes needed)

| Task | Edit |
|---|---|
| Change phone / WhatsApp text / Instagram / Maps link | `src/config/site.js` |
| Add fees or durations once confirmed | `src/data/courses.js` → replace `fee` / `duration` for that course |
| Add the Boduppal address and hours | `src/data/branches.js` → `boduppal.address` / `hours` (then update the placeholders in `BranchCards.jsx`, `Contact.jsx`, `Boduppal.jsx`, and add the branch to JSON-LD in `utils/head.js`) |
| Add a new image | Put the original in `assets-source/<folder>/<descriptive-name>.png`, run `npm run images`, add one `img(...)` line in `src/data/assets.js` |
| Change which images appear on Home / About | `heroImages`, `homePreview`, `instagramPreview`, `aboutImages` in `src/data/assets.js` |
| Add testimonials | `src/data/testimonials.js`, then `approvals.testimonials = true` in `src/config/site.js` |
| Publish a carousel | Confirm order, edit `src/data/carousels.js` (`approved: true`), set `approvals.carousels = true` |
| Change brand colours | CSS variables at the top of `src/styles/index.css` (+ `tailwind.config.js`) |
| Set the domain | `seo.siteUrl` in `src/data/seo.js` → canonical tags + sitemap.xml are generated automatically |

`assets-source/` (the raw originals) is **not** included in the delivery ZIP. To regenerate images, copy the
named WebP/PNG originals back into `assets-source/posters`, `assets-source/design-posters` and `assets-source/carousels`.

---

## 4. Environment settings

`.env` (staging — default):
```
VITE_SITE_ENV=staging
```
`.env.live` sets `VITE_SITE_ENV=production`, which hides the staging banner, the staging notes, the testimonial
page/section (until approved) and the carousel review panel.

**Enquiry form (frontend only):** after validating Name and Phone, the form opens WhatsApp to +91 93913 18407 with a
message containing the visitor's name, phone, course, branch and message. The visitor taps **Send** in WhatsApp to
complete the enquiry. Because a frontend-only site cannot confirm that Send was tapped, the page shows
“One more step — tap Send in WhatsApp” (with Call as a backup) instead of claiming the enquiry was received.
Logic: `src/services/enquiry.js`.

---

## 5. Animations & carousels

The motion is deliberately calm and consistent, and no animation library is used.

- **On page load:** the top of each page fades up gently using CSS only, so it doesn't wait for JavaScript. Code: `.intro` in `styles/motion.css`.
- **On scroll:** content fades up as it comes into view. Add `data-reveal` (and optionally `data-delay="80"`) to any element. Code: `utils/motion.js`.
- **Hover:** cards lift slightly, images zoom very gently, buttons rise by 2px and nav links get a gold underline.
- **Page change:** a quick 0.35 s fade.
- **Reduced motion:** when a visitor's device asks for less motion, nothing animates and nothing autoplays.

**Carousels** use `components/Carousel.jsx` (the engine) and `components/ImageCarousel.jsx` (images with the lightbox).
- **Behaviour:** they loop automatically every 5 s and have previous/next buttons, dots, swipe, ← → keys and a pause button. They pause on hover or focus and when off screen.
- **Phones:** the next slide peeks in from the side.
- **Speed:** only slides near the view load their images.
- **Two styles:** `slide`, used everywhere, and `fade`, used for the About classroom photos.

| Page | Carousel |
|---|---|
| Home | “Made at Bhavani” designs · Instagram posters · testimonials (staging only) |
| Courses | “Find your course” posters; each slide jumps to that course |
| Boduppal | Dresses & designs from the institute |
| Gallery | “The Bhavani lookbook” · approved carousel sets (none yet) · staging review of the 5 pending sets |
| About | Classroom & team photos (fade) |
| Testimonials | Testimonial cards (staging only) |
| Contact | None: this page is for the enquiry form |

The Home hero is a static image, as the brief requires. The 5 designed carousel sets stay off the public site until Surya approves their order; see `src/data/carousels.js`.

## 6. Further documents

- [`docs/PENDING-CONFIRMATIONS.md`](docs/PENDING-CONFIRMATIONS.md): checklist for Surya / Bhavani and the production blockers
- [`docs/ISSUES-AND-FIXES.md`](docs/ISSUES-AND-FIXES.md): problems found in the previous build and what was changed
- [`docs/SEO.md`](docs/SEO.md): SEO implementation summary, plus Search Console and analytics setup
- [`docs/TESTING-REPORT.md`](docs/TESTING-REPORT.md): what was tested, with passed, failed and blocked results
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md): how to deploy the staging site and how to launch production

## Signature motion update
Added finite hero zoom, gold accents, staggered decorative reveals, button shine, hover/focus effects and reduced-motion support (now in `src/styles/theme.css`). No new dependencies.

## Reference edition
Reference-inspired pink and gold design overrides are in `src/styles/theme.css`. Existing supplied imagery is retained; generated mockup photos and fictional testimonials are not used. Staging approvals remain unchanged.

## Styles and motion (final iteration)
- `src/styles/index.css`: base theme tokens and layout
- `src/styles/motion.css`: scroll reveals and carousels
- `src/styles/theme.css`: luxury palette, statistics cards, drifting background images, premium buttons and footer silk light. This replaces the earlier `luxury.css`, `signature-motion.css`, `reference-edition.css` and `performance.css`.
- `src/components/FloatingImages.jsx`: decorative approved design posters that drift behind the hero, page banners, the Why Bhavani section and the footer. They are hidden from screen readers, paused while off screen, and switched off for reduced motion.
- `src/components/StatsCounter.jsx`: counts derived from `data/courses.js` and `data/branches.js`. The Google rating shows only after `googleRating` is set in `config/site.js`.

## December 2026 update
- Removed every pending, staging and coming-soon label (including the course eligibility placeholder), the staging bar and the staging carousel review.
- Removed all course fees, prices and durations. The build fails if any of these labels, prices or the old Boduppal opening date reappear (`scripts/check-content.mjs`).
- Boduppal is shown as an operating branch with the same hours as Dilsukhnagar (Mon–Fri, 10 am – 5 pm); the old opening date and dated poster are gone.
- Testimonials are now student **videos only** (`src/data/testimonials.js`, `components/VideoTestimonials.jsx`) — no names, branches or descriptions. Videos are compressed to 720p MP4 and load only when a visitor taps play.
- Added the Painting, Pattern Making & Cutting and Chocolate Making course posters.
- Performance & SEO: pages are indexable, robots.txt allows crawling, font preloads, a separately cached vendor script, cache headers for images and videos, Boduppal branch in structured data, refreshed page descriptions.
- Motion: smooth in-page scrolling, a gold scroll-progress line, and animated video cards (reveal, hover lift, pulsing play button). Existing effects are unchanged, and everything respects reduced-motion settings.

## December 2026 update (round 2): motion
- **Opening:** a cinematic intro in `index.html` with silk light, golden threads drawing in, embroidery rings, sparkles and a logo reveal that opens like a curtain. It shows once per visit, closes when tapped, and is skipped for reduced-motion users.
- **Gallery:** all images sit in the same 4:5 frame and are shown whole, never cropped (`cols-uniform`).
- **Why Choose Bhavani:** content cards only, each with its own animated icon and a gentle float.
- **Motion styles:** everything new is in `src/styles/enhance.css`. Each page has its own entrance animation, button types each move differently, and cards respond to hover in different ways. Scroll reveals vary by section, and page titles get a gold highlight when a page opens.

## Final performance pass (client deployment)
Measured on a simulated mid-range phone (390px wide, 4× CPU slowdown) while scrolling:

| | Before | After |
|---|---|---|
| Scroll smoothness | 17–29 fps | **60 fps** |
| Main-thread blocking while scrolling | 2.2–3.3 s | **0 s** |
| Home LCP | 2.3 s | **0.5 s** |

- **Root cause fixed:** the scroll-progress line wrote a CSS variable on `<html>` every frame, which re-styled the whole page. It now updates only its own element (`utils/motion.js`).
- **Phones and tablets** (`enhance.css` → PERFORMANCE PROFILE): page transitions, scroll reveals, pop-ups and button tap feedback stay. Continuous background loops, drifting images, header blur and blur-based transitions are desktop-only.
- **Rendering below the fold:** sections below the fold skip rendering work until they come near the screen (`content-visibility`).
- **Opening intro:** 2.2 s on touch devices (3 s on desktop); tap to skip.
