import { SITEMAP_SECTIONS, SITE_BASE, sectionLastmod } from '@/lib/sitemap-sections';

// Sitemap index. Kept at /sitemap.xml so robots.txt and the existing Search
// Console submission do not change. Child sitemaps come from src/app/sitemap.ts.
export const dynamic = 'force-static';

export function GET() {
  const items = SITEMAP_SECTIONS.map(({ id }) => {
    const lastmod = sectionLastmod(id);
    return [
      '<sitemap>',
      `<loc>${SITE_BASE}/sitemap/${id}.xml</loc>`,
      lastmod ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>` : '',
      '</sitemap>',
    ].join('\n');
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
