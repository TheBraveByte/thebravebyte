import Link from 'next/link'
import { ArrowRight, ArrowUp } from 'lucide-react'
import { OutLink } from '@/components/OutLink'
import { SocialLinks } from '@/components/SocialLinks'
import { FILM, OTHERS } from '@/data/designs'
import { FOLDLABS } from '@/data/site'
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
            {FILM && <Link href="/work" className="act with-film">All my work <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>}
            {FILM && <a href="#roles" className="act with-film">Experience <ArrowUp className="h-4 w-4" aria-hidden="true" /></a>}
            {OTHERS && <a href="#work-list" className="act without-film">Selected work <ArrowUp className="h-4 w-4" aria-hidden="true" /></a>}
            {OTHERS && <a href="#path" className="act without-film">Experience <ArrowUp className="h-4 w-4" aria-hidden="true" /></a>}
          </span>
        </div>
      </div>
      <div className="route">
        <h3 id="contract">Have a contract project?</h3>
        <p>I work on contract for <Link href="/work/rixl" className="quiet-link">Rixl</Link>, on video encoding, billing and analytics. For other clients I’ve worked on systems for attendance, compliance, crypto arbitrage, WhatsApp sales and parcel delivery. I’ve also written payment code for <Link href="/work/eazyfit" className="quiet-link">Eazyfit</Link> and for <Link href="/work/paymax" className="quiet-link">Paymax</Link>’s new app.</p>
        <p>Tell me what you’re building, what exists today and what you need.</p>
        <div className="route-links"><WorkWithMeEmail look="line" label="Email me about a project" subject="Contract project" /></div>
      </div>
      <div className="route">
        <h3>Need a product, brand or website designed?</h3>
        <p>FoldLabs is my own studio. It does product and interface design, brand and identity, and websites and web apps.</p>
        <OutLink href={FOLDLABS} label="foldlabs.pro" className="act" />
      </div>
      <SocialLinks className="routes-social" />
    </div>
  )
}
