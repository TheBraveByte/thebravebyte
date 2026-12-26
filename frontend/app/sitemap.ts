import type { MetadataRoute } from 'next'
import { work } from '@/data/work'
import { published } from '@/lib/note-dates'
import { SITE } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/work', '/writing', '/about', ...work.map(w => `/work/${w.slug}`)]
  return [
    ...pages.map(path => ({ url: SITE + path })),
    // Only notes have a real date, so only they claim one.
    ...Object.entries(published).map(([slug, lastModified]) => ({ url: `${SITE}/writing/${slug}`, lastModified })),
  ]
}
