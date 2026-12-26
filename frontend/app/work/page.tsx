import { BentoTile } from '@/components/bento/BentoTile'
import { ClientWork } from '@/components/ClientWork'
import { JsonLd } from '@/components/JsonLd'
import { OutLink } from '@/components/OutLink'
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
      <h1 className="page-title enter">Work</h1>
      <p className="lead enter mt-4 [--i:1]">
        The companies I've worked for, the studio I founded, my own projects, and client systems.
      </p>

      <section className="mt-12" aria-labelledby="companies">
        <h2 id="companies" className="section-title" data-reveal>Companies</h2>
        <ul className={`${css.tiles} ${css.two}`}>
          {companies.map((w, i) => (
            <BentoTile
              key={w.slug} to={`/work/${w.slug}`} accent={w.slug === 'busha' || w.slug === 'rixl' ? w.slug : 'venture'}
              kicker={`${w.role} · ${w.years}`} title={w.name} text={w.what}
            >
              {/* Current roles carry the detail; earlier ones stay short. */}
              {i < 2
                ? <ul className={css.did}>{w.did.slice(0, 3).map(d => <li key={d}>{d}</li>)}</ul>
                : <p className={css.did}>{w.myRole}</p>}
            </BentoTile>
          ))}
        </ul>
      </section>

      <section className="rail mt-12" aria-labelledby="founder" data-reveal>
        <h2 id="founder" className="section-title">Founder</h2>
        <div>
          <h3 className="text-[1.5rem] leading-tight">FoldLabs</h3>
          <p className="mt-2 text-text-secondary">
            My own studio, since 2026. I design products there and write the code.
          </p>
          <OutLink href={FOLDLABS} label="foldlabs.pro" className="act font-medium" />
        </div>
      </section>

      <section className="mt-12" aria-labelledby="independent">
        <h2 id="independent" className="section-title" data-reveal>Independent projects</h2>
        <ul className={`${css.tiles} ${css.three}`}>
          {independent.map(w => (
            <BentoTile
              key={w.slug} to={`/work/${w.slug}`} accent={w.slug === 'babit' ? 'ai' : 'independent'}
              kicker={`${w.status} · ${w.years}`} title={w.name} text={w.what}
            >
              <p className={css.stack}>{w.stack}</p>
            </BentoTile>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="clients">
        <h2 id="clients" className="section-title" data-reveal>Client work</h2>
        <p className="mt-1 text-text-secondary" data-reveal>These systems are private, so they are listed by what they do.</p>
        <div className="mt-5" data-reveal><ClientWork /></div>
      </section>
    </div>
  )
}
