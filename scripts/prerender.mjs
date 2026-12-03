/*
 * Build-time pre-rendering (runs automatically in `npm run build`).
 * Writes a complete HTML file for every page, so search engines and social previews
 * see the real content and page-specific meta tags without running JavaScript.
 * Also writes robots.txt, sitemap.xml (only once a domain is set) and 404.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const {render, routes, seo, canIndex} = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Preload the Home hero image (Largest Contentful Paint) so it starts downloading immediately.
const heroPreload =
  '<link rel="preload" as="image" fetchpriority="high" href="/images/posters/blouse-cutting-maggam-work-800.webp" ' +
  'imagesrcset="/images/posters/blouse-cutting-maggam-work-400.webp 400w, /images/posters/blouse-cutting-maggam-work-800.webp 800w, /images/posters/blouse-cutting-maggam-work.webp 1080w" ' +
  'imagesizes="(min-width: 1024px) 400px, (min-width: 640px) 60vw, 82vw"/>';

// Inner pages: preload the banner background (their largest visible element).
const bannerPreload = '<link rel="preload" as="image" fetchpriority="high" href="/images/design-posters/gold-branch-aari-maggam-work-800.webp"/>';

// Preload the two fonts used above the fold (body + headings) so text renders in its final font sooner.
const assetsDir = path.join(dist, 'assets');
const fontFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
const fontPreload = [/^jost-latin-400-normal-.*\.woff2$/, /^playfair-display-latin-600-normal-.*\.woff2$/]
  .map(re => fontFiles.find(f => re.test(f)))
  .filter(Boolean)
  .map(f => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin/>`)
  .join('\n    ');

const page = url => {
  const {html, head} = render(url);
  return template
    .replace(/<!--head-->[\s\S]*?<!--\/head-->/, head + '\n    ' + (url === '/' ? heroPreload : bannerPreload) + (fontPreload ? '\n    ' + fontPreload : ''))
    .replace('<div id="root">', `<div id="root" data-prerendered="${url}">`)
    .replace('<!--app-->', html);
};

for (const url of routes) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, page(url));
  console.log('  prerendered', url);
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404'));
console.log('  prerendered 404.html');

// robots.txt — allows crawling on the live build (Sitemap line added once seo.siteUrl is set).
const site = (seo.siteUrl || '').replace(/\/$/, '');
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  canIndex() ? `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}` : 'User-agent: *\nDisallow: /\n'
);

// sitemap.xml — needs absolute URLs, so it is only generated once seo.siteUrl is set.
if (site) {
  const today = new Date().toISOString().slice(0, 10);
  const {pages} = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
  const urls = routes
    .filter(u => !pages[u].noindex)
    .map(u => `  <url><loc>${site}${u}</loc><lastmod>${today}</lastmod></url>`);
  fs.writeFileSync(path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  console.log('  sitemap.xml written');
} else {
  console.log('  seo.siteUrl is empty → set it in src/data/seo.js to add canonical URLs and sitemap.xml');
}
console.log(canIndex() ? '  robots: indexing allowed' : '  robots: noindex (staging / not approved)');
fs.rmSync(ssrDir, {recursive: true, force: true});
