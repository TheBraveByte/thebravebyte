import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { NoteGlyph } from '@/components/NoteGlyph'
import { HASHNODE_BLOG, parseFeed, type Article } from '@/lib/hashnode'
import { notes } from '@/lib/notes'
import { pageMeta, personId, SITE } from '@/lib/seo'
import css from './page.module.css'

// Regenerated hourly, so a new Hashnode post shows up here without a redeploy.
export const revalidate = 3600

export const metadata = pageMeta({
  title: 'Writing on Go and backend systems',
  description: 'Engineering notes and articles by Yusuf Akinleye on Go, Postgres, payments, video encoding and moving a service back into the main application.',
  path: '/writing',
})

async function loadArticles(retries = 3): Promise<Article[]> {
  try {
    const res = await fetch(`${HASHNODE_BLOG}/rss.xml`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`Hashnode feed: ${res.status}`)
    return parseFeed(await res.text())
  } catch {
    if (!retries) return []
    await new Promise(done => setTimeout(done, 500))
    return loadArticles(retries - 1)
  }
}

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export default async function WritingPage() {
  const articles = await loadArticles()
  return (
    <div className="page pt-12 md:pt-16">
      <JsonLd graph={[{
        '@type': 'CollectionPage',
        url: `${SITE}/writing`,
        name: 'Writing',
        about: personId(),
        mainEntity: { '@type': 'ItemList', itemListElement: notes.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.title, url: `${SITE}/writing/${n.slug}` })) },
      }]} />
      <h1 className="page-title enter">Writing<Dot /></h1>
      <p className="lead enter mt-4 [--i:1]">
        Notes are short write-ups of one engineering decision. Articles are longer pieces on Go
        and backend systems, published on Hashnode.
      </p>

      <section className="rail mt-12" aria-labelledby="w-notes">
        <h2 id="w-notes" className="section-title" data-reveal>Notes</h2>
        <ul className="rows">
          {notes.map(n => (
            <li key={n.slug} data-reveal><Link href={`/writing/${n.slug}`} className={`${css.entry} ${css.note}`}><NoteGlyph slug={n.slug} /><span><b>{n.title}</b>{n.lesson}</span></Link></li>
          ))}
        </ul>
      </section>

      <section className="rail mt-12" aria-labelledby="w-articles">
        <h2 id="w-articles" className="section-title" data-reveal>Articles</h2>
        {articles.length > 0 ? (
          <ul className="rows">
            {articles.map(a => (
              <li key={a.href} data-reveal>
                <a href={a.href} target="_blank" rel="noopener" className={css.entry}>
                  <b>{a.title} <ArrowUpRight className="arrow-ur inline h-4 w-4" aria-hidden="true" /></b>
                  <time className="mt-1 block font-mono text-[14px] text-text-muted" dateTime={a.date}>{fmt(a.date)}</time>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-text-secondary">
            The article list couldn't be loaded just now. Everything is on{' '}
            <a href={HASHNODE_BLOG} target="_blank" rel="noopener" className="quiet-link">Hashnode</a>.
          </p>
        )}
      </section>
    </div>
  )
}
