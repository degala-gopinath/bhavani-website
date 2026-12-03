# Issues found in the previous build and corrections made

Base: `bhavani-exact-design` (React + Tailwind + Vite with pre-rendering). The stack, the pre-render approach and the correct business facts were **kept**. Everything below was improved.

| # | Issue in the existing build | Why it mattered | Correction |
|---|---|---|---|
| 1 | One 537-line `App.jsx` held every page and component; `data.js` mixed facts, SEO and assets | Hard for a junior developer to maintain | Split into `config/`, `data/`, `services/`, `utils/`, `components/` (15) and `pages/` (8) |
| 2 | **No images were used.** `assets` was empty and every image slot was a placeholder | Site looked unfinished; the brief requires Drive images | All 65 non-logo assets optimised to WebP (400/800/1080px) and registered in `src/data/assets.js` with alt text and captions |
| 3 | No logo; a text “B” stood in for it | Brief requires the new logo in the header and footer | Horizontal monogram logo (client team's choice), with the white background removed to transparent WebP and used in the header and footer; favicon set and share image made from it |
| 4 | Colours were “provisional reference” maroon and blush, not sampled from brand files | Brief: colours must come from the logo and posters | Palette sampled from the logo and poster pixels: #94033a, #5d001f, #e7a92b, #fdf6ec |
| 5 | **Autoplaying hero slider** on Home, plus 5 other autoplay carousels | Brief: “No heavy sliders” on the home page; also hurts performance and accessibility | Static editorial hero. Autoplay removed everywhere. One lightweight, manual carousel component, used only for approved carousels |
| 6 | Home showed all 12 courses in a carousel | Brief: show **6** course cards + “See all 12 courses” | Six featured cards in the order the brief gives |
| 7 | Stats counter with “100% Practical” and “5 days a week” | Unconfirmed marketing claims | Removed |
| 8 | CTA said “Limited seats per batch” | Invented claim | Removed. CTA now uses the brief's “Admissions Open – DM / Call Now” |
| 9 | Courses page used H3 for course names | Brief: “one H2 per course with the exact course name” | Each course name is an H2; group titles are not headings |
| 10 | Enquiry form was **permanently disabled** | Brief: the form must work end to end | Frontend-only form: validation (required fields, Indian mobile format), a spam trap, then WhatsApp opens with all details pre-filled. The page asks the visitor to tap Send and never claims the enquiry was received |
| 11 | Pre-selection put full course names (with “&” and “—”) in URLs and read them during render, so the server and browser HTML could differ | Long, fragile URLs and a hydration risk | `?course=<slug>` and `?branch=` are applied after hydration; the Boduppal page form defaults to Boduppal |
| 12 | Testimonial placeholder text appeared on the Home page and in the public navigation | Brief: hide until approved | Gated by `approvals.testimonials`: visible on staging for review, removed from the production build (route, nav and section) |
| 13 | Google Fonts loaded with render-blocking CSS from another server | Slower first paint on mobile data | Fonts self-hosted with `@fontsource` (Latin subset, 6 weights) |
| 14 | Scroll progress bar, sparkles, ticker, count-up and an infinite shine animation | “Avoid excessive animations” | Kept only a subtle scroll-reveal and page fade. Everything respects reduce-motion |
| 15 | Floating WhatsApp bubble **and** a mobile bar, both on screen | Duplicate controls covering content | One sticky mobile bar (Call / WhatsApp / Enquire) with body padding so nothing is hidden behind it |
| 16 | Risk of a hydration mismatch when a host serves the wrong HTML for a URL (seen when testing with a fallback server) | Console errors and a React re-render | The pre-rendered page records its route; the app hydrates only on a match and renders cleanly otherwise |
| 17 | No favicon or manifest from an approved logo (`favicon.svg` was generic) | Branding | `favicon.ico`, 32px PNG, Apple touch icon, 192/512 icons, `site.webmanifest` |
| 18 | No Open Graph image | Plain link previews on WhatsApp and Instagram | 1200×630 share image made from the logo |
| 19 | The 404 page was a bare heading | Brief: a professional 404 | Branded 404 with helpful links, served as `404.html` |
| 20 | No automated check for prohibited content | Acceptance test 8 was manual only | `scripts/check-content.mjs` fails the build on prohibited names, numbers, prices, “lorem”, Cooking, Entertainment, rating data, raw PNGs or images over 400 KB |
| 21 | `serve` dependency used only for preview | Unnecessary dependency | Replaced with the built-in `vite preview` |
| 22 | The mobile menu had no Escape key, no backdrop and no scroll lock | Usability and accessibility | All three added. Toggle with `aria-expanded` |
| 23 | Gallery had no lightbox or filtering | Brief requirements | Accessible `<dialog>` lightbox (focus trap, Esc, ← →) plus filter chips for confirmed groupings |
| 24 | Footer “Popular courses” all linked to `/courses` | Weak internal linking | Each link goes to that course's anchor (`/courses#slug`) |

## Refinement pass (2 Dec 2026, after client feedback: “slow, mobile not good, movements not good”)
- **Removed heavy effects:**
  - the page “curtain”, drifting gradient blobs and twinkling sequins
  - the animated thread, rotating badge and tilted marquee ribbon
  - 3D tilt cards, mouse parallax and the 3D coverflow carousel
  - the scroll-progress bar and the header backdrop blur, which is costly on Android
- **One calm motion language:** a gentle fade-up on scroll, CSS-only intros at the top of each page, light hover lifts and a quick page fade.
- **One carousel style everywhere:** clean sliding cards, with the next card peeking in on phones. Images load only when a slide is near the view.
- **Rebuilt stylesheet:** one spacing scale, equal-height card grids, consistent radii and shadows, light tinted sections instead of heavy dark panels, and the hero headline on three clean lines.
- **Result on a simulated slow phone (4× CPU, 1.6 Mbps, 150 ms latency):** 59–61 fps scrolling and largest content within 1.2–2.5 s.

## Things deliberately **not** done (to avoid inventing information)

- No fees, durations, batch dates, eligibility, Boduppal address or hours, testimonials, ratings, student counts or founding year.
- The 29 design posters are **not** labelled “student work”. Captions use the text printed on each poster.
- Course images are assigned only where the poster itself names the course. Fashion Designing, Pattern Making, Painting and Chocolate Making show an icon tile instead.
- The 5 designed carousel sets are not published, because their order and grouping are unapproved. Public carousels use only individual images whose order doesn't matter (design posters, course posters, classroom photos). The pending sets play only in the staging review on the Gallery page.
- No carousel on the Contact page (it's for the form), and no hero slider on Home (brief: no heavy sliders).
- No animation library: CSS transitions are lighter and smoother on budget phones.
- The other five logo files were not added to the site.
- No Google Maps iframe was embedded: the confirmed short link cannot be embedded, and building an embed from the address could pin the wrong place.
