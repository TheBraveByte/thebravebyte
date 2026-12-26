import type { CSSProperties } from 'react'
import { ArrowDown } from 'lucide-react'
import { CareerPath } from '@/components/home/CareerPath'
import { LeadProjects } from '@/components/home/LeadProjects'
import { OtherWork } from '@/components/home/OtherWork'
import { WorkExhibit } from '@/components/home/WorkExhibit'
import { WorkWithMe } from '@/components/home/WorkWithMe'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { summary } from '@/data/site'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'
import css from './home.module.css'

export const metadata = pageMeta({ title: 'Yusuf Akinleye | Backend engineer: Go, payments, video', description: summary, path: '/' })

const graph = [
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Yusuf Akinleye', inLanguage: 'en', author: personId() },
  ...personGraph(),
]

// Broken by phrase, so no width leaves a word alone: three lines, or two on wide screens.
// Each phrase names the screens that start a new line after it. The dot is the full stop.
const phrases = [['I build backends', css.narrow], ['that know', css.wide], ['what to do', css.narrow], ['when things go wrong']] as const

// The place of an entrance in its stagger.
const nth = (i: number) => ({ '--i': i }) as CSSProperties

export default function Home() {
  return (
    <div className="page">
      <JsonLd graph={graph} />
      <section className={css.hero} aria-labelledby="hero">
        <div className={`enter ${css.who}`}>
          <div className={css.portrait}><Media name="yusuf-sq" alt="" width={800} height={800} widths={[240, 480, 800]} sizes="52px" eager /></div>
          <p><b>Yusuf Akinleye</b><span>Backend engineer · Go · Nigeria</span></p>
        </div>
        <h1 id="hero" className="rise-words" aria-label={`${phrases.map(([words]) => words).join(' ')}.`}>
          {phrases.map(([phrase, breaks], p) => (
            <span key={phrase} aria-hidden="true">
              {phrase.split(' ').map((word, i, words) => [<span key={word} className="w"><span style={nth(p * 2 + i)}>{word}</span></span>, i < words.length - 1 && ' '])}
              {breaks ? <>{' '}<br className={breaks} /></> : <Dot />}
            </span>
          ))}
        </h1>
        <p className={`enter ${css.lede}`} style={nth(6)}>
          At Busha, a Nigerian digital-asset exchange, I work on business verification and stocks. At
          Rixl, a video platform, I work on encoding, billing and authentication.
        </p>
        <div className={`enter ${css.actions}`} style={nth(7)}>
          <WorkWithMeEmail label="Email me" />
          <a href="#work-list" className="act">See the work <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
        </div>
        <p className={`enter ${css.also}`} style={nth(8)}>Contract or design work? <a href="#contact" className="act">Work with me <ArrowDown className="h-4 w-4" aria-hidden="true" /></a></p>
      </section>

      <section className="enter" style={nth(9)} aria-labelledby="work"><WorkExhibit /></section>

      <section className={css.block} aria-labelledby="work-list">
        <h2 id="work-list" className={css.statement} data-reveal>Selected work</h2>
        <LeadProjects />
      </section>

      <div className={css.block}><OtherWork /></div>

      <section className={css.block} aria-labelledby="path" data-reveal><CareerPath /></section>

      <section className={css.block} aria-labelledby="contact" data-reveal>
        <h2 id="contact" className={css.statement}>Work with me<Dot /></h2>
        <WorkWithMe />
      </section>
    </div>
  )
}
