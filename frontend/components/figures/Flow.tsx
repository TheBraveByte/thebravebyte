import type { CSSProperties } from 'react'
import s from './Flow.module.css'

/** `who` acts, `step` is what happens, and `exit` is what happens instead, and when. */
export interface FlowStep { who?: string, step: string, exit?: readonly [instead: string, when: string] }

// A path from start to end, one stop for each step. Plain text in a list, so it reads the same
// without the drawing. It runs down the page, and across it where there is room.
export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <div className={s.wrap}>
      <ol className={s.flow}>
        {steps.map((x, i) => (
          <li key={x.step} style={{ '--n': i } as CSSProperties}>
            {x.who && <span className={s.who}>{x.who}</span>}
            <b className={s.step}>{x.step}</b>
            {x.exit && <span className={s.exit}><b>{x.exit[0]}</b> {x.exit[1]}</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}
