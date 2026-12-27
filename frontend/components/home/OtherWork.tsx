import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { NoteGlyph } from '@/components/NoteGlyph'
import { findWork, projectOf } from '@/data/work'
import { notes } from '@/lib/notes'

const others = ['paymax', 'babit', 'bloom-parser', 'remittance-ledger'].map(slug => findWork(slug)!)

export function OtherWork() {
  return (
    <>
      <section className="sec more" aria-labelledby="more-work" data-reveal>
        <h2 id="more-work" className="sec-title">More work</h2>
        <ul className="rows">
          {others.map(w => (
            <li key={w.slug} data-project={w.slug}>
              <Link href={`/work/${w.slug}`} className="row">
                <b className="row-name">{w.name}{w.slug === 'babit' && <><span className="sr-only">, </span><span className="tag">{w.status}</span></>}</b>
                <span className="row-text">{w.headline}</span>
                <span className="row-meta"><span>{w.role}</span><span>{w.context}, {w.years}</span></span>
                <ArrowRight className="arrow-r go" aria-hidden="true" />
              </Link>
            </li>
          ))}
          <li id="client-systems">
            <Link href="/work#clients" className="row">
              <b className="row-name">Private client systems</b>
              <span className="row-text">Attendance and access cards, compliance, crypto arbitrage, WhatsApp sales and parcel delivery</span>
              <span className="row-meta">What each one does</span>
              <ArrowRight className="arrow-r go" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </section>

      <section className="sec" aria-labelledby="notes" data-reveal>
        <h2 id="notes" className="sec-title">Engineering notes</h2>
        <ul className="note-list">
          {notes.map(n => {
            const project = projectOf(n.slug)
            return <li key={n.slug} data-project={project?.slug}><Link href={`/writing/${n.slug}`} className="note-link"><NoteGlyph slug={n.slug} /><b>{n.short}</b>{project && <span className="where">{project.name}</span>}</Link></li>
          })}
          <li>
            <a href="https://earthly.dev/blog/mail-server-API-goroutines-gmail/" target="_blank" rel="noopener" className="note-link">
              {/* One request, several goroutines. */}
              <svg viewBox="0 0 72 48" fill="none" strokeWidth="2" strokeLinecap="round" className="glyph" aria-hidden="true"><path d="M4 24h64M18 24c14 0 14-16 28-16h22M18 24c14 0 14 16 28 16h22" stroke="currentColor" /><circle cx="14" cy="24" r="8" fill="var(--color-accent)" /></svg>
              <b>Building a concurrent mail server API <ArrowUpRight className="arrow-ur inline h-3.5 w-3.5" aria-hidden="true" /> <span className="label">Published by Earthly</span></b>
            </a>
          </li>
        </ul>
      </section>
    </>
  )
}
