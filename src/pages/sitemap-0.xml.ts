import type { APIRoute } from 'astro';
import site from '../data/site.json';
import { ALL_ROUTE_ENTRIES } from '../i18n/routes';

export const prerender = true;

export const GET: APIRoute = () => {
  const origin = site.siteUrl.replace(/\/$/, '');
  const urls: string[] = [];

  for (const entry of ALL_ROUTE_ENTRIES) {
    const enUrl = `${origin}${entry.en}`;
    const viUrl = `${origin}${entry.vi}`;
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="vi" href="${viUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
    ].join('\n');

    for (const loc of [enUrl, viUrl]) {
      urls.push(
        [
          '  <url>',
          `    <loc>${loc}</loc>`,
          `    <lastmod>${entry.lastmod}</lastmod>`,
          `    <changefreq>${entry.changefreq}</changefreq>`,
          `    <priority>${entry.priority}</priority>`,
          alternates,
          '  </url>',
        ].join('\n')
      );
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
