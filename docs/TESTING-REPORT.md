# Testing & validation report

Tested 2 Dec 2026 on the staging build (`npm run build` → `npm run preview`) with automated Chromium (Playwright) checks. Node 22, Vite 5.4.

Legend: ✅ passed · ❌ failed · ⛔ blocked by missing client information · ⚪ not run

## Build & runtime
| Check | Result |
|---|---|
| `npm install` | ✅ |
| `npm run dev`: pages render, no console errors or warnings | ✅ |
| `npm run build`: compile, SSR pre-render of 7 routes + 404, content check | ✅ (JS 75 KB gzipped, CSS 9 KB gzipped) |
| `npm run build:live`: testimonials route, nav and section removed; staging banner removed | ✅ |
| Browser console errors on all 8 routes × 7 widths | ✅ none |

## Responsive layout: 360 / 375 / 390 / 768 / 1024 / 1440 / 1920 px
| Check | Result |
|---|---|
| No horizontal scrolling on any route, at any width | ✅ (page width equals viewport in all 56 combinations) |
| Exactly one H1 per page | ✅ |
| Sticky mobile Call / WhatsApp / Enquire bar below 1024px; body padding stops it covering content | ✅ |
| Mobile menu opens, closes with Esc, locks scrolling | ✅ |
| Visual review of screenshots (Home, Courses, Boduppal, Gallery, Contact, About at 360 and 1440) | ✅ (fixed a hero overlap at desktop width during testing) |

## Functional
| Check | Result |
|---|---|
| Every `tel:` link is `tel:+919391318407` | ✅ |
| WhatsApp is `wa.me/919391318407` with “Hi, I want course details” | ✅ |
| Maps goes to `https://maps.app.goo.gl/aupRnxskG684sqM86` | ✅ (link checked; Google's own redirect not followed in the test environment) |
| Instagram goes to `instagram.com/bhavanifashiondesigning` | ✅ |
| All internal links return 200 | ✅ |
| Course “Enquire” pre-selects the course (`?course=aari-maggam-work`) | ✅ |
| Boduppal page form pre-selects Boduppal | ✅ |
| Course dropdown shows 12 courses + “Not sure” | ✅ |
| Validation: missing name/phone, invalid phone | ✅ |
| Valid submit opens WhatsApp to 919391318407 with “Hi, I want course details” + name, phone, course, branch, message | ✅ |
| Form page stays open; shows “tap Send in WhatsApp”, never a false “received” message; “Edit my details” keeps the values | ✅ |
| **Real enquiry received on WhatsApp** | ⛔ needs Surya / Bhavani to confirm WhatsApp as the destination and send a test from a phone |
| Gallery lightbox: opens, ← → keys work, Esc closes, focus returns | ✅ |
| Gallery filters | ✅ |
| Every content image has alt text | ✅ |

## Carousels & animation
| Check | Result |
|---|---|
| Autoplay advances; pauses on hover / focus; no autoplay while off screen | ✅ |
| Seamless loop last → first and first → last | ✅ |
| Previous / next buttons, dots, ← → keys, pause / play button | ✅ |
| Swipe on a touch phone moves the slide and does not open the lightbox | ✅ |
| Tap a slide → lightbox; course-poster slide → jumps to that course | ✅ |
| Cloned loop slides are hidden from screen readers and keyboard (`inert`) | ✅ |
| Reduced motion: all content visible at once, no autoplay | ✅ |
| No sideways scrolling, one H1 per page, no console errors on 8 routes × 7 widths | ✅ |
| Visual review of every page at 390px and 1440px | ✅ |

**Simulated slow phone** (390px, 4× slower CPU, 1.6 Mbps, 150 ms latency; local server):

| Page | First content | Largest content | CLS | Initial download | Scrolling |
|---|---|---|---|---|---|
| Home | 0.88 s | 1.37 s | 0.009 | 287 KB | 61 fps |
| Courses | 0.90 s | 1.54 s | 0 | 478 KB | 61 fps |
| Gallery | 0.91 s | 2.15 s | 0 | 777 KB | 59 fps |
| About | 0.84 s | 2.48 s | 0.008 | 323 KB | 61 fps |
| Boduppal | 0.76 s | 1.20 s | 0.009 | 398 KB | 61 fps |
| Contact | 0.76 s | 1.27 s | 0.009 | 287 KB | 61 fps |

## Performance (measured locally, without network throttling; indicative only)
| Page (390px) | LCP | CLS | Images loaded |
|---|---|---|---|
| Home | 0.19 s | 0.0004 | 6 on first load (lazy loading works), 368 KB after scrolling |
| Courses | 0.18 s | 0 | 287 KB |
| Gallery | 0.20 s | 0 | about 1.3 MB after scrolling 3000px |

- Largest image file: under 400 KB (enforced by the build). No raw PNG photos are shipped.
- **Lighthouse ⚪ not run.** It could not be launched in this environment. Run it in Chrome DevTools → Lighthouse (Mobile) on the deployed staging URL. The 90+ targets and Core Web Vitals (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1) are **not claimed as achieved** until measured on real hosting with mobile throttling.

## SEO
| Check | Result |
|---|---|
| Home title exactly as in the brief | ✅ |
| Unique title and description on each route | ✅ |
| Each of the 12 courses has an H2 with the exact course name | ✅ |
| Staging `noindex` + `robots.txt Disallow: /` | ✅ |
| JSON-LD has verified facts only, with no ratings | ✅ (content check blocks `aggregateRating`) |
| Canonical URLs + sitemap.xml | ⛔ domain not confirmed (generated automatically once set) |

## Brief acceptance tests (section 14)
| # | Test | Result |
|---|---|---|
| 1 | Call dials +91 93913 18407 | ✅ |
| 2 | WhatsApp opens to the same number with the prefilled message | ✅ |
| 3 | A test enquiry arrives at the confirmed destination | ⛔ WhatsApp destination to be confirmed and tested on a phone |
| 4 | Boduppal page shows “Starts 3 December 2026” and no invented address | ✅ |
| 5 | 12 courses, Core / Creative, no Cooking, no fees | ✅ |
| 6 | Maps link opens the Bhavani Fashion Designing listing | ✅ correct URL (final tap check on a phone recommended) |
| 7 | Instagram opens @bhavanifashiondesigning | ✅ |
| 8 | Site-wide search for “By Bhavani”, “8106741149”, “7671965684”, “lorem” finds nothing | ✅ (automated in every build) |
| 9 | Home and Gallery load quickly on mobile data, with no multi-MB PNGs | ✅ files optimised. ⚪ real mobile-network test pending on hosting |
| 10 | Header logo is the new logo Surya approved | ⛔ horizontal monogram in place, as chosen by the client team; Surya's final approval pending |

**Conclusion:** the site is ready for staging review. It is **not production-ready**. Blockers: confirmation of WhatsApp as the enquiry destination, domain and hosting, fees and durations, Boduppal address and hours, logo approval, Stitching Services confirmation, testimonials decision. See `PENDING-CONFIRMATIONS.md`.
