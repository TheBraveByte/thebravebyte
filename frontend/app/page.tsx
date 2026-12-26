import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { BentoEscrow } from '@/components/bento/BentoEscrow'
import { BentoFormats } from '@/components/bento/BentoFormats'
import { BentoGrid } from '@/components/bento/BentoGrid'
import { BentoMerge } from '@/components/bento/BentoMerge'
import { BentoSdks } from '@/components/bento/BentoSdks'
import { BentoTile } from '@/components/bento/BentoTile'
import { BentoVersions } from '@/components/bento/BentoVersions'
import { ClientWork } from '@/components/ClientWork'
import { CareerPath } from '@/components/home/CareerPath'
import { ReceiptZoom } from '@/components/home/ReceiptZoom'
import { WorkExhibit } from '@/components/home/WorkExhibit'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { SocialLinks } from '@/components/SocialLinks'
import { summary } from '@/data/site'
import { findWork } from '@/data/work'
import { notes } from '@/lib/notes'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'
import css from './home.module.css'

export const metadata = pageMeta({ title: 'Yusuf Akinleye | Backend engineer: Go, payments, video', description: summary, path: '/' })

const graph = [
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Yusuf Akinleye', inLanguage: 'en', author: personId() },
  ...personGraph(),
]

// The dot is the last full stop.
const lines = ['Reliable backends.', 'AI that knows when to stop']
const jumps = [['#gallery', 'Explore my work'], ['#how-i-use-ai', 'How I use AI'], ['#contact', 'Get in touch']] as const
const filters = ['Everything', 'Companies', 'AI systems', 'Independent', 'Client work', 'Writing']
const aiSteps = ['Matches the pull request to its task', 'Lists the gaps', 'Suggests failure cases']
const mySteps = ['Read the diff', 'Check the tests']

const babit = findWork('babit')!
const rixl = findWork('rixl')!
const busha = findWork('busha')!

// The place of an entrance in its stagger.
const nth = (i: number) => ({ '--i': i }) as CSSProperties

export default function Home() {
  return (
    <div className="page">
      <JsonLd graph={graph} />
      <section className={css.hero} aria-labelledby="hero">
        <p className="enter font-mono text-[13px] text-text-muted md:text-[14px]">Yusuf Akinleye · backend engineer · Go</p>
        <h1 id="hero" className="rise-words" aria-label={`${lines.join(' ')}.`}>
          {lines.map((line, l) => (
            <span key={line} className={css.line} aria-hidden="true">
              {line.split(' ').map((word, i) => [<span key={word} className="w"><span style={nth(l * 2 + i)}>{word}</span></span>, i < line.split(' ').length - 1 ? ' ' : l === lines.length - 1 && <Dot key="dot" />])}
            </span>
          ))}
        </h1>
        <p className={`enter ${css.lede}`} style={nth(6)}>
          At Busha, a Nigerian digital-asset exchange, I work on business verification and stocks. At
          Rixl, a video platform, I work on encoding, billing and authentication.
        </p>
        <p className="enter mt-4 flex flex-wrap gap-x-7 font-medium" style={nth(7)}>
          {jumps.map(([href, label]) => <a key={href} href={href} className="act">{label} <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>)}
        </p>
      </section>

      <section className="enter" style={nth(8)} aria-labelledby="work"><WorkExhibit /></section>

      <section className={css.block} aria-labelledby="gallery">
        <h2 id="gallery" className={`${css.statement} mb-6`} data-reveal>
          What I&apos;ve worked on
        </h2>
        <BentoGrid filters={filters}>
          <BentoTile
            area="busha" accent="busha" kinds={['Companies']} to="/work/busha"
            kicker={`Busha · ${busha.years}`} title={busha.headline}
            text="Businesses can replace a document without losing their verified status, and staff review each version."
          ><BentoVersions /></BentoTile>

          <BentoTile
            area="rixl" accent="rixl" kinds={['Companies']} to="/work/rixl"
            kicker={`Rixl · ${rixl.years}`} title={rixl.headline}
            text="I wrote the distributed encoding and most of the billing, and started all eight SDKs."
          ><BentoSdks /></BentoTile>

          <BentoTile
            area="babit" accent="ai" layout="stack" kinds={['AI systems', 'Independent']} to="/work/babit"
            kicker="babit · live demo" title={babit.headline}
            text="Records what an agent did and the signed permission that allowed it. Anyone can check a receipt offline."
          >
            <ReceiptZoom shot={{ light: babit.shot!, dark: babit.shotDark! }} full={{ light: babit.shotFull!, dark: babit.shotFullDark! }} />
          </BentoTile>

          <BentoTile
            area="eazyfit" accent="venture" kinds={['Companies']} to="/work/eazyfit"
            kicker="Eazyfit · 2025 to 2026" title="Escrow for a tailoring marketplace"
            text="The stylist is paid in two stages. A repeated event can't record a second payout."
          ><BentoEscrow /></BentoTile>

          <BentoTile
            area="paymax" accent="venture" kinds={['Companies']} to="/work/paymax"
            kicker={`Paymax · ${findWork('paymax')!.years}`} title="Delivery, transport and voting on one platform"
            text="I worked part-time and was its largest contributor. An early job was moving delivery back into the main app."
          ><BentoMerge /></BentoTile>

          <BentoTile
            area="formats" accent="independent" layout="rise" kinds={['Independent']} to="/work/bloom-parser"
            kicker="bloom-parser · open source" title="One document model for 11 formats"
            text="Images, PDFs and spreadsheets in, one structured document out."
          ><BentoFormats /></BentoTile>

          <BentoTile area="writing" accent="writing" kinds={['Writing']} kicker="Writing" title="Engineering notes">
            <ul className={css.notes}>
              {notes.map(n => <li key={n.slug}><Link href={`/writing/${n.slug}`}><b>{n.short}</b><span>{n.lesson}</span></Link></li>)}
              <li><a href="https://earthly.dev/blog/mail-server-API-goroutines-gmail/" target="_blank" rel="noopener"><b>Building a concurrent mail server API <ArrowUpRight className="arrow-ur inline h-3.5 w-3.5" aria-hidden="true" /></b><span>Published by Earthly, 2023.</span></a></li>
            </ul>
            <Link href="/writing" className="act mt-2 text-[15px]">All writing <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
          </BentoTile>

          <BentoTile
            id="how-i-use-ai" area="ai" accent="ai" layout="split" kinds={['AI systems']}
            kicker="Working practice" title="How I review code with AI"
            text="AI suggests what to check. I read the code and decide."
          >
            <ol className={css.steps}>
              {aiSteps.map(s => <li key={s}><b>AI</b><span>{s}</span></li>)}
              {mySteps.map(s => <li key={s} className={css.me}><b>Me</b><span>{s}</span></li>)}
            </ol>
          </BentoTile>

          <BentoTile
            area="about" accent="studio" layout="split" to="/about"
            kicker="About" title="Founder of FoldLabs"
            text="My own studio, where I design products and write the code. I studied electrical and electronics engineering at the University of Ilorin."
          >
            <div className={css.portrait}><Media name="yusuf-sq" alt="Yusuf Akinleye" width={800} height={800} widths={[480, 800]} sizes="(min-width: 700px) 420px, 90vw" /></div>
          </BentoTile>

          <BentoTile area="clients" accent="client" kinds={['Client work']} to="/work#clients" kicker="Client work" title="Private systems for clients">
            <ClientWork brief />
          </BentoTile>
        </BentoGrid>
      </section>

      <section className={css.block} aria-labelledby="path" data-reveal><CareerPath /></section>

      <section className={css.block} aria-labelledby="contact" data-reveal>
        <h2 id="contact" className={css.statement}>Get in touch<Dot /></h2>
        <SocialLinks className="mt-4 text-[15px] text-text-secondary" />
      </section>
    </div>
  )
}
