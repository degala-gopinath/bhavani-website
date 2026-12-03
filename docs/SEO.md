# SEO implementation summary

## Technical SEO
- **Pre-rendering:** every route is rendered to static HTML at build time (`src/entry-server.jsx` → `scripts/prerender.mjs`). Crawlers get the full content and page-specific meta tags without running JavaScript. The browser then hydrates the page. This addresses the usual SEO weakness of a React single-page app.
- **Route-specific metadata:** set in `src/data/seo.js` and rendered by `src/utils/head.js`. Head tags update during client-side navigation too.
- **Indexing control:** staging builds always output `noindex,nofollow`, plus `robots.txt` with `Disallow: /`, plus an `X-Robots-Tag` header (`vercel.json` / `public/_headers`). Production allows indexing only when **all** of these are true: `npm run build:live`, `seo.indexable = true`, and `seo.siteUrl` is set.
- **Canonical URLs, `og:url` and `sitemap.xml`** are generated automatically once `seo.siteUrl` is set. No domain is invented.
- **robots.txt** is generated at build time.
- **404:** a branded `404.html` with `noindex`.
- **Favicons and manifest:** made from the selected horizontal monogram logo.
- **Performance:** self-hosted fonts, responsive WebP `srcset`, lazy loading, a high-priority preloaded hero image, and explicit width and height on every image (CLS 0.0004 measured).
- **Code splitting:** not used on purpose. The whole app is 75 KB gzipped, and splitting routes breaks the simple pre-render and hydrate setup.

## On-page SEO
| Route | Title | H1 |
|---|---|---|
| `/` | Bhavani Fashion Designing Institute \| Fashion Designing & Tailoring Classes in Dilsukhnagar, Hyderabad (**exact, from the brief**) | Dream It. Design It. Wear It! |
| `/courses` | Fashion Designing, Tailoring & Maggam Work Courses in Hyderabad \| Bhavani | Fashion designing, tailoring & creative courses in Hyderabad |
| `/boduppal` | Fashion Designing Classes in Boduppal, Hyderabad — New Branch \| Bhavani | Bhavani Fashion Designing — Now in Boduppal |
| `/gallery` | Gallery — Dress Designs, Aari & Maggam Work, Classroom \| Bhavani Hyderabad | Designs, embroidery & classroom moments |
| `/about` | About Bhavani — Fashion & Tailoring Training for Women in Hyderabad | Practical fashion & tailoring training for women in Hyderabad |
| `/testimonials` | Student Testimonials \| … (noindex, staging only) | Student testimonials |
| `/contact` | Contact & Admissions \| Bhavani Fashion Designing Institute, Dilsukhnagar | Contact & admissions |

- Every page has a unique meta description, one H1, and H2 → H3 in order. Each of the 12 courses has its own H2 with the exact course name, as the brief requires.
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `address`, `figure`/`figcaption`, `dl`, `time`, breadcrumbs, and a skip link. `lang="en-IN"`; Roman Telugu lines are marked `lang="te-Latn"`.
- Keywords used naturally: *fashion designing Dilsukhnagar, fashion designing Boduppal, tailoring classes Hyderabad, boutique training, blouse cutting and stitching, Aari work, Maggam work, fashion designing institute Hyderabad*. They appear in titles, headings, descriptions and alt text, without stuffing.
- Internal links: course anchors from the footer, “Enquire” links with the course pre-selected, branch links, and descriptive link text.

## Image SEO
- Descriptive filenames (kept from the supplied assets), descriptive alt text for every image (`src/data/assets.js`), and captions from the poster text.
- Decorative duplicates in the hero collage use `alt=""` and `aria-hidden`.

## Local SEO
- One consistent name, address and phone everywhere, all coming from `src/config/site.js` and `src/data/branches.js`.
- JSON-LD `EducationalOrganization` + `LocalBusiness`: confirmed Dilsukhnagar address, phone, Mon–Fri 10:00–17:00, `hasMap` (the approved Maps link), `sameAs` Instagram. It has **no** `aggregateRating`, reviews, coordinates or Boduppal address.
- JSON-LD `BreadcrumbList` on inner pages and an `ItemList` of `Course` on `/courses`.

## After launch: Google Search Console
1. Set `seo.siteUrl` and `seo.indexable = true`. Remove the `X-Robots-Tag` header (`vercel.json` / `public/_headers`). Run `npm run build:live` and deploy.
2. Go to <https://search.google.com/search-console>, add a **Domain** property, and verify it with the DNS TXT record your domain registrar provides.
3. Under **Sitemaps**, submit `https://<domain>/sitemap.xml`.
4. Use **URL inspection** on the Home and Courses pages and request indexing.
5. In the Google Business Profile for “Bhavani Fashion Designing”, add the website URL (the brief says to do this only after launch).

## Analytics (optional, after launch)
Do not add any tracking ID until Surya provides one.
- **Google Analytics 4:** create a property and copy the `G-XXXXXXX` ID. Add the standard `gtag.js` snippet to `index.html` just before `</head>`, and wrap it so it only loads in production (`VITE_SITE_ENV=production`).
- Useful events to set up: clicks on `tel:` links, `wa.me` links and Instagram links, plus enquiry-form submissions (call `gtag('event','generate_lead')` in `onSubmit` in `EnquiryForm.jsx`, just before WhatsApp opens).
- Mention the analytics in a privacy note if Bhavani requires one.
