'use client'
import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { Risk } from '@/data/work'
import { Action } from './ui'
import css from './Track.module.css'

// A failure drawn as a line. The dot sets off, meets the fault at the second stop, then either
// takes the way round and arrives, or stops there for good. The sentence beside it says the
// same thing, so the drawing is hidden from screen readers.
export function Track({ path, way, ends = false, name }: NonNullable<Risk['track']> & { name: string }) {
  const [run, setRun] = useState(0)
  return (
    <div className={css.track} data-ends={ends || undefined}>
      <div className={css.drawing} aria-hidden="true">
        <div className={css.stops}>{path.map(p => <span key={p}>{p}</span>)}</div>
        <div className={css.rail}>
          <i className={css.done} /><i className={css.rest} /><i className={css.way} />
          <i className={css.stop} /><i className={css.stop} /><i className={css.stop} />
          <span className={css.label}>{way}</span>
          <i key={run} className={css.signal} />
        </div>
      </div>
      <Action variant="outline" className={css.again} aria-label={`Replay: ${name}`} onClick={() => setRun(run + 1)}><RotateCcw aria-hidden="true" /></Action>
    </div>
  )
}
