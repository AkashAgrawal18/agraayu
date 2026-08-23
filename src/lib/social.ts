import { site } from '../config/site';
import type { IconName } from './icons';

/**
 * Social links, derived from whatever keys exist in `site.social`.
 *
 * Add or remove a network in `src/config/site.ts` and the footer and contact
 * page follow automatically — nothing here needs touching, and a missing
 * network simply disappears rather than rendering a dead icon.
 *
 * To support a new network, add an entry here and a matching icon in
 * `src/lib/icons.ts`.
 */
const networks = {
  facebook: { icon: 'facebook', name: 'Facebook' },
  instagram: { icon: 'instagram', name: 'Instagram' },
  youtube: { icon: 'youtube', name: 'YouTube' },
} satisfies Record<string, { icon: IconName; name: string }>;

export interface SocialLink {
  href: string;
  icon: IconName;
  name: string;
}

const configured = site.social as Partial<Record<keyof typeof networks, string>>;

export const socialLinks: SocialLink[] = Object.entries(networks)
  .map(([key, meta]): SocialLink | null => {
    const href = configured[key as keyof typeof networks];
    return href ? { href, icon: meta.icon, name: meta.name } : null;
  })
  .filter((link): link is SocialLink => link !== null);
