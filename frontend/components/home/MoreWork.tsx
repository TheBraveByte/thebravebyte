import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Chain } from '@/components/figures/Chain'
import { findWork } from '@/data/work'

const others = ['paymax', 'babit', 'bloom-parser', 'remittance-ledger'].map(slug => findWork(slug)!)

// A drawing for a project, where a design has room for one. It names the project, because it can stand apart
// from its row.
const drawings: Record<string, ReactNode> = { babit: <><Chain /><p className="fig-cap">In babit, editing one event breaks the chain.</p></> }

export function MoreWork() {
  return (
    <section className="sec more" aria-labelledby="more-work">
      <h2 id="more-work" className="sec-title">More work</h2>
      <ul className="rows">
        {others.map(w => (
          <li key={w.slug} data-project={w.slug} data-reveal={drawings[w.slug] && ''}>
            <Link href={`/work/${w.slug}`} className="row">
              <b className="row-name">{w.name}{w.slug === 'babit' && <><span className="sr-only">, </span><span className="tag">{w.status}</span></>}</b>{' '}
              <span className="row-text">{w.headline}</span>
              <span className="row-meta"><span>{w.role}</span><span>{w.context}, {w.years}</span></span>
              {drawings[w.slug] && <div className="row-figure draws" aria-hidden="true">{drawings[w.slug]}</div>}
              <ArrowRight className="arrow-r go" aria-hidden="true" />
            </Link>
          </li>
        ))}
        <li id="client-systems">
          <Link href="/work#clients" className="row">
            <b className="row-name">Private client systems</b>{' '}
            <span className="row-text">Attendance and access cards, compliance, crypto arbitrage, WhatsApp sales, accounts payable and parcel delivery</span>
            <span className="row-meta">What each one does</span>
            <ArrowRight className="arrow-r go" aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </section>
  )
}
