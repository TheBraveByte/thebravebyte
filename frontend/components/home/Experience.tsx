import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { DotCode } from '@/components/figures/DotCode'
import { Flow } from '@/components/figures/Flow'
import { Split } from '@/components/figures/Split'
import { OutLink } from '@/components/OutLink'
import { Track } from '@/components/Track'
import { dates, roles, type Role } from '@/data/career'
import { pageOf } from '@/data/work'
import { Years } from './Years'

const first = Math.min(...roles.map(r => r.from))
const last = Math.max(...roles.map(r => r.to ?? r.from))
const years = Array.from({ length: last - first + 1 }, (_, i) => first + i)

// Each stretch of a role as a left edge and a right one, in years from the first year.
const month = (m: string, end: number) => Number(m.slice(0, 4)) - first + (Number(m.slice(5)) - 1 + end) / 12
const bars = (r: Role) => r.spans
  ? r.spans.map(([a, b]) => ({ at: month(a, 0), to: b && month(b, 1) }))
  : [{ at: r.from - first, to: r.to && r.to - first + 1 }]

// One drawing for a role where it explains more than the sentences do, and the kind that fits the work: a
// recovery, a payment cut in two, a path, an experiment. A tutorial has its drawing further down.
const drawings: Record<string, ReactNode> = {
  'Busha': <Track path={['notice saved', 'send email', 'delivered']} way="try again" end="retry" name="a notice whose email fails" />,
  'Rixl': <Track path={['cut', 'encode', 'join']} way="another worker" end="round" name="a worker that crashes" />,
  'Eazyfit': <Split />,
  'Paymax': <Track path={['hold the money', 'save the transfer', 'done']} way="the next try finishes it" end="retry" name="a transfer that stops halfway" />,
  'SQE.io': <DotCode />,
  '1go Technologies': <Flow steps={[
    { step: 'The rider pays on Paystack’s page' },
    { step: 'Paystack calls the API' },
    { step: 'The payment is saved' },
    { step: 'The rider gets a 6-digit code, and the bus has 1 seat fewer' },
  ]} />,
}

/** Every role, as rows under the years. A row with more to say opens: on a wide screen beside the list, and
 *  in its place on a narrow one. One is open at a time. It starts with Paymax, because the companies before
 *  it have a card of their own further up the page. */
export function Experience() {
  return (
    <section id="path" className="sec path" aria-labelledby="path-title">
      <div className="path-head">
        <h2 id="path-title" className="sec-title">Experience</h2>
        <p className="path-intro">Payments, video, health, transport, research and technical writing. Some of these roles ran at the same time, and most of the earlier ones beside my degree.<span className="xp-key"> Where a bar isn’t solid, the dates are rough.</span></p>
      </div>
      <div className="xp" style={{ '--n': years.length } as CSSProperties}>
        <Years years={years} roles={roles.map(({ org, from, to }) => ({ org, from, to: to ?? last }))} />
        <ul className="xp-list">
          {roles.map(r => {
            const slug = pageOf(r.org)
            const row = (
              <>
                <span className="xp-who">
                  <b>{r.org}</b> <span className="xp-title">{r.title}{r.terms && ` (${r.terms})`}</span>
                  {r.work && <span className="xp-work">{r.work}</span>}
                  <span className="xp-dates sr-only"><span>. </span>{dates(r)}</span>
                </span>
                <span className="xp-lane" aria-hidden="true">
                  {bars(r).map(b => (
                    <i key={b.at} data-now={b.to === null || undefined} data-about={!r.spans || r.about ? '' : undefined} style={{ '--at': b.at, '--to': b.to ?? undefined } as CSSProperties} />
                  ))}
                </span>
              </>
            )
            return (
              <li key={r.org} data-project={slug} data-from={r.from} data-to={r.to ?? last}>
                {r.did ? (
                  <details name="role" open={r.org === 'Paymax'}>
                    <summary className="xp-row">{row}<ChevronDown className="xp-mark" aria-hidden="true" /></summary>
                    <div className="xp-more" data-reveal>
                      <p className="xp-name" aria-hidden="true">{r.org}</p>
                      <p className="xp-what">{r.what}.</p>
                      <p className="xp-when label">{dates(r)}</p>
                      <div className="xp-text">
                        {r.did.map(d => <p key={d} className="xp-did">{d}</p>)}
                        {slug && <Link href={`/work/${slug}`} className="act">More about {r.org} <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>}
                        {r.link && <OutLink {...r.link} className="act" />}
                      </div>
                      {drawings[r.org] && <div className="xp-figure"><div className="draws">{drawings[r.org]}</div></div>}
                    </div>
                  </details>
                ) : <div className="xp-row">{row}</div>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
