// Server-rendered WebPage + BreadcrumbList JSON-LD for pages that have no
// page-level schema of their own. Content-neutral: it only describes the page
// (name, URL, position in the site), never treatment, price or outcome claims.

const SITE_URL = 'https://www.teethdoneinturkey.co.uk';

type Crumb = { name: string; path: string };

type Props = {
  path: string;
  name: string;
  /** Section crumbs between Home and this page, e.g. [{ name: 'Travel to Turkey', path: '/travel-to-turkey' }]. */
  parents?: Crumb[];
  /** Schema.org page type. Omit to emit only the BreadcrumbList (page already has its own page schema). */
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
};

export default function PageJsonLd({ path, name, parents = [], type }: Props) {
  const url = `${SITE_URL}${path}`;
  const crumbs: Crumb[] = [{ name: 'Home', path: '/' }, ...parents, { name, path }];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${c.path}`,
      })),
    },
  ];

  if (type) {
    graph.unshift({
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name,
      inLanguage: 'en-GB',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}
