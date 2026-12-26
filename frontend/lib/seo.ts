import type { Metadata } from 'next'
import { roles } from '@/data/career'
import { FOLDLABS, profiles, SITE, summary } from '@/data/site'

export { SITE }

export type GraphNode = Record<string, unknown>

interface PageMeta {
  title: string
  description: string
  path: string
  type?: 'website' | 'article' | 'profile'
  published?: string
}

// Page metadata in one call, so no page falls back to the home page's title or description.
export function pageMeta({ title: name, description, path, type = 'website', published }: PageMeta): Metadata {
  // Search results cut titles at about 60 characters, so the name is added only where it fits.
  const named = `${name} | Yusuf Akinleye`
  const title = name.includes('Yusuf Akinleye') || named.length > 70 ? name : named
  const url = SITE + path
  const images = [{ url: `${SITE}/og.png`, width: 1200, height: 630, alt: 'I build backends that know what to do when things go wrong. Yusuf Akinleye, backend engineer. Beside it, a drawing of 4 workers encoding a video: 1 crashes and another takes over its piece.' }]
  const shared = { title, description, url, siteName: 'Yusuf Akinleye', images }
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: type === 'article' ? { ...shared, type, publishedTime: published } : { ...shared, type },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE}/og.png`] },
  }
}

const orgUrls: Record<string, string> = { Busha: 'https://busha.io', Rixl: 'https://rixl.com' }

// The full Person record, for the home and About pages. Other pages point to its @id.
// Structured data says only what the visible page says.
export const personId = () => ({ '@id': `${SITE}/#person` })
export const personGraph = (): GraphNode[] => [
  {
    '@type': 'Person',
    ...personId(),
    name: 'Yusuf Akinleye',
    url: `${SITE}/`,
    image: `${SITE}/img/work/yusuf-sq-800.webp`,
    jobTitle: 'Backend engineer',
    description: summary,
    worksFor: roles.filter(r => r.to === null && orgUrls[r.org]).map(r => ({ '@type': 'Organization', name: r.org, url: orgUrls[r.org] })),
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Ilorin' },
    knowsAbout: ['Backend engineering', 'Go', 'PostgreSQL', 'gRPC', 'Payments', 'Business verification', 'Video processing'],
    sameAs: profiles.map(p => p.href),
  },
  { '@type': 'Organization', '@id': `${SITE}/#foldlabs`, name: 'FoldLabs', url: FOLDLABS, founder: personId() },
]

export const crumbs = (trail: [name: string, path: string][]): GraphNode => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
})
