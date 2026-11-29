import manifest from '../../seo/route-lastmod.json';

export const SITE_BASE = 'https://www.teethdoneinturkey.co.uk';

// The sitemap is split by site section so Search Console's Page indexing
// report can be filtered per section (treatments, prices, guides, blog).
// Order matters: first match wins. Anything that matches no prefix — the
// home page, hubs like /reviews, trust pages — lands in "pages".
export const SITEMAP_SECTIONS = [
  { id: 'treatments', match: (r: string) => r === '/treatments' || r.startsWith('/treatments/') },
  { id: 'prices', match: (r: string) => r.startsWith('/prices/') || r === '/price-calculator' },
  {
    id: 'guides',
    match: (r: string) =>
      r === '/guides' || r.startsWith('/guides/') || r === '/travel-to-turkey' || r.startsWith('/travel-to-turkey/'),
  },
  { id: 'blog', match: (r: string) => r === '/blog' || r.startsWith('/blog/') },
  { id: 'pages', match: () => true },
] as const;

export type SitemapSectionId = (typeof SITEMAP_SECTIONS)[number]['id'];

type Entry = { route: string; url: string; lastmod: string };

const routes = (manifest as { routes: Record<string, { lastmod: string }> }).routes;

function sectionOf(route: string): SitemapSectionId {
  return SITEMAP_SECTIONS.find(({ match }) => match(route))!.id;
}

export function entriesFor(section: string): Entry[] {
  return Object.entries(routes)
    .filter(([route]) => sectionOf(route) === section)
    .map(([route, { lastmod }]) => ({
      route,
      // The home route is stored as "/" but canonicalised without a trailing slash.
      url: route === '/' ? SITE_BASE : `${SITE_BASE}${route}`,
      lastmod,
    }));
}

export function sectionLastmod(section: string): string | undefined {
  const dates = entriesFor(section).map((e) => e.lastmod).sort();
  return dates[dates.length - 1];
}
