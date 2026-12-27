import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Crumbs } from '@/components/Crumbs'
import { Dot } from '@/components/Dot'
import { EndNav } from '@/components/EndNav'
import { Figure } from '@/components/Figure'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { JsonLd } from '@/components/JsonLd'
import { NoteCard } from '@/components/NoteCard'
import { OutLink } from '@/components/OutLink'
import { WhenThen } from '@/components/WhenThen'
import { anchor, companyOf, findWork, work } from '@/data/work'
import { findNote } from '@/lib/notes'
import { crumbs, pageMeta, personId, SITE } from '@/lib/seo'
import { exhibits, figures } from './exhibits'

interface Props { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => work.map(({ slug }) => ({ slug }))

const load = async (params: Props['params']) => findWork((await params).slug) ?? notFound()

// Some designs set contributions without a drawing two to a row. One left without a neighbour takes the row.
function leftAlone(plain: boolean[]) {
  let run = 0
  return plain.map((isPlain, i) => {
    run = isPlain ? run + 1 : 0
    return run % 2 === 1 && !plain[i + 1]
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await load(params)
  const headline = item.headline.charAt(0).toLowerCase() + item.headline.slice(1)
  return pageMeta({
    title: `${item.name}: ${headline}`,
    description: item.kind === 'company' ? `Yusuf Akinleye’s work at ${item.name}: ${headline}. ${item.what}` : `${item.name}, by Yusuf Akinleye. ${item.what}`,
    path: `/work/${item.slug}`,
  })
}

export default async function ProjectPage({ params }: Props) {
  const item = await load(params)
  const next = work[(work.indexOf(item) + 1) % work.length] ?? item
  const note = item.note ? findNote(item.note) : undefined
  const exhibit = exhibits[item.slug]
  const drawn = figures[item.slug] ?? {}
  // A renamed contribution stops the build here, instead of losing its drawing.
  for (const title of [...(exhibit ? [exhibit.of] : []), ...Object.keys(drawn)]) if (!item.contributions.some(c => c.title === title)) throw new Error(`exhibits.tsx: ${item.slug} has no contribution called “${title}”`)
  const alone = leftAlone(item.contributions.map(c => !drawn[c.title]))
  const facts = [
    ['Role', item.role],
    ['Type', item.context],
    ['When', item.duration ?? item.years],
    ['Field', item.field],
    ['Built with', item.stack],
  ].filter(([, fact]) => fact)
  const url = `${SITE}/work/${item.slug}`
  const about = { name: item.name, description: item.what, url, author: personId() }
  const source = item.links.find(l => l.label === 'View source')

  return (
    <article className="page project" data-project={item.slug}>
      <JsonLd graph={[
        crumbs([['Work', '/work'], [item.name, `/work/${item.slug}`]]),
        // Code is only claimed where a visitor can open it. Everything else is a page about work.
        source
          ? { '@type': 'SoftwareSourceCode', ...about, codeRepository: source.href, programmingLanguage: 'Go' }
          : { '@type': 'WebPage', ...about },
      ]} />
      <header className="project-head">
        <Crumbs to="/work" label="Work" current={item.name} />
        <h1 className="page-title enter [--i:1]">{item.name}<Dot /></h1>
        <p className="project-headline enter [--i:2]">{item.headline}</p>
        {/* Two separate things: what this is, and what I did on it. */}
        <dl className="project-about enter [--i:3]">
          <div className="about-it"><dt className="label">{item.kind === 'company' ? `What ${item.name} is` : 'What it is'}</dt><dd>{item.what}</dd></div>
          <div><dt className="label">My part</dt><dd>{item.myRole}</dd></div>
        </dl>
        {item.links.length > 0 && <p className="project-links enter [--i:4]">{item.links.map(l => <OutLink key={l.href} {...l} className="act" />)}</p>}
        <dl className="facts enter [--i:5]">
          {facts.map(([k, v]) => <div key={k}><dt className="label">{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </header>

      {exhibit && (
        <section id="shown" className="project-exhibit" aria-labelledby={exhibit.title ? 'exhibit' : undefined} data-reveal>
          {exhibit.title && <h2 id="exhibit" className="exhibit-title">{exhibit.title}</h2>}
          {exhibit.as === 'demo' ? exhibit.show : <Figure first={exhibit.as === 'drawing'} caption={exhibit.caption}>{exhibit.show}</Figure>}
        </section>
      )}

      <section className="sec problem-sec" aria-labelledby="problem" data-reveal>
        <h2 id="problem" className="sec-title">The problem</h2>
        <div className="sec-body">{item.problem.map(p => <p key={p}>{p}</p>)}</div>
      </section>

      <section className="sec" aria-labelledby="did">
        <h2 id="did" className="sec-title" data-reveal>{item.years.endsWith('now') ? 'What I work on' : 'What I built'}</h2>
        <ol className="contrib-list">
          {item.contributions.map((c, i) => (
            <li key={c.title} id={anchor(c.title)} className="contrib" data-drawn={drawn[c.title] ? '' : undefined} data-alone={alone[i] ? '' : undefined} data-reveal>
              <h3 className="contrib-title">{c.title}</h3>
              <p className="contrib-kind label">{c.kind}</p>
              <p className="contrib-text">
                <span>{c.text}</span>
                {exhibit?.of === c.title && <> <a href="#shown" className="quiet-link contrib-see">See the {exhibit.as}</a></>}
              </p>
              {drawn[c.title] && <Figure className="contrib-figure" caption={drawn[c.title]!.caption}>{drawn[c.title]!.show}</Figure>}
            </li>
          ))}
        </ol>
        {item.also && (
          <div className="also" data-reveal>
            <h3 className="item-title">Also</h3>
            <ul>{item.also.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
        )}
      </section>

      {item.decisions && (
        <section className="sec" aria-labelledby="decisions">
          <h2 id="decisions" className="sec-title" data-reveal>Decisions</h2>
          <ul className="decision-list">
            {item.decisions.map(d => (
              <li key={d.chose} className="decision" data-reveal>
                <h3 className="item-title">{d.chose}</h3>
                <p>{d.why}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="sec" aria-labelledby="wrong">
        <h2 id="wrong" className="sec-title" data-reveal>When things go wrong</h2>
        <ol className="risk-list">{item.risks.map((r, i) => <WhenThen key={r.when} risk={r} index={i + 1} />)}</ol>
      </section>

      {note && (
        <section className="sec" aria-labelledby="note" data-reveal>
          <h2 id="note" className="sec-title">Read more</h2>
          <ul className="entries entries-notes"><li><NoteCard note={note} /></li></ul>
        </section>
      )}

      <EndNav label="More work" back={{ to: '/work', label: 'All work' }} next={{ to: `/work/${next.slug}`, label: next.name, what: next.headline, company: companyOf(next) }} />
      <div className="project-end"><p className="project-ask">Hiring, or building something like this? <WorkWithMeEmail label="Email me" /></p></div>
    </article>
  )
}
