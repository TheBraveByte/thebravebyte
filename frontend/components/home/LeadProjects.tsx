import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BentoVersions } from '@/components/bento/BentoVersions'
import { Figure } from '@/components/Figure'
import { Ladder } from '@/components/figures/Ladder'
import { Measure } from '@/components/figures/Measure'
import { Meta } from '@/components/Meta'
import { findWork, type WorkItem } from '@/data/work'

const busha = findWork('busha')!
const rixl = findWork('rixl')!
const eazyfit = findWork('eazyfit')!

// What I did comes first and in full. What the company is comes after, in one smaller sentence.
function Lead({ item, note, children }: { item: WorkItem, note: string, children: ReactNode }) {
  return (
    <article className="lead" data-project={item.slug} aria-labelledby={item.slug} data-reveal>
      <h3 id={item.slug} className="lead-name">{item.name}</h3>
      <Meta item={item} className="lead-meta" />
      <p className="lead-headline">{item.headline}</p>
      <p className="lead-part">{item.lead ?? item.myRole}</p>
      <p className="lead-what">{item.name} is {item.what.charAt(0).toLowerCase() + item.what.slice(1)}</p>
      <Link href={`/work/${item.slug}`} className="act lead-more">More about {item.name} <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
      <Figure className="lead-figure" caption={note}>{children}</Figure>
    </article>
  )
}

export function LeadProjects() {
  return (
    <div className="leads">
      <Lead item={busha} note="Replacing a verified document. An example, not a Busha screen."><BentoVersions /></Lead>
      <Lead item={rixl} note="One source, cut once and encoded at every size. If a piece fails, only that piece is encoded again."><Ladder /></Lead>
      <Lead item={eazyfit} note="Some of the measurements estimated from the photos. Only the front one is required."><Measure /></Lead>
    </div>
  )
}
