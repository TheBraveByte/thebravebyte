import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { NoteGlyph } from '@/components/NoteGlyph'
import { HASHNODE_BLOG, parseFeed, type Article } from '@/lib/hashnode'
import { notes } from '@/lib/notes'
import { pageMeta, personId, SITE } from '@/lib/seo'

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
    <div className="page writing">
      <JsonLd graph={[{
        '@type': 'CollectionPage',
        url: `${SITE}/writing`,
        name: 'Writing',
        about: personId(),
        mainEntity: { '@type': 'ItemList', itemListElement: notes.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.title, url: `${SITE}/writing/${n.slug}` })) },
      }]} />
      <header className="page-head">
        <h1 className="page-title enter">Writing<Dot /></h1>
        <p className="intro enter [--i:1]">
          Notes are short write-ups of one engineering decision. Articles are longer pieces on Go
          and backend systems, published on Hashnode.
        </p>
      </header>

      <section className="sec" aria-labelledby="w-notes">
        <h2 id="w-notes" className="sec-title" data-reveal>Notes</h2>
        <ul className="entries entries-notes">
          {notes.map(n => (
            <li key={n.slug} data-reveal><Link href={`/writing/${n.slug}`} className="entry"><NoteGlyph slug={n.slug} /><b>{n.title}</b><span className="entry-text">{n.lesson}</span></Link></li>
          ))}
        </ul>
      </section>

      <section className="sec" aria-labelledby="w-articles">
        <h2 id="w-articles" className="sec-title" data-reveal>Articles</h2>
        {articles.length > 0 ? (
          <ul className="entries">
            {articles.map(a => (
              <li key={a.href} data-reveal>
                <a href={a.href} target="_blank" rel="noopener" className="entry">
                  <b>{a.title} <ArrowUpRight className="arrow-ur inline h-4 w-4" aria-hidden="true" /></b>
                  <time className="label" dateTime={a.date}>{fmt(a.date)}</time>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="sec-body">
            The article list couldn’t be loaded just now. Everything is on{' '}
            <a href={HASHNODE_BLOG} target="_blank" rel="noopener" className="quiet-link">Hashnode</a>.
          </p>
        )}
      </section>
    </div>
  )
}
