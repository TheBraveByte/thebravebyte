import type { ReactNode } from 'react'
import { Action } from '@/components/ui'
import css from './DemoParts.module.css'

export type Tone = 'good' | 'bad' | 'warn'
export interface Row { name: string, state: string, tone?: Tone }

export function Demo({ kicker, title, deck, note, children }: { kicker: string, title: string, deck: string, note: string, children: ReactNode }) {
  return (
    <>
      <p className={css.kicker}>{kicker}</p>
      <h3 className={css.title}>{title}</h3>
      <p className={css.deck}>{deck}</p>
      <div className={css.demo}>{children}</div>
      <p className={css.note}>{note}</p>
    </>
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
      {rows.map(r => <li key={r.name} data-tone={r.tone}><span>{r.name}</span><span>{r.state}</span></li>)}
    </ul>
  )
}

export const Verdict = ({ children }: { children: string }) => <p className={css.verdict} aria-live="polite">{children}</p>
export const Actions = ({ children }: { children: ReactNode }) => <div className={css.actions}>{children}</div>
