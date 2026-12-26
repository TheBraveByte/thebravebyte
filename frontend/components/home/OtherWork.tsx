import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { NoteGlyph } from '@/components/NoteGlyph'
import { findWork } from '@/data/work'
import { notes } from '@/lib/notes'
import css from './OtherWork.module.css'

const others = ['babit', 'paymax', 'bloom-parser', 'remittance-ledger'].map(slug => findWork(slug)!)

export function OtherWork() {
  return (
    <div className={css.groups}>
      <section className="rail" aria-labelledby="more-work" data-reveal>
        <h2 id="more-work" className="section-title">More work</h2>
        <ul className={css.rows}>
          {others.map(w => (
            <li key={w.slug}>
              <Link href={`/work/${w.slug}`}>
                <span><b>{w.name}{w.slug === 'babit' && <> <span className={css.live}>{w.status}</span></>}</b><span className={css.did}>{w.headline}</span></span>
                <span className={css.meta}>{w.role}<br />{w.context}, {w.years}</span>
                <ArrowRight className={`arrow-r ${css.go}`} aria-hidden="true" />
              </Link>
            </li>
          ))}
          <li id="client-systems">
            <Link href="/work#clients">
              <span><b>Private client systems</b><span className={css.did}>Attendance and access cards, compliance, crypto arbitrage, WhatsApp sales and parcel delivery</span></span>
              <span className={css.meta}><span className={css.more}>What each one does</span></span>
              <ArrowRight className={`arrow-r ${css.go}`} aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </section>

      <section className="rail" aria-labelledby="notes" data-reveal>
        <h2 id="notes" className="section-title">Engineering notes</h2>
        <ul className={css.notes}>
          {notes.map(n => (
            <li key={n.slug}>
              <Link href={`/writing/${n.slug}`}><NoteGlyph slug={n.slug} /><b>{n.short}</b></Link>
            </li>
          ))}
          <li>
            <a href="https://earthly.dev/blog/mail-server-API-goroutines-gmail/" target="_blank" rel="noopener">
              {/* One request, several goroutines. */}
              <svg viewBox="0 0 72 48" fill="none" strokeWidth="2" strokeLinecap="round" className="text-text-muted" aria-hidden="true"><path d="M4 24h64M18 24c14 0 14-16 28-16h22M18 24c14 0 14 16 28 16h22" stroke="currentColor" /><circle cx="14" cy="24" r="8" fill="var(--color-accent)" /></svg>
              <span><b>Building a concurrent mail server API <ArrowUpRight className="arrow-ur inline h-3.5 w-3.5" aria-hidden="true" /></b>Published by Earthly</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}
