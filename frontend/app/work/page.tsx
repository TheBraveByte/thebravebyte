import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ClientWork } from '@/components/ClientWork'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { OutLink } from '@/components/OutLink'
import { Track } from '@/components/Track'
import { FOLDLABS } from '@/data/site'
import { work } from '@/data/work'
import { pageMeta, personId, SITE } from '@/lib/seo'
import css from './page.module.css'

const companies = work.filter(w => w.kind === 'company')
const independent = work.filter(w => w.kind === 'independent')

export const metadata = pageMeta({
  title: 'Work: Busha, Rixl and independent projects',
  description: 'Backend work by Yusuf Akinleye: business verification at Busha, video encoding and billing at Rixl, independent Go projects, and private client systems.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <div className="page pt-12 md:pt-16">
      <JsonLd graph={[{
        '@type': 'CollectionPage',
        url: `${SITE}/work`,
        name: 'Work',
        about: personId(),
        mainEntity: { '@type': 'ItemList', itemListElement: [...companies, ...independent].map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.name, url: `${SITE}/work/${w.slug}` })) },
      }]} />
      <h1 className="page-title enter">Work<Dot /></h1>
      <p className="lead enter mt-4 [--i:1]">
        The companies I’ve worked for, my own projects, private client systems, and the studio I founded.
      </p>

      <section className="mt-12" aria-labelledby="companies">
        <h2 id="companies" className="section-title" data-reveal>Companies</h2>
        <ul className={css.companies}>
          {companies.map(w => {
            // Current roles come first, larger and with the detail. Earlier ones stay short.
            const current = w.years.endsWith('now')
            const fault = w.risks[0]!
            return (
              <li key={w.slug} className={css.company} data-current={current || undefined} data-reveal>
                <h3><Link href={`/work/${w.slug}`} className={css.cover}>{w.name}</Link></h3>
                <p className={css.meta}>{w.role}<br />{w.context}, {w.years}</p>
                <p className={css.what}>{w.what}</p>
                {current
                  ? (
                    <>
                      <ul className={css.did}>{w.did.slice(0, 2).map(d => <li key={d}>{d}</li>)}</ul>
                      <div className={css.fault}>
                        <p>When {fault.when}, {fault.then}</p>
                        {fault.track && <Track {...fault.track} name={`when ${fault.when}`} />}
                      </div>
                    </>
                  )
                  : <p className={css.part}>{w.myRole}</p>}
                <ArrowRight className={css.go} aria-hidden="true" />
              </li>
            )
          })}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="independent">
        <h2 id="independent" className="section-title" data-reveal>Independent projects</h2>
        <ul className={css.projects}>
          {independent.map(w => (
            <li key={w.slug} className={css.project} data-reveal>
              <div>
                <h3><Link href={`/work/${w.slug}`} className={css.cover}>{w.name}</Link></h3>
                <p className={css.meta}>{w.status}, {w.years}</p>
              </div>
              <div>
                <p>{w.what}</p>
                <p className={css.stack}>{w.stack}</p>
              </div>
              <ArrowRight className={css.go} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="clients">
        <h2 id="clients" className="section-title" data-reveal>Client systems</h2>
        <p className="mt-1 text-text-secondary" data-reveal>These are private, so they are listed by what they do.</p>
        <div className="mt-5" data-reveal><ClientWork /></div>
      </section>

      <section className="rail mt-14" aria-labelledby="studio" data-reveal>
        <h2 id="studio" className="section-title">My studio</h2>
        <div>
          <h3 className="text-[1.0625rem] leading-tight">FoldLabs</h3>
          <p className="mt-2 text-text-secondary">
            My own studio, since 2026. I design products there and write the code.
          </p>
          <OutLink href={FOLDLABS} label="foldlabs.pro" className="act font-medium" />
        </div>
      </section>
    </div>
  )
}
