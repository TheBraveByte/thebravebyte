import type { CSSProperties } from 'react'
import s from './BentoFormats.module.css'

export function BentoFormats() {
  return (
    <div className={s.formats} aria-hidden="true">
      {['image', 'pdf', 'xlsx', 'text'].map((f, n) => <span key={f} className={s.in} style={{ '--n': n } as CSSProperties}>{f}</span>)}
      <div className={s.doc}><b>Document</b><i /><i /><i /></div>
    </div>
  )
}
