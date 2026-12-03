/*
 * Page <head> tags: title, description, robots, canonical, Open Graph, Twitter and
 * structured data (schema.org JSON-LD). Used by the build-time prerenderer (headTags)
 * and in the browser while navigating (applyHead).
 * Structured data contains VERIFIED facts only — no ratings, no reviews, no prices.
 */
import {business, contact} from '../config/site';
import {branches} from '../data/branches';
import {courses} from '../data/courses';
import {seo, pages, notFoundPage, canIndex} from '../data/seo';
import {logo} from '../data/assets';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = path => (seo.siteUrl ? seo.siteUrl.replace(/\/$/, '') + path : null);

export const pageMeta = path => pages[path] || notFoundPage;
const robotsFor = path => (canIndex() && !pageMeta(path).noindex ? 'index,follow,max-image-preview:large' : 'noindex,nofollow');

export function structuredData(path) {
  const dsn = branches.dilsukhnagar;
  const bdp = branches.boduppal;
  const hours = [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '10:00',
    closes: '17:00'
  }];
  const org = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    name: business.name,
    alternateName: business.shortName,
    slogan: business.tagline,
    description: pages['/'].description,
    telephone: contact.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: dsn.address.line,
      addressLocality: 'Dilsukhnagar, Hyderabad',
      addressRegion: 'Telangana',
      postalCode: dsn.address.postalCode,
      addressCountry: 'IN'
    },
    openingHoursSpecification: hours,
    hasMap: contact.mapsUrl,
    department: [{
      '@type': 'EducationalOrganization',
      name: `${business.name} — ${bdp.name}`,
      telephone: contact.phoneE164,
      address: {'@type': 'PostalAddress', addressLocality: 'Boduppal, Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN'},
      openingHoursSpecification: hours
    }],
    sameAs: [contact.instagramUrl],
    areaServed: 'Hyderabad'
  };
  if (abs('/')) {
    org['@id'] = abs('/') + '#organization';
    org.url = abs('/');
    org.logo = abs(logo.src);
    org.image = abs(seo.ogImage);
  }
  const data = [org];

  if (path !== '/' && pages[path]) {
    data.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', ...(abs('/') && {item: abs('/')})},
        {'@type': 'ListItem', position: 2, name: pageMeta(path).crumb, ...(abs(path) && {item: abs(path)})}
      ]
    });
  }

  if (path === '/courses') {
    data.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Courses at ${business.name}`,
      itemListElement: courses.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Course',
          name: c.name,
          description: c.detail,
          provider: {'@type': 'EducationalOrganization', name: business.name, sameAs: contact.instagramUrl}
        }
      }))
    });
  }
  return data;
}

function tagList(path) {
  const m = pageMeta(path);
  const url = abs(path);
  const image = abs(seo.ogImage) || seo.ogImage;
  return [
    ['title', m.title],
    ['meta', {name: 'description', content: m.description}],
    ['meta', {name: 'robots', content: robotsFor(path)}],
    url && ['link', {rel: 'canonical', href: url}],
    ['meta', {property: 'og:type', content: 'website'}],
    ['meta', {property: 'og:site_name', content: seo.siteName}],
    ['meta', {property: 'og:locale', content: seo.locale}],
    ['meta', {property: 'og:title', content: m.title}],
    ['meta', {property: 'og:description', content: m.description}],
    url && ['meta', {property: 'og:url', content: url}],
    ['meta', {property: 'og:image', content: image}],
    ['meta', {property: 'og:image:width', content: '1200'}],
    ['meta', {property: 'og:image:height', content: '630'}],
    ['meta', {property: 'og:image:alt', content: seo.ogImageAlt}],
    ['meta', {name: 'twitter:card', content: 'summary_large_image'}],
    ['meta', {name: 'twitter:title', content: m.title}],
    ['meta', {name: 'twitter:description', content: m.description}],
    ['meta', {name: 'twitter:image', content: image}]
  ].filter(Boolean);
}

/* Head tags as an HTML string — used by scripts/prerender.mjs */
export function headTags(path) {
  const html = tagList(path).map(([tag, val]) => {
    if (tag === 'title') return `<title>${esc(val)}</title>`;
    const attrs = Object.entries(val).map(([k, v]) => `${k}="${esc(v)}"`).join(' ');
    return `<${tag} ${attrs} data-head/>`;
  });
  structuredData(path).forEach(d =>
    html.push(`<script type="application/ld+json" data-head>${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`));
  return html.join('\n    ');
}

/* Browser: replace the managed head tags when the route changes. */
export function applyHead(path) {
  if (typeof document === 'undefined') return;
  document.head.querySelectorAll('[data-head]').forEach(el => el.remove());
  for (const [tag, val] of tagList(path)) {
    if (tag === 'title') { document.title = val; continue; }
    const el = document.createElement(tag);
    Object.entries(val).forEach(([k, v]) => el.setAttribute(k, v));
    el.setAttribute('data-head', '');
    document.head.appendChild(el);
  }
  structuredData(path).forEach(d => {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.setAttribute('data-head', '');
    s.textContent = JSON.stringify(d);
    document.head.appendChild(s);
  });
}
