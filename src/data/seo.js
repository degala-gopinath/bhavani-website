/*
 * SEO SETTINGS + per-page metadata.
 *
 * siteUrl   — the final domain, no trailing slash (e.g. 'https://www.example.in').
 *             Fill this in when the domain is live — canonical URLs, og:url, absolute
 *             structured-data URLs and sitemap.xml are generated automatically from it.
 * indexable — search engines may index the live build. Staging builds are always noindex.
 */
import {IS_STAGING} from '../config/site';
import {ogImage} from './assets';

export const seo = {
  siteUrl: '',
  indexable: true,
  siteName: 'Bhavani Fashion Designing Institute',
  locale: 'en_IN',
  ogImage,
  ogImageAlt: 'Bhavani Fashion Designing logo',
  themeColor: '#94033a'
};

/* Search engines may index the live (non-staging) build when indexable is true. */
export const canIndex = () => !IS_STAGING && seo.indexable;

export const pages = {
  '/': {
    title: 'Bhavani Fashion Designing Institute | Fashion Designing & Tailoring Classes in Dilsukhnagar, Hyderabad',
    description:
      'Practical fashion designing, tailoring, blouse cutting & stitching, Aari and Maggam work classes for women and girls in Dilsukhnagar, Hyderabad. Certificate provided. Branches in Dilsukhnagar and Boduppal.',
    crumb: 'Home',
    nav: 'Home'
  },
  '/courses': {
    title: 'Fashion Designing, Tailoring & Maggam Work Courses in Hyderabad | Bhavani',
    description:
      'All 12 courses at Bhavani Fashion Designing Institute, Hyderabad: Fashion Designing, Tailoring & Master Cutting, Blouse Cutting & Stitching, Aari & Maggam Work, Boutique Business Training, Fabric Painting, Block Printing and more.',
    crumb: 'Courses',
    nav: 'Courses'
  },
  '/boduppal': {
    title: 'Fashion Designing & Tailoring Classes in Boduppal, Hyderabad | Bhavani',
    description:
      'Fashion designing, tailoring, blouse stitching and Maggam work classes at the Bhavani Fashion Designing Institute Boduppal branch, Hyderabad. Mon–Fri, 10 am – 5 pm. Admissions open — call or WhatsApp +91 93913 18407.',
    crumb: 'Boduppal Branch',
    nav: 'Boduppal'
  },
  '/gallery': {
    title: 'Gallery — Dress Designs, Aari & Maggam Work, Classroom | Bhavani Hyderabad',
    description:
      'Browse dress and frock designs, Aari and Maggam embroidery, blouse ideas and classroom photos from Bhavani Fashion Designing Institute, Dilsukhnagar, Hyderabad.',
    crumb: 'Gallery',
    nav: 'Gallery'
  },
  '/about': {
    title: 'About Bhavani — Fashion & Tailoring Training for Women in Hyderabad',
    description:
      'Bhavani Fashion Designing Institute offers practical, hands-on fashion and tailoring training for women and girls in Hyderabad. Learn stitching and designing, get a certificate, and start earning or your own boutique.',
    crumb: 'About',
    nav: 'About'
  },
  '/testimonials': {
    title: 'Student Video Testimonials | Bhavani Fashion Designing Institute, Hyderabad',
    description: 'Watch students of Bhavani Fashion Designing Institute talk about learning fashion designing, tailoring and stitching in Hyderabad.',
    crumb: 'Testimonials',
    nav: 'Testimonials',
    gated: 'testimonials'
  },
  '/contact': {
    title: 'Contact & Admissions | Bhavani Fashion Designing Institute, Dilsukhnagar',
    description:
      'Admissions enquiry for Bhavani Fashion Designing Institute. Call or WhatsApp +91 93913 18407. Branches near Dilsukhnagar Metro Station (Hyderabad 500060) and in Boduppal. Mon–Fri, 10 am – 5 pm.',
    crumb: 'Contact & Admissions',
    nav: 'Contact'
  }
};

export const notFoundPage = {
  title: 'Page not found | Bhavani Fashion Designing Institute',
  description: 'This page could not be found. Explore courses or contact Bhavani Fashion Designing Institute, Hyderabad.',
  crumb: 'Page not found',
  noindex: true
};
