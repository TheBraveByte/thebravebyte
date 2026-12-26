import type { GraphNode } from '@/lib/seo'

export function JsonLd({ graph }: { graph: GraphNode[] }) {
  // "</" is escaped so no text can close the script tag early.
  const html = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('</', '<\\/')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: html }} />
}
