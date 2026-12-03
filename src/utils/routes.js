/* Which pages exist in this build, and the navigation menu built from them. */
import {approvals, IS_STAGING} from '../config/site';
import {pages} from '../data/seo';

// A gated page (e.g. Testimonials) is visible on staging for review, and on production only after approval.
export const isEnabled = path => {
  const page = pages[path];
  if (!page) return false;
  if (!page.gated) return true;
  return approvals[page.gated] || IS_STAGING;
};

export const showTestimonials = () => isEnabled('/testimonials');

export const enabledRoutes = Object.keys(pages).filter(isEnabled);

export const navItems = enabledRoutes.map(path => ({path, label: pages[path].nav}));
