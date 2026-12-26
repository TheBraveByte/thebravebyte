import { clientWork } from '@/data/work'

export function ClientWork() {
  return (
    <ul className="clients">
      {clientWork.map(c => (
        <li key={c.what}>
          <b className="item-title">{c.what}</b>
          <span className="label">{c.role}, {c.years}</span>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  )
}
