import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import type { Risk } from '@/data/work'
import { Track } from './Track'

// One row of a .rows list. `index` staggers the reveal.
export function WhenThen({ risk, index = 0 }: { risk: Risk, index?: number }) {
  return (
    <li data-reveal style={{ '--i': index } as CSSProperties}>
      <p className="font-semibold leading-snug text-text">When {risk.when},</p>
      <p className="mt-1 grid grid-cols-[1.25rem_1fr] leading-relaxed">
        <ArrowRight className="when-arrow mt-1.5 h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
        <span>{risk.then}</span>
      </p>
      {risk.track && <Track {...risk.track} name={`when ${risk.when}`} />}
    </li>
  )
}
