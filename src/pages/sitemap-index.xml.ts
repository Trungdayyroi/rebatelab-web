import type { APIRoute } from 'astro';
import site from '../data/site.json';

export const prerender = true;

export const GET: APIRoute = () => {
  const origin = site.siteUrl.replace(/\/$/, '');
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <sitemap>',
    `    <loc>${origin}/sitemap-0.xml</loc>`,
    '    <lastmod>2026-12-12</lastmod>',
    '  </sitemap>',
    '</sitemapindex>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
