'use client'
import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { CvLink } from '@/components/CvLink'
import { Dot } from '@/components/Dot'
import { Media } from '@/components/Media'
import { roles } from '@/data/career'
import { WorkWithMeEmail } from './WorkWithMeEmail'
import css from './First.module.css'

// Each company's work as something printed on a shirt: 4 services of one app, a document that is verified, a tape, and a play sign made of pieces with one of them done again.
const works: { id: string, name: string, line: string, print: ReactNode }[] = [
  { id: 'paymax', name: 'Paymax', line: 'Rides, food, doctors and elections in one app. I built nearly all of that in the first backend.', print: ([['M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3M9 18h5M5 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 12, 12], ['M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7', 104, 12], ['M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3M18 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 12, 104], ['m9 12 2 2 4-4M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5zM22 19H2', 104, 104]] as const).map(([d, x, y]) => <g key={d}><rect x={x} y={y} width="84" height="84" rx="14" /><path d={d} transform={`translate(${x + 15} ${y + 15}) scale(2.25)`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g>) },
  { id: 'busha', name: 'Busha', line: 'A verified business can replace a document and stay verified.', print: <><path d="M62 20h56l30 30v128H62z" /><path d="M80 78h50M80 98h50M80 118h30" stroke="#fff" strokeWidth="7" /><circle cx="146" cy="156" r="30" stroke="#fff" strokeWidth="7" /><path d="m133 156 10 10 17-19" fill="none" stroke="#fff" strokeWidth="7" /></> },
  { id: 'eazyfit', name: 'Eazyfit', line: 'An engine estimates your measurements from a photo, so an outfit can be made to fit.', print: <><rect x="6" y="72" width="188" height="46" rx="4" /><path d={Array.from({ length: 14 }, (_, i) => `M${18 + i * 12.6} 72v${i % 4 ? 14 : 26}`).join('')} stroke="#fff" strokeWidth="3.5" /></> },
  { id: 'rixl', name: 'Rixl', line: 'A long video is cut into pieces. If one fails, only that piece is encoded again.', print: Array.from({ length: 7 }, (_, i) => <rect key={i} x={38 + i * 19} y={25 + i * 10} width="14" height={150 - i * 20} rx="2" opacity={i === 3 ? 0.4 : 1} />) },
]

/** The first screen in Product: my own white T-shirt, printed with the work of the company that is picked. */
export function First() {
  const [now, setNow] = useState(works[0]!)
  return (
    <section className={`first ${css.first}`} data-project={now.id} aria-label="Yusuf Akinleye">
      <div className={css.in}>
        <div className={css.words}>
          <h1>I build backends that know what to do when things go <span className="whitespace-nowrap">wrong<Dot /></span></h1>
          <p>I’m Yusuf, a backend engineer in Nigeria (UTC+1), available for remote roles and <a href="#contract">contract work</a>.</p>
          <div className={css.actions}><WorkWithMeEmail label="Email me" /><CvLink /><a href="#path" className="act">All {roles.length} roles <ArrowDown className="h-4 w-4" aria-hidden="true" /></a></div>
        </div>
        <div className={css.photo}>
          <Media name="yusuf-blocks-tee" alt="Yusuf Akinleye in a white T-shirt, drawn in square blocks" width={1900} height={1900} widths={[800, 1200, 1900]} sizes="(min-width: 56em) min(80vw, 114vh), 150vw" />
          <svg key={now.id} viewBox="0 0 200 200" className={css.print} aria-hidden="true">{now.print}</svg>
        </div>
        <div className={css.side}>
          <div aria-live="polite"><h2>{now.name}</h2><p>{now.line}</p></div>
          <Link href={`/work/${now.id}`}>More about {now.name} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <div className={css.pick} role="group" aria-label="Whose work is on the shirt">
            {works.map(w => <button key={w.id} type="button" data-project={w.id} aria-pressed={w === now} onClick={() => setNow(w)}><i />{w.name}</button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
