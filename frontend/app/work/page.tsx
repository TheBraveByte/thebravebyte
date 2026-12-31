import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Ask } from '@/components/Ask'
import { ClientWork } from '@/components/ClientWork'
import { Problems } from '@/components/Problems'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Meta } from '@/components/Meta'
import { OutLink } from '@/components/OutLink'
import { Track } from '@/components/Track'
import { FOLDLABS } from '@/data/site'
import { roles } from '@/data/career'
import { anchor, pageOf, work } from '@/data/work'
import { pageMeta, personId, SITE } from '@/lib/seo'

const companies = work.filter(w => w.kind === 'company')
const independent = work.filter(w => w.kind === 'independent')
// The roles with no page of their own here. My studio has its own section below.
const others = new Intl.ListFormat('en-GB').format(roles.filter(r => !pageOf(r.org) && r.org !== 'foldlab').map(r => r.org))

export const metadata = pageMeta({
  title: 'Work: Busha, Rixl and independent projects',
  description: 'Backend work by Yusuf Akinleye: business verification at Busha, video encoding and billing at Rixl, independent Go projects, and private client systems.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <div className="page work-index">
      <JsonLd graph={[{
        '@type': 'CollectionPage',
        url: `${SITE}/work`,
        name: 'Work',
        about: personId(),
        mainEntity: { '@type': 'ItemList', itemListElement: [...companies, ...independent].map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.name, url: `${SITE}/work/${w.slug}` })) },
      }]} />
      <header className="page-head">
        <h1 className="page-title enter">Work<Dot /></h1>
        <p className="intro enter [--i:1]">
          The companies I’ve worked for, my own projects, private client systems, and the studio I founded.
        </p>
      </header>

      <section className="sec" aria-labelledby="companies">
        <h2 id="companies" className="sec-title">Companies</h2>
        <ul className="companies">
          {companies.map(w => {
            const fault = w.risks[0]!
            return (
              <li key={w.slug} className="company" data-project={w.slug} data-reveal>
                <h3 className="company-name"><Link href={`/work/${w.slug}`} className="cover">{w.name}</Link></h3>
                <Meta item={w} className="company-meta" />
                <p className="company-headline">{w.headline}</p>
                <p className="company-what">{w.what}</p>
                <ul className="company-did" aria-label={`What I worked on at ${w.name}`}>{w.contributions.map(c => <li key={c.title}><Link href={`/work/${w.slug}#${anchor(c.title)}`}>{c.title}</Link></li>)}</ul>
                <div className="company-fault">
                  <p>When {fault.when}, {fault.then}</p>
                  {fault.track && <Track {...fault.track} name={`when ${fault.when}`} />}
                </div>
                <ArrowRight className="go" aria-hidden="true" />
              </li>
            )
          })}
        </ul>
        <p className="companies-more">Other roles: {others}. <Link href="/about#experience" className="act">All {roles.length} roles <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link></p>
      </section>

      <section className="sec" aria-labelledby="independent">
        <h2 id="independent" className="sec-title">Independent projects</h2>
        <ul className="rows">
          {independent.map(w => (
            <li key={w.slug} data-project={w.slug}>
              <Link href={`/work/${w.slug}`} className="row">
                <b className="row-name">{w.name}</b>{' '}
                <span className="row-text">{w.what}</span>
                <span className="row-meta"><span>{w.status}, {w.years}</span><span>{w.stack}</span></span>
                <ArrowRight className="arrow-r go" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="clients" className="sec" aria-labelledby="clients-title">
        <h2 id="clients-title" className="sec-title">Client systems</h2>
        <div className="sec-body">
          <p className="sec-note">These are private, so they are listed by what they do.</p>
          <ClientWork />
        </div>
      </section>

      <Problems />

      <section className="sec" aria-labelledby="studio">
        <h2 id="studio" className="sec-title">My studio</h2>
        <div className="sec-body">
          <h3 className="item-title">foldlab</h3>
          <p className="muted">My own studio, since 2026. I design products there and write the code.</p>
          <OutLink href={FOLDLABS} label="foldlabs.pro" className="act" />
        </div>
      </section>

      <Ask>Hiring, or have a project in mind?</Ask>
    </div>
  )
}