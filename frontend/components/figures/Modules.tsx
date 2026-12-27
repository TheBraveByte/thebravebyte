import type { CSSProperties } from 'react'
import s from './Modules.module.css'

// My share of the commits in each module folder of Paymax's first codebase, without merges, counted on
// 27 December 2026. The last 3 are here because they aren't mine: the chart shows both sides.
const modules = [
  ['Transport', 100],
  ['Medical', 100],
  ['Groups', 100],
  ['Elections', 100],
  ['Health insurance', 94],
  ['Delivery', 93],
  ['Restaurants', 92],
  ['Voting contests', 55],
  ['Payments', 12],
  ['Crowdfunding', 6],
  ['Event tickets', 6],
] as const

export function Modules() {
  return (
    <ul className={s.modules}>
      {modules.map(([name, mine]) => (
        <li key={name}>
          <span>{name}</span>
          <i style={{ '--mine': mine } as CSSProperties} aria-hidden="true"><i /></i>
          <span>{mine}%</span>
        </li>
      ))}
    </ul>
  )
}
