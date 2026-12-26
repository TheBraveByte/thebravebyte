import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { OutLink } from '@/components/OutLink'
import { SocialLinks } from '@/components/SocialLinks'
import { FOLDLABS } from '@/data/site'
import { WorkWithMeEmail } from './WorkWithMeEmail'

export function WorkWithMe() {
  return (
    <div className="routes">
      <div className="route route-first">
        <h3>Hiring a backend engineer?</h3>
        <p>The projects show what I’ve built, and the chart shows where I’ve worked. If it looks like a fit, tell me about the role.</p>
        <div className="route-links">
          <WorkWithMeEmail label="Email me about a role" subject="Backend role" />
          {/* Together, so a phone doesn’t leave the second alone on a line. */}
          <span className="route-more">
            <a href="#work-list" className="act">Projects <ArrowUp className="h-4 w-4" aria-hidden="true" /></a>
            <a href="#path" className="act">Experience <ArrowUp className="h-4 w-4" aria-hidden="true" /></a>
          </span>
        </div>
      </div>
      <div className="route">
        <h3 id="contract">Have a contract project?</h3>
        <p>For clients I’ve worked on systems for attendance, compliance, crypto arbitrage, WhatsApp sales and parcel delivery. I’ve also written payment code for <Link href="/work/eazyfit" className="quiet-link">Eazyfit</Link> and for <Link href="/work/paymax" className="quiet-link">Paymax</Link>’s new app.</p>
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
