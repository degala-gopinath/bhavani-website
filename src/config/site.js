/*
 * SITE CONFIGURATION — the single place for business facts and on/off switches.
 * Every value here comes from the Bhavani Website Developer Brief (29 Nov 2026).
 * Do not add information that has not been confirmed by Surya / Bhavani.
 */

/* ---------- Environment ---------- */
// "production" (default) or "staging". Set VITE_SITE_ENV=staging in .env only for an internal preview.
export const SITE_ENV = import.meta.env.VITE_SITE_ENV === 'staging' ? 'staging' : 'production';
export const IS_STAGING = SITE_ENV !== 'production';

/* ---------- Approval switches (flip to true only after written approval) ---------- */
export const approvals = {
  testimonials: true, // genuine student video testimonials → /testimonials page, nav link and Home section
  carousels: false, // carousel grouping + slide order confirmed by Surya (Poster & Carousel Services Sheet)
  stitchingServicesPublic: false // Bhavani confirms Stitching Services orders are still taken
};

/* ---------- Business facts ---------- */
export const business = {
  name: 'Bhavani Fashion Designing Institute',
  shortName: 'Bhavani Fashion Institute',
  tagline: 'Dream It. Design It. Wear It!',
  summary:
    'Practical, hands-on fashion and tailoring training for women and girls — learn stitching and designing, and start your own boutique. Certificate provided.'
};

export const contact = {
  phoneDisplay: '+91 93913 18407', // the ONLY number to display anywhere
  phoneE164: '+919391318407',
  whatsappMessage: 'Hi, I want course details',
  instagramHandle: '@bhavanifashiondesigning',
  instagramUrl: 'https://www.instagram.com/bhavanifashiondesigning/',
  mapsUrl: 'https://maps.app.goo.gl/aupRnxskG684sqM86', // Google Maps place: "Bhavani Fashion Designing"
  mapsPlaceName: 'Bhavani Fashion Designing'
};

/* Ready-made links — use these instead of building URLs inside components. */
export const links = {
  call: `tel:${contact.phoneE164}`,
  whatsapp: `https://wa.me/${contact.phoneE164.replace('+', '')}?text=${encodeURIComponent(contact.whatsappMessage)}`,
  instagram: contact.instagramUrl,
  maps: contact.mapsUrl
};

/* Build a WhatsApp link with a custom message (used by the enquiry form fallback). */
export const whatsappWith = text => `https://wa.me/${contact.phoneE164.replace('+', '')}?text=${encodeURIComponent(text)}`;

// Set only after the client verifies the actual Google rating (number from 1 to 5).
export const googleRating = null;
