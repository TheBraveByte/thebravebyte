import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Crumbs } from '@/components/Crumbs'
import { Dot } from '@/components/Dot'
import { EndNav } from '@/components/EndNav'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { JsonLd } from '@/components/JsonLd'
import { OutLink } from '@/components/OutLink'
import { WhenThen } from '@/components/WhenThen'
import { findWork, work } from '@/data/work'
import { findNote } from '@/lib/notes'
import { crumbs, pageMeta, personId, SITE } from '@/lib/seo'
import { exhibits } from './exhibits'
import css from './page.module.css'

interface Props { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => work.map(({ slug }) => ({ slug }))

const load = async (params: Props['params']) => findWork((await params).slug) ?? notFound()

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await load(params)
  return pageMeta({
    title: `${item.name}: ${item.headline.charAt(0).toLowerCase()}${item.headline.slice(1)}`,
    // Search results cut descriptions at about 160 characters.
    description: `${item.what} ${item.myRole}`.length > 160 ? item.what : `${item.what} ${item.myRole}`,
    path: `/work/${item.slug}`,
  })
}

export default async function ProjectPage({ params }: Props) {
  const item = await load(params)
  const next = work[(work.indexOf(item) + 1) % work.length] ?? item
  const note = item.note ? findNote(item.note) : undefined
  const exhibit = exhibits[item.slug]
  const facts = [
    ['Role', item.role],
    ['Type', item.context],
    ['When', item.duration ?? item.years],
    ['Built with', item.stack],
  ]
  const url = `${SITE}/work/${item.slug}`
  const about = { name: item.name, description: item.what, url, author: personId() }
  const source = item.links.find(l => l.label === 'View source')

  return (
    <article className="page pt-8 md:pt-12">
      <JsonLd graph={[
        crumbs([['Work', '/work'], [item.name, `/work/${item.slug}`]]),
        // Code is only claimed where a visitor can open it. Everything else is a page about work.
        source
          ? { '@type': 'SoftwareSourceCode', ...about, codeRepository: source.href, programmingLanguage: 'Go' }
          : { '@type': 'WebPage', ...about },
      ]} />
      <Crumbs to="/work" label="Work" current={item.name} />
      <h1 className="page-title enter mt-3 [--i:1]">{item.name}<Dot /></h1>
      <p className="enter mt-4 max-w-[42rem] text-pretty text-[1.0625rem] leading-snug text-text [--i:2]">{item.what}</p>
      <p className="lead enter mt-3 [--i:3]">{item.myRole}</p>
      {item.links.length > 0 && (
        <p className="enter mt-3 flex flex-wrap gap-x-6 font-medium [--i:4]">
          {item.links.map(l => <OutLink key={l.href} {...l} className="act" />)}
        </p>
      )}

      {exhibit && !exhibit.title && <div className="mt-10" data-reveal>{exhibit.show}</div>}
      {exhibit?.title && (
        <section className={`${css.exhibit} mt-10`} aria-labelledby="exhibit" data-reveal>
          <div>
            <h2 id="exhibit" className="section-title leading-tight">{exhibit.title}</h2>
            <p className="mt-2 text-[15px] leading-normal text-text-secondary">{exhibit.caption}</p>
          </div>
          <div className={css.show}>{exhibit.show}</div>
        </section>
      )}

      <dl className={`${css.facts} mt-10`} data-reveal>
        {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>

      <section className="rail mt-12" aria-labelledby="did" data-reveal>
        <h2 id="did" className="section-title">{item.years.endsWith('now') ? 'What I work on' : 'What I built'}</h2>
        <ul className="rows">{item.did.map(d => <li key={d}>{d}</li>)}</ul>
      </section>

      <section className="rail mt-12" aria-labelledby="wrong">
        <h2 id="wrong" className="section-title" data-reveal>When things go wrong</h2>
        <ol className="rows">{item.risks.map((r, i) => <WhenThen key={r.when} risk={r} index={i + 1} />)}</ol>
      </section>

      {note && (
        <section className="rail mt-12" aria-labelledby="note" data-reveal>
          <h2 id="note" className="section-title">Read more</h2>
          <p><Link href={`/writing/${note.slug}`} className="quiet-link -my-2.5 block w-fit py-2.5">{note.title}</Link></p>
        </section>
      )}

      <p className="-mb-8 mt-12 flex flex-wrap items-center gap-x-2 text-text-secondary">
        Hiring, or building something like this? <WorkWithMeEmail quiet label="Email me" />
      </p>
      <EndNav label="More work" back={{ to: '/work', label: 'All work' }} next={{ to: `/work/${next.slug}`, label: next.name }} />
    </article>
  )
}
