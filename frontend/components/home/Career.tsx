import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BentoVersions } from '@/components/bento/BentoVersions'
import { Flow } from '@/components/figures/Flow'
import { Ladder } from '@/components/figures/Ladder'
import { Measure } from '@/components/figures/Measure'
import { OutLink } from '@/components/OutLink'
import { Track } from '@/components/Track'
import { dates, roles, type Role } from '@/data/career'
import { pageOf } from '@/data/work'
import { MoreRoles } from './MoreRoles'
import { roleId } from './RoleYears'

// What a role's work does, for the work that can be drawn.
const drawings: Record<string, ReactNode> = {
  'Busha': <><BentoVersions /><p className="label job-note">An example, not a Busha screen.</p></>,
  'Rixl': <Ladder />,
  'Eazyfit': <Measure />,
  'Paymax': <Track path={['hold the money', 'save the transfer', 'done']} way="the next try finishes it" end="retry" name="a transfer that stops halfway" />,
  '1go Technologies': <Flow steps={[
    { step: 'The rider pays on Paystack’s page' },
    { step: 'Paystack calls the API' },
    { step: 'The payment is saved' },
    { step: 'The rider gets a 6-digit code, and the bus has 1 seat fewer' },
  ]} />,
}

function Job({ role: r }: { role: Role }) {
  const slug = pageOf(r.org)
  return (
    <li id={roleId(r)} className="job" data-project={slug || undefined} data-drawn={drawings[r.org] ? '' : undefined} data-reveal={drawings[r.org] ? '' : undefined}>
      <div className="job-text">
        <h3 className="job-name">{r.org}</h3>
        <p className="label job-title">{r.title}{r.terms && ` (${r.terms})`}<span>{dates(r)}</span></p>
        {r.what && <p className="job-what">{r.what}.</p>}
        {r.result && <p className="job-result">{r.result}</p>}
        {r.did?.map(d => <p key={d}>{d}</p>)}
        {!r.did && r.work && <p>{r.work}.</p>}
        {slug && <Link href={`/work/${slug}`} className="act">More about {r.org} <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>}
        {r.link && <OutLink {...r.link} className="act" />}
      </div>
      {drawings[r.org] && <div className="job-figure"><div className="draws">{drawings[r.org]}</div></div>}
    </li>
  )
}

// The companies with a page of their own come first and are open. The others are one press away.
const main = roles.filter(r => pageOf(r.org))
const others = roles.filter(r => !pageOf(r.org))

/** What I did in each role, under the years that end the film, set as a page of a paper. */
export function Career() {
  return (
    <section className="career" aria-labelledby="career">
      <h2 id="career" className="sr-only">What I did in each role</h2>
      <ul className="career-list">{main.map(r => <Job key={r.org} role={r} />)}</ul>
      <MoreRoles count={others.length} names={others.map(r => r.org).join(', ')}>
        <ul className="career-list career-others">{others.map(r => <Job key={r.org} role={r} />)}</ul>
      </MoreRoles>
    </section>
  )
}
