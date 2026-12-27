import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
import { Experience } from '@/components/home/Experience'
import { LeadProjects } from '@/components/home/LeadProjects'
import { MoreWork } from '@/components/home/MoreWork'
import { Problems } from '@/components/home/Problems'
import { WorkExhibit } from '@/components/home/WorkExhibit'
import { WorkWithMe } from '@/components/home/WorkWithMe'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { Writing } from '@/components/home/Writing'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { roles, when } from '@/data/career'
import { summary } from '@/data/site'
import { pageOf } from '@/data/work'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'

export const metadata = pageMeta({ title: 'Yusuf Akinleye | Backend engineer: Go, payments, video', description: summary, path: '/' })

const graph = [
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Yusuf Akinleye', inLanguage: 'en', author: personId() },
  ...personGraph(),
]

// The place of an entrance in its stagger.
const nth = (i: number) => ({ '--i': i }) as CSSProperties

export default function Home() {
  return (
    <div className="page home">
      <JsonLd graph={graph} />
      <section className="hero" aria-labelledby="hero">
        <div className="hero-who enter">
          {/* 288px in Editorial, and 84px or less on a phone and in the others. */}
          <div className="hero-photo"><Media name="yusuf-sq" alt="" width={800} height={800} widths={[240, 480, 800]} sizes="(min-width: 900px) 288px, 84px" eager /></div>
          <p><b>Backend engineer</b> <span>Mostly Go · Nigeria, UTC+1</span></p>
        </div>
        {/* Broken by phrase, so no width leaves a word alone. .br-3 makes three lines and .br-2 makes two, and
            each design shows the one that fits. The dot is the full stop. */}
        <h1 id="hero" className="hero-title enter" style={nth(1)}>
          I build backends <br className="br-3" />that know <br className="br-2" />what to do <br className="br-3" />when things go <span className="whitespace-nowrap">wrong<Dot /></span>
        </h1>
        <p className="hero-lede enter" style={nth(2)}>
          At Busha, a Nigerian <span className="whitespace-nowrap">digital-asset</span> exchange, I work on business verification and staff tools.
          At Rixl, a video platform, I work on encoding, billing and analytics.
        </p>
        <div className="hero-actions enter" style={nth(3)}>
          <WorkWithMeEmail label="Email me" />
          <a href="#work-list" className="act">See the work <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
        </div>
        <p className="hero-also enter" style={nth(4)}>I’m available for remote roles and <a href="#contract" className="act">contract work <ArrowDown className="h-4 w-4" aria-hidden="true" /></a></p>
        {/* The same roles as in the cards below, for a screen with room beside the demo. */}
        <ul className="hero-roles enter" style={nth(5)} aria-label="Recent roles">
          {roles.map((r) => {
            const slug = pageOf(r.org)
            return slug && <li key={slug} data-project={slug}><Link href={`/work/${slug}`}><b>{r.org}</b><span>{r.title}{r.terms && ` (${r.terms})`}</span><span>{when(r)}</span></Link></li>
          })}
          <li><a href="#path"><b>All {roles.length} roles</b><span>Since {Math.min(...roles.map(r => r.from))}</span><ArrowDown className="h-4 w-4" aria-hidden="true" /></a></li>
        </ul>
      </section>

      <section className="demos enter" style={nth(3)} aria-labelledby="work"><WorkExhibit /></section>

      {/* An id that is linked to stands on the section. In Mono the title is sticky, and a link to it would stop in the wrong place. */}
      <section id="work-list" className="sec" aria-labelledby="work-list-title">
        <h2 id="work-list-title" className="sec-title">Selected work</h2>
        <LeadProjects />
      </section>

      <Experience />
      <Problems />
      <MoreWork />
      <Writing />

      <section className="sec contact" aria-labelledby="contact">
        <h2 id="contact" className="sec-title">Work with me<Dot /></h2>
        <WorkWithMe />
      </section>
    </div>
  )
}
