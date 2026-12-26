import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BentoEscrow } from '@/components/bento/BentoEscrow'
import { BentoSdks } from '@/components/bento/BentoSdks'
import { BentoVersions } from '@/components/bento/BentoVersions'
import { findWork, type WorkItem } from '@/data/work'
import css from './LeadProjects.module.css'

const busha = findWork('busha')!
const rixl = findWork('rixl')!
const eazyfit = findWork('eazyfit')!

function Lead({ item, part, note, children }: { item: WorkItem, part: string, note?: string, children: ReactNode }) {
  return (
    <article className={css.lead} aria-labelledby={item.slug} data-reveal>
      <div>
        <h3 id={item.slug}>{item.name}</h3>
        <p className={css.meta}>{item.role}<br />{item.context}, {item.years}</p>
        <p className={css.what}>{item.what}</p>
        <p className={css.part}>{part}</p>
        <Link href={`/work/${item.slug}`} className="act mt-3 font-medium">More about {item.name} <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
      </div>
      <div className={css.visual}>
        {children}
        {note && <p className={css.note}>{note}</p>}
      </div>
    </article>
  )
}

export function LeadProjects() {
  return (
    <div className={css.leads}>
      <Lead item={busha} part={`${busha.myRole} A verified business can replace a document and stay verified.`} note="An example, not a Busha screen.">
        <BentoVersions />
      </Lead>
      <Lead item={rixl} part="I wrote the distributed encoding and most of the billing. I started all 8 SDKs, generated from one spec. I’m the largest contributor to the core API by commits.">
        <BentoSdks />
      </Lead>
      <Lead item={eazyfit} part={`${eazyfit.myRole} A repeated payout event can’t record a second payout.`} note="Simulation. No money moves.">
        <BentoEscrow />
      </Lead>
    </div>
  )
}
