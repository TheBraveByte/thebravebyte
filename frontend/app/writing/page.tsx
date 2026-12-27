import { ArrowUpRight } from 'lucide-react'
import { Ask } from '@/components/Ask'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { NoteCard } from '@/components/NoteCard'
import { NewTab } from '@/components/OutLink'
import { Pieces } from '@/components/Pieces'
import { projectOf } from '@/data/work'
import { HASHNODE_BLOG, parseFeed, type Article } from '@/lib/hashnode'
import { notes } from '@/lib/notes'
import { pageMeta, personId, SITE } from '@/lib/seo'

// Regenerated hourly, so a new Hashnode post shows up here without a redeploy.
export const revalidate = 3600

export const metadata = pageMeta({
  title: 'Writing on Go and backend systems',
  description: 'Technical writing by Yusuf Akinleye: a tutorial for Earthly, the first guides to Rixl, notes on engineering decisions, and articles on Go and backend systems.',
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
          Technical writing for 2 companies, short notes on one engineering decision each, and
          longer articles on Go and backend systems.
        </p>
      </header>

      <section className="sec" aria-labelledby="w-companies">
        <h2 id="w-companies" className="sec-title">For companies</h2>
        <Pieces />
      </section>

      <section className="sec" aria-labelledby="w-notes">
        <h2 id="w-notes" className="sec-title">Notes</h2>
        <ul className="entries entries-notes">
          {notes.map(n => {
            const project = projectOf(n.slug)
            return <li key={n.slug} data-project={project?.slug}><NoteCard note={n} project={project} /></li>
          })}
        </ul>
      </section>

      <section className="sec" aria-labelledby="w-articles">
        <h2 id="w-articles" className="sec-title">Articles</h2>
        {articles.length > 0 ? (
          <ul className="entries">
            {articles.map(a => (
              <li key={a.href}>
                <a href={a.href} target="_blank" rel="noopener" className="entry">
                  <b>{a.title}&#8288;<ArrowUpRight className="arrow-ur ml-1 inline h-4 w-4" aria-hidden="true" /></b>
                  <time className="label" dateTime={a.date}>{fmt(a.date)}</time>
                  <NewTab />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="sec-body">
            The article list couldn’t be loaded just now. Everything is on{' '}
            <a href={HASHNODE_BLOG} target="_blank" rel="noopener" className="quiet-link">Hashnode<NewTab /></a>.
          </p>
        )}
      </section>

      <Ask>Hiring, or have a project in mind?</Ask>
    </div>
  )
}
