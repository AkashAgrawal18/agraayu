import type { APIRoute } from 'astro';

/**
 * robots.txt is generated rather than kept in /public so the `Sitemap:` line
 * always matches the `site` value in astro.config.mjs. Change the domain (or
 * set SITE_URL) and this follows automatically — no second place to update.
 */
export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://agraayu.pages.dev')).origin;

  const body = `User-agent: *
Allow: /

# Legal pages carry noindex already; keep them out of crawl budget too.
Disallow: /privacy/
Disallow: /hi/privacy/

Sitemap: ${origin}/sitemap-index.xml
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
