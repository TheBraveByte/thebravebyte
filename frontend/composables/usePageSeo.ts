import { roles } from '~/data/career'
import { FOLDLABS, profiles, summary } from '~/data/site'

type Node = Record<string, unknown>

// Page metadata in one call, so no page falls back to the home page's title or description.
// Structured data says only what the visible page says.
export function usePageSeo(o: { title: string, description: string, type?: 'website' | 'article' | 'profile', published?: string, graph?: (site: string) => Node[] }) {
  const site = useRuntimeConfig().public.siteUrl
  // Search results cut titles at about 60 characters, so the name is added only where it fits.
  const named = `${o.title} | Yusuf Akinleye`
  const title = o.title.includes('Yusuf Akinleye') || named.length > 70 ? o.title : named
  useSeoMeta({
    title,
    description: o.description,
    ogTitle: title,
    ogDescription: o.description,
    ogType: o.type ?? 'website',
    twitterTitle: title,
    twitterDescription: o.description,
    articlePublishedTime: o.published,
  })
  const graph = o.graph?.(site)
  if (!graph) return
  // "</" is escaped so no text can close the script tag early.
  useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('</', '<\\/') }] })
}

const orgUrls: Record<string, string> = { Busha: 'https://busha.io', Rixl: 'https://rixl.com' }

// The full Person record, for the home and About pages. Other pages point to its @id.
export const personId = (site: string) => ({ '@id': `${site}/#person` })
export const personGraph = (site: string): Node[] => [
  {
    '@type': 'Person',
    ...personId(site),
    name: 'Yusuf Akinleye',
    url: `${site}/`,
    image: `${site}/img/work/yusuf-sq-800.webp`,
    jobTitle: 'Backend engineer',
    description: summary,
    worksFor: roles.filter(r => r.to === null && orgUrls[r.org]).map(r => ({ '@type': 'Organization', name: r.org, url: orgUrls[r.org] })),
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Ilorin' },
    knowsAbout: ['Backend engineering', 'Go', 'PostgreSQL', 'gRPC', 'Payments', 'Business verification', 'Video processing'],
    sameAs: profiles.map(p => p.href),
  },
  { '@type': 'Organization', '@id': `${site}/#foldlabs`, name: 'FoldLabs', url: FOLDLABS, founder: personId(site) },
]

export const crumbs = (site: string, trail: [name: string, path: string][]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + path })),
})
