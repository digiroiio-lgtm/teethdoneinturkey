import { MetadataRoute } from 'next';

import { SITEMAP_SECTIONS, entriesFor } from '@/lib/sitemap-sections';

// The URL list is not hand-maintained. seo/route-lastmod.json is regenerated
// from src/app on every build (`prebuild` → scripts/update-route-lastmod.mjs),
// so a new page is in the sitemap the moment it exists, and redirect stubs and
// noindex pages stay out of it automatically.
//
// Split into one child sitemap per section (/sitemap/<section>.xml). The index
// that lists them is served at /sitemap.xml by src/app/sitemap.xml/route.ts,
// so robots.txt and the Search Console submission keep the same URL.
//
// Only <loc> and <lastmod> are emitted. Google ignores <priority> and
// <changefreq>; `lastmod` tracks each page's own content fingerprint, so a URL
// keeps its date until that page is actually edited.

export async function generateSitemaps() {
  return SITEMAP_SECTIONS.map(({ id }) => ({ id }));
}

export default async function sitemap({ id }: { id: string }): Promise<MetadataRoute.Sitemap> {
  return entriesFor(id).map(({ url, lastmod }) => ({ url, lastModified: new Date(lastmod) }));
}
