import type { UIKey } from '../i18n/ui';

export interface NavItem {
  /** Language-agnostic path — run it through `localize()` before rendering. */
  path: string;
  labelKey: UIKey;
}

/** Primary navigation, shown in the header. */
export const primaryNav: NavItem[] = [
  { path: '/about', labelKey: 'nav.about' },
  { path: '/services', labelKey: 'nav.services' },
  { path: '/doctors', labelKey: 'nav.doctors' },
  { path: '/gallery', labelKey: 'nav.gallery' },
  { path: '/blog', labelKey: 'nav.blog' },
  { path: '/contact', labelKey: 'nav.contact' },
];

/** Secondary links, footer only. */
export const secondaryNav: NavItem[] = [
  { path: '/testimonials', labelKey: 'nav.testimonials' },
  { path: '/faq', labelKey: 'nav.faq' },
  { path: '/appointment', labelKey: 'nav.appointment' },
  { path: '/privacy', labelKey: 'nav.privacy' },
];

export const homeItem: NavItem = { path: '/', labelKey: 'nav.home' };
