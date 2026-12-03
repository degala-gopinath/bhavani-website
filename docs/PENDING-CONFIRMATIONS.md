# Pending confirmations: Surya / Bhavani checklist

> **Update 3 Dec 2026:** items 1, 2, 4 (location shown as "Boduppal, Hyderabad"), 5 and 7 are resolved on the site: fees/durations/eligibility are not published, Boduppal is open with the same hours as Dilsukhnagar, and student video testimonials are live. No pending labels appear on the website.

Updated 2 Dec 2026. The site is built with the brief's exact placeholders. **Production launch is blocked until every item marked 🔴 is resolved.**

## A. Information needed

| # | Item | From | Blocks launch | Where it goes |
|---|---|---|---|---|
| 1 | Fees **and** durations for all 12 courses | Bhavani | 🔴 | `src/data/courses.js` (`fee`, `duration`) |
| 2 | Course eligibility / “who it is for” per course (currently shows “Women and girls” + `[To confirm with Bhavani]`) | Bhavani | 🔴 | `src/data/courses.js` (`eligibility`) |
| 3 | Branch-wise course availability (which courses run at Boduppal) | Bhavani | 🔴 | `src/data/branches.js` → `boduppal.courses`; Boduppal page |
| 4 | Boduppal exact address | Bhavani | 🔴 | `src/data/branches.js` + JSON-LD |
| 5 | Boduppal working hours (must not assume Dilsukhnagar hours) | Bhavani | 🔴 | `src/data/branches.js` |
| 6 | Next batch dates for both branches | Bhavani | 🔴 | New field when supplied |
| 7 | Five genuine testimonials: student photo, name, course, quote, branch | Bhavani | 🟠 see conflict 3 | `src/data/testimonials.js` |
| 8 | Twenty approved student-work photos with captions (course + branch) | Bhavani | 🟠 | `assets-source/gallery/` → `src/data/assets.js` |
| 9 | Final logo approval. The **horizontal monogram** logo is in use because the client team selected it on 2 Dec 2026. Surya still needs to confirm it as the final approved file (Acceptance test 10). The favicon is cropped from the same logo's “B” mark. | Surya | 🔴 | `public/images/logo/` |
| 10 | Domain name | Surya | 🔴 | `seo.siteUrl` in `src/data/seo.js` |
| 11 | Hosting platform | Surya | 🔴 | See `docs/DEPLOYMENT.md` |
| 12 | Confirm **WhatsApp (+91 93913 18407)** as the enquiry destination. The site is frontend only, so the form sends via a pre-filled WhatsApp message. Then do a real test submission | Surya / Bhavani | 🔴 | `src/services/enquiry.js` |
| 13 | Stitching Services: are orders for frocks and dresses still taken? | Bhavani | 🔴 | `approvals.stitchingServicesPublic` |
| 14 | Duplicate carousel folder name: two Drive folders are both called “3” | Surya / Team | 🟠 | `src/data/carousels.js` |
| 15 | Approved carousel grouping and slide order. All 5 sets play as working carousels in the **staging review at the bottom of the Gallery page**, ready to approve | Surya | 🟠 | `src/data/carousels.js` |
| 16 | Poster & Carousel Services Sheet (27 Nov 2026), needed for captions and slide order. **Not supplied.** | Surya | 🟠 | Gallery captions, carousels |
| 17 | Final design approval and staging approval | Surya | 🔴 | — |
| 18 | Brand colours. The palette is sampled from the logo and posters (magenta #94033a, deep #5d001f, gold #e7a92b, cream #fdf6ec) and stays provisional until the branding is final. | Surya | 🟠 | `src/styles/index.css` |
| 19 | Whether the 29 design posters (“Designed at Bhavani Fashion Designing Institute”) may be labelled **student work** | Bhavani | 🟠 | Gallery captions (currently neutral) |

🔴 = blocks production launch · 🟠 = needed before the related section can go live; otherwise that section stays hidden or neutral

## B. Requirement conflicts (not resolved by guessing)

1. **Stitching Services: training course, commercial service, or both?** The brief lists it as Core course 7 (“Frocks and all types of dresses”) but also asks to “confirm orders still taken before presenting this as a public service”. A carousel slide (“Dressmaking & boutique skills”) presents “Stitching — frocks & all types of dresses” as a skill. *Current build:* it is listed as a course, with the brief's confirmation placeholder visible on its card.
2. **Should confirmed fees be shown publicly?** The brief says “No fees… all are [To confirm]” in its do-not-publish rules, while the course cards have a Fee / Duration field. *Current build:* placeholder only. Bhavani needs to decide whether fees will be published once confirmed.
3. **Can the site launch without testimonials?** The brief says to hide the section “until real testimonials arrive”. Section 12 lists testimonials among the launch blockers. *Current build:* the page, nav link and Home section are visible on staging only and hidden in the production build.
4. **Does Boduppal have its own Google Maps listing?** Only the Dilsukhnagar listing link is confirmed. *Current build:* Boduppal has no map link and is left out of structured data.

## C. Observations to verify

- Posters show the phone number as “9391318407”, which matches the confirmed number.
- Some carousel slides have numbers printed on them (for example “1/4” and “02 / 05”). They are recorded in `src/data/carousels.js` for reference only and **are not treated as approval**.
- The Brand Growth Plan (22 Nov 2026) was not supplied.
