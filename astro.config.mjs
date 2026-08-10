// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Drives canonical URLs, hreflang alternates, the sitemap and Open Graph URLs.
  //
  // Set the SITE_URL environment variable in your host's dashboard when you
  // attach a real domain — no code change needed. Until then this falls back to
  // the free Cloudflare Pages subdomain.
  site: process.env.SITE_URL ?? 'https://agraayu.pages.dev',

  // Directory-style output (`/services/index.html`). `localize()` in
  // src/i18n/utils.ts emits matching trailing slashes so links, canonicals and
  // hreflang alternates all agree.
  trailingSlash: 'always',

  i18n: {
    locales: ['en', 'hi'],
    defaultLocale: 'en',
    routing: {
      // English lives at /about, Hindi at /hi/about
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-IN', hi: 'hi-IN' },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
