# Deployment

The hosting platform is **not yet confirmed** (pending Surya). The site is frontend only, with no server or database: a folder of static files (`dist/`), so it works on Vercel, Netlify, Cloudflare Pages or any static host. Configuration for Vercel (`vercel.json`) and Netlify / Cloudflare (`public/_headers`) is included.

## 1. Staging (now)
Staging must be **access-protected**. A `noindex` tag alone does not stop people from viewing the site.

### Vercel
1. Push the project to a private GitHub repository. Do not commit `node_modules`, `dist` or `.env.local`.
2. In Vercel, choose **Add New → Project → Import** that repository. Framework: *Vite*. Build command: `npm run build`. Output directory: `dist`.
3. Under **Settings → Deployment Protection**, turn on *Vercel Authentication* or *Password Protection*.
4. Share the protected staging link with Surya.

### Netlify
1. **Add new site → Import from Git**. Build command: `npm run build`. Publish directory: `dist`.
2. Under **Site configuration → Access control**, set password protection (or Basic Auth on supported plans).
3. `public/_headers` is applied automatically. Netlify serves `404.html` for unknown URLs.

### Manual upload (any static host)
Run `npm run build` and upload the **contents** of `dist/`. Make sure the host serves `404.html` for missing pages and `courses/index.html` for `/courses`.

## 2. Production launch (only after Surya approves)
Checklist, in order:
1. Every 🔴 item in `docs/PENDING-CONFIRMATIONS.md` is resolved.
2. Replace the placeholders with confirmed information. Remove `[To confirm]` text only once Bhavani has confirmed the facts.
3. WhatsApp is confirmed as the enquiry destination, and a **real test enquiry has arrived** on +91 93913 18407 (Acceptance test 3).
4. `src/data/seo.js`: set `siteUrl` to the confirmed domain and `indexable: true`.
5. Set `approvals.*` in `src/config/site.js` for each approved section.
6. Remove the `X-Robots-Tag` lines from `vercel.json` and `public/_headers`.
7. Build with **`npm run build:live`** (set this as the build command for the production deployment).
8. Connect the domain on the host and confirm HTTPS works.
9. Run all 10 acceptance tests again on a phone.
10. Submit the sitemap in Search Console (see `docs/SEO.md`).
