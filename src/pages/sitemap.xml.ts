import type { APIRoute } from 'astro';
import { site } from '../data/site';

const pages = [
  {
    loc: '/',
    alternates: [
      { hreflang: 'es-CO', href: '/' },
      { hreflang: 'en', href: '/en/' },
      { hreflang: 'x-default', href: '/' },
    ],
    priority: '1.0',
  },
  {
    loc: '/en/',
    alternates: [
      { hreflang: 'es-CO', href: '/' },
      { hreflang: 'en', href: '/en/' },
      { hreflang: 'x-default', href: '/' },
    ],
    priority: '0.9',
  },
  {
    loc: '/privacidad/',
    alternates: [
      { hreflang: 'es-CO', href: '/privacidad/' },
      { hreflang: 'en', href: '/en/privacy/' },
    ],
    priority: '0.3',
  },
  {
    loc: '/en/privacy/',
    alternates: [
      { hreflang: 'es-CO', href: '/privacidad/' },
      { hreflang: 'en', href: '/en/privacy/' },
    ],
    priority: '0.3',
  },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const entries = pages
    .map((p) => {
      const full = new URL(p.loc, site.url).href;
      const alts = p.alternates
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${new URL(a.href, site.url).href}" />`)
        .join('\n');
      return [
        '  <url>',
        `    <loc>${full}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <priority>${p.priority}</priority>`,
        alts,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
