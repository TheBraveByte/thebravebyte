import { ArrowRight } from 'lucide-react'
import type { Risk } from '@/data/work'
import { Track } from './Track'

// One failure and what the system does about it.
export function WhenThen({ risk }: { risk: Risk }) {
  return (
    <li className="risk" data-drawn={risk.track && ''} data-reveal>
      <p className="risk-when">When {risk.when},</p>
      <p className="risk-then"><ArrowRight className="when-arrow" aria-hidden="true" /><span>{risk.then}</span></p>
      {risk.track && <Track {...risk.track} name={`when ${risk.when}`} />}
    </li>
  )
}
