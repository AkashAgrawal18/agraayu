import { ui, type UIKey } from './ui';

export const languages = {
  en: 'English',
  hi: 'हिन्दी',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** A value that exists in every supported language. */
export type Localized<T = string> = Record<Lang, T>;

/** Picks the current language out of a `{ en, hi }` object. */
export function pick<T>(value: Localized<T>, lang: Lang): T {
  return value[lang] ?? value[defaultLang];
}

/** Reads the active language out of a URL, e.g. /hi/services → 'hi'. */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  if (first in languages) return first as Lang;
  return defaultLang;
}

/**
 * Returns a `t('nav.home')` function for the given language.
 * Missing keys fall back to English rather than rendering blank.
 */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Turns a language-agnostic path into a localised one.
 *   localize('/services', 'en') → '/services/'
 *   localize('/services', 'hi') → '/hi/services/'
 *
 * The trailing slash matters: Astro builds directory-style output, so
 * `/services/` is the canonical URL. Emitting it here keeps internal links,
 * `<link rel="canonical">` and the hreflang alternates identical, and avoids a
 * redirect hop on every navigation.
 */
export function localize(path: string, lang: Lang): string {
  const clean = path === '/' ? '' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  return `${prefix}${clean}/`;
}

/** Strips the language prefix from a pathname: /hi/services → /services */
export function stripLang(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[0] && segments[0] in languages) segments.shift();
  return '/' + segments.join('/');
}

/** The same page in another language — powers the header language toggle. */
export function alternatePath(pathname: string, target: Lang): string {
  return localize(stripLang(pathname), target);
}

/** `hi` → `hi-IN`, for <html lang> and hreflang attributes. */
export function htmlLang(lang: Lang): string {
  return lang === 'hi' ? 'hi-IN' : 'en-IN';
}

/** Locale-correct date formatting for blog posts. */
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
