import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { findWork } from '@/data/work'

const others = ['paymax', 'bloom-parser', 'remittance-ledger'].map(slug => findWork(slug)!)

// babit stands in AiWork.
export function MoreWork() {
  return (
    <section className="sec more" aria-labelledby="more-work">
      <h2 id="more-work" className="sec-title">More work</h2>
      <ul className="rows">
        {others.map(w => (
          <li key={w.slug} data-project={w.slug}>
            <Link href={`/work/${w.slug}`} className="row">
              <b className="row-name">{w.name}</b>{' '}
              <span className="row-text">{w.headline}</span>
              <span className="row-meta"><span>{w.role}</span><span>{w.context}, {w.years}</span></span>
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
