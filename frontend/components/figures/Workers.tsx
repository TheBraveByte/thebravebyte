import type { CSSProperties } from 'react'
import s from './Workers.module.css'

// One queue of emails and 5 workers that take from it. Time runs to the right, and a bar is as long as its
// email took to send. The last one in each row is still being sent. The times and the count are examples.
const rows = [[16, 26, 12, 30, 16], [30, 15, 33, 22], [12, 88], [21, 14, 20, 29, 16], [35, 19, 26, 20]] as const
const SLOW = 2
const WAITING = 6

export function Workers() {
  return (
    <div className={s.wrap}>
      <div className={s.workers} role="img" aria-label="Emails wait in one queue, and 5 workers take them from it. Each email takes its own time. One worker is still busy with a slow one, and the other 4 have gone on sending.">
        <span>queue</span>
        <div className={s.queue}>
          {Array.from({ length: WAITING }, (_, i) => <svg key={i} viewBox="0 0 18 13"><path d="M1 1h16v11H1zM1 1.5l8 6.5 8-6.5" /></svg>)}
        </div>
        <span className={s.name}>5 workers</span>
        <span className={s.now}>now</span>
        <div className={s.rows}>
          {rows.map((emails, worker) => {
            let end = 0
            return (
              <div key={worker} className={s.row}>
                <i />
                <div className={s.emails}>
                  {emails.map((took, i) => {
                    end += took
                    const sending = i === emails.length - 1
                    const slow = sending && worker === SLOW
                    return <i key={i} data-sending={sending || undefined} data-slow={slow || undefined} style={{ '--took': took, '--end': end } as CSSProperties}>{slow && 'slow email'}</i>
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
