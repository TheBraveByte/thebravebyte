import { clientWork } from '@/data/work'
import css from './ClientWork.module.css'

export function ClientWork() {
  return (
    <ul className={css.clients}>
      {clientWork.map(c => (
        <li key={c.what}>
          <b>{c.what}</b>
          <span className={css.meta}>{c.role}, {c.years}</span>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  )
}
