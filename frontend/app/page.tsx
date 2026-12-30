import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Film } from '@/components/film/Film'
import { CvLink } from '@/components/CvLink'
import { AiWork } from '@/components/home/AiWork'
import { Career } from '@/components/home/Career'
import { Closing } from '@/components/home/Closing'
import { Experience } from '@/components/home/Experience'
import { First } from '@/components/home/First'
import { LeadProjects } from '@/components/home/LeadProjects'
import { MoreWork } from '@/components/home/MoreWork'
import { Praise } from '@/components/home/Praise'
import { Problems } from '@/components/home/Problems'
import { RoleYears, first } from '@/components/home/RoleYears'
import { WorkExhibit } from '@/components/home/WorkExhibit'
import { WorkWithMe } from '@/components/home/WorkWithMe'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { Writing } from '@/components/home/Writing'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { roles, when } from '@/data/career'
import { FILM, OPENING, OTHERS, SHIRT } from '@/data/designs'
import { summary } from '@/data/site'
import { pageOf } from '@/data/work'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'

export const metadata = pageMeta({ title: 'Yusuf Akinleye | Backend engineer: Go, payments, video', description: summary, path: '/' })

const graph = [
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Yusuf Akinleye', inLanguage: 'en', author: personId() },
  ...personGraph(),
]

const more = (org: string) => (
  <div className="chapter-go"><Link href={`/work/${pageOf(org)}`} className="btn film-more">More about {org} <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link></div>
)
const chapters = [
  { name: 'Yusuf', body: (
    <>
      <h1>I build backends that know what to do when things go wrong<Dot /></h1>
      <p>I’m a backend engineer, mostly in Go. I build payment, video and verification systems, now at Busha and Rixl, and an audit trail for AI agents.</p>
      <p className="chapter-also">I’m in Nigeria (UTC+1), and available for remote roles and <a href="#contract" className="act">contract work</a>.</p>
      <p className="label chapter-stack">Go, PostgreSQL, gRPC, ClickHouse</p>
      <div className="chapter-go"><WorkWithMeEmail label="Email me" /><CvLink /><a href="#roles" className="act">All {roles.length} roles <ArrowDown className="h-4 w-4" aria-hidden="true" /></a></div>
    </>
  ) },
  { name: 'Rixl', body: <><h2>Rixl</h2><p><span className="fault">A worker crashes while encoding a video.</span> Another one does that short range again. The rest is kept, and the film goes on.</p>{more('Rixl')}</> },
  { name: 'Eazyfit', body: <><h2>Eazyfit</h2><p>An engine estimates your measurements from a photo, so an outfit can be made to fit. <span className="fault">If it crashes or runs too long,</span> it is stopped and tried again, up to 3 times.</p>{more('Eazyfit')}</> },
  { name: 'Paymax', body: <><h2>Paymax</h2><p><span className="fault">The same transfer request arrives twice.</span> The second gets the first one’s result, and no more money moves.</p>{more('Paymax')}</> },
  { name: 'Busha', body: <><h2>Busha</h2><p><span className="fault">A verified business has to replace a document.</span> The new version is checked, the old one is kept, and the business stays verified.</p>{more('Busha')}</> },
  { name: 'All roles', body: (
    <>
      <RoleYears />
      <div className="chapter-words">
        <h2>Every role since {first}</h2>
        <p>Payments, video, health, transport, research and technical writing. Some of these roles ran at the same time, and most of the earlier ones beside my degree. Where a bar isn’t solid, the dates are rough.</p>
      </div>
    </>
  ) },
]

// The place of an entrance in its stagger.
const nth = (i: number) => ({ '--i': i }) as CSSProperties

// How the other modes open.
function Opening() {
  return (
    <section className="hero" aria-labelledby="hero">
      <div className="hero-who enter">
        <div className="hero-photo"><Media name="yusuf-sq" alt="" width={800} height={800} widths={[240, 480, 800]} sizes="84px" eager /></div>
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
  )
}

export default function Home() {
  return (
    <>
      <JsonLd graph={graph} />
      {FILM && <Film chapters={chapters} photo={<Media name="yusuf-head" alt="" width={1900} height={1900} widths={[480, 800, 1200, 1900]} sizes="(min-width: 801px) 82vw, 128vw" eager />} />}
      {SHIRT && <First />}
      <div className="page home">
        {FILM && <Career />}
        {OPENING && <Opening />}

        <section className="demos enter" style={nth(3)} aria-labelledby="work"><WorkExhibit /></section>

        {/* Editorial shows this work in the film and in the roles.
            An id that is linked to stands on the section. In Mono the title is sticky, and a link to it would stop in the wrong place. */}
        {OTHERS && (
          <section id="work-list" className="sec without-film" aria-labelledby="work-list-title">
            <h2 id="work-list-title" className="sec-title">Selected work</h2>
            <LeadProjects />
          </section>
        )}
        {OTHERS && <Experience />}
        <AiWork />
        <Problems />
        <MoreWork />
        <Writing />
        <Praise />

        <section className="sec contact" aria-labelledby="contact">
          <h2 id="contact" className="sec-title">Work with me<Dot /></h2>
          {FILM && <Closing />}
          <WorkWithMe />
        </section>
      </div>
    </>
  )
}
