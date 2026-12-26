import { clientWork } from '@/data/work'
import css from './ClientWork.module.css'

// brief leaves out the descriptions, for the home page.
export function ClientWork({ className = '', brief = false }: { className?: string, brief?: boolean }) {
  return (
    <ul className={`${css.clients} ${className}`}>
      {clientWork.map(c => (
        <li key={c.what}>
          <b>{c.what}</b>
          <span className={css.meta}>{c.role}, {c.years}</span>
          {!brief && <p>{c.text}</p>}
        </li>
      ))}
    </ul>
  )
}
