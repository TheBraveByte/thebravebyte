import Link from 'next/link'
import { ArrowRight, ArrowUp } from 'lucide-react'
import { BookCall } from '@/components/BookCall'
import { SocialLinks } from '@/components/SocialLinks'
import { FILM, OTHERS } from '@/data/designs'
import { CALL_OPEN } from '@/data/site'
import { WorkWithMeEmail } from './WorkWithMeEmail'

export function WorkWithMe() {
  return (
    <div className="routes">
      <div className="route route-first">
        <h3>Hiring a backend engineer?</h3>
        <p>I’m available for remote roles. If my work looks like a fit, tell me about the role.</p>
        <div className="route-links">
          <WorkWithMeEmail label="Email me about a role" subject="Backend role" />
          {/* Together, so a phone doesn’t leave the second alone on a line. */}
          <span className="route-more">
            <BookCall />
            {FILM && <Link href="/work" className="act with-film">All my work <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>}
            {OTHERS && <a href="#work-list" className="act without-film">Selected work <ArrowUp className="h-4 w-4" aria-hidden="true" /></a>}
          </span>
        </div>
      </div>
      <div className="route">
        <h3 id="contract">Need a backend built, or one fixed?</h3>
        <p>I’ve built <Link href="/work/eazyfit" className="quiet-link">payouts for a marketplace</Link>, <Link href="/work/rixl" className="quiet-link">video encoding that survives a crash</Link> and a WhatsApp assistant for small shops. {CALL_OPEN ? 'Pick a time and tell me what you need.' : 'Tell me what you need.'}</p>
        <div className="route-links"><BookCall button /><WorkWithMeEmail look={CALL_OPEN ? 'act' : 'line'} label={CALL_OPEN ? 'Or email me' : 'Email me about a project'} subject="Contract project" /></div>
      </div>
      <SocialLinks className="routes-social" />
    </div>
  )
}
