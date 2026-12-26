'use client'
import { useState } from 'react'
import { Slider } from './ui'
import css from './Alarm.module.css'

// How sure the detector was about each event, out of 100. Made-up values that overlap, as real ones do.
const fires = [38, 52, 61, 70, 78, 84, 90, 96]
const harmless = [4, 9, 13, 18, 22, 27, 31, 36, 43, 48, 56, 66]

export function Alarm() {
  const [at, setAt] = useState(50)
  const missed = fires.filter(s => s < at).length
  const wrong = harmless.filter(s => s >= at).length
  const mark = (s: number, fire: boolean) => <i key={s} data-fire={fire || undefined} data-loud={s >= at || undefined} style={{ left: `${s}%` }} />
  return (
    <div>
      <p className="max-w-[38rem] text-text-secondary">
        I built a machine-learning fire detector that runs on a Raspberry Pi 4. A detector is never
        certain, so someone has to choose how sure it must be. Too low, and toast sets it off. Too
        high, and it sleeps through a fire. <span className="print:hidden">Move the line.</span>
      </p>
      <div className={`${css.board} print:hidden`}>
        <div className={css.plot} aria-hidden="true">
          <div className={css.loud} style={{ left: `${at}%` }} />
          <div className={css.row}><span>fires</span>{fires.map(s => mark(s, true))}</div>
          <div className={css.row}><span>toast, steam, dust</span>{harmless.map(s => mark(s, false))}</div>
        </div>
        <Slider className={css.slider} value={at} onValueChange={setAt} min={0} max={100} step={1} getAriaLabel={() => 'How sure it must be to sound the alarm, in percent'} />
        <p className={css.ends} aria-hidden="true"><span>not sure</span><span>certain</span></p>
        <p className={css.score} aria-live="polite">
          <span data-bad={missed > 0 || undefined}><b>{missed}</b> {missed === 1 ? 'missed fire' : 'missed fires'}</span>
          <span><b>{wrong}</b> {wrong === 1 ? 'false alarm' : 'false alarms'}</span>
        </p>
      </div>
      <p className="mt-3 text-[13px] text-text-muted print:hidden">Example values, not measurements from my detector.</p>
    </div>
  )
}
