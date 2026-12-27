import type { ReactNode, Ref } from 'react'
import { Steady } from '@/components/bento/Steady'
import { Action } from '@/components/ui'
import css from './DemoParts.module.css'
import stage from './SignalStage.module.css'

export type Tone = 'bad' | 'warn'
export interface Row { name: string, state: string, tone?: Tone, live?: boolean }
interface DemoProps { kicker?: string, heading?: 'h2' | 'h3', title: string, deck: string, note: string, stageRef: Ref<HTMLDivElement>, wide?: boolean, still?: boolean, drawing: ReactNode, under?: ReactNode, children: ReactNode }

export function Demo({ kicker, heading: Heading = 'h3', title, deck, note, stageRef, wide, still, drawing, under, children }: DemoProps) {
  return (
    <div className={css.demo}>
      <div className={css.head}>
        {kicker && <p className={`label ${css.kicker}`}>{kicker}</p>}
        <Heading className={css.title}>{title}</Heading>
        <p className={css.deck}>{deck}</p>
      </div>
      {/* The words beside it say the same, so the drawing is hidden from screen readers. */}
      <div className={stage.stage} data-wide={wide || undefined} data-still={still || undefined} ref={stageRef}>
        <div className={stage.plot} aria-hidden="true">{drawing}</div>
        {under}
      </div>
      <div className={css.controls}>{children}</div>
      <p className={`fig-cap ${css.note}`}>{note}</p>
    </div>
  )
}

export function Choice<T extends string>({ label, options, value, onChange }: { label: string, options: readonly { id: T, label: string }[], value: T, onChange: (id: T) => void }) {
  return (
    <div className={css.choice} role="group" aria-label={label}>
      {options.map(o => (
        <Action key={o.id} variant="outline" aria-pressed={o.id === value} className={css.option} onClick={() => onChange(o.id)}>{o.label}</Action>
      ))}
    </div>
  )
}

export function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className={css.rows}>
      {rows.map(r => <li key={r.name} data-tone={r.tone}><span>{r.name}</span><span aria-live={r.live ? 'polite' : undefined}>{r.state}</span></li>)}
    </ul>
  )
}

export const Verdict = ({ live, options, value }: { live: boolean, options: readonly string[], value: string }) => <p className={css.verdict} aria-live={live ? 'polite' : 'off'}><Steady options={options} value={value} /></p>
export const Actions = ({ children }: { children: ReactNode }) => <div className={css.actions}>{children}</div>
export const Result = ({ children }: { children: ReactNode }) => <div className={css.result}>{children}</div>
