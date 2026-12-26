import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import type { Risk } from '@/data/work'
import { Track } from './Track'

// One failure and what the system does about it. `index` staggers the reveal.
export function WhenThen({ risk, index = 0 }: { risk: Risk, index?: number }) {
  return (
    <li className="risk" data-drawn={risk.track && ''} data-reveal style={{ '--i': index } as CSSProperties}>
      <p className="risk-when">When {risk.when},</p>
      <p className="risk-then"><ArrowRight className="when-arrow" aria-hidden="true" /><span>{risk.then}</span></p>
      {risk.track && <Track {...risk.track} name={`when ${risk.when}`} />}
    </li>
  )
}
