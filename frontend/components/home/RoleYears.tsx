import type { CSSProperties } from 'react'
import { roles, type Role } from '@/data/career'
import { pageOf } from '@/data/work'

export const first = Math.min(...roles.map(r => r.from))
const last = Math.max(...roles.map(r => r.to ?? r.from))
export const years = Array.from({ length: last - first + 1 }, (_, i) => first + i)

export const roleId = (r: Role) => `role-${r.org.split(' ')[0]!.toLowerCase().replace(/\W/g, '-')}`

const month = (m: string, end: number) => Number(m.slice(0, 4)) - first + (Number(m.slice(5)) - 1 + end) / 12
const spans = (r: Role) => r.spans
  ? r.spans.map(([a, b]) => ({ at: month(a, 0), to: b ? month(b, 1) : years.length, now: b === null }))
  : [{ at: r.from - first, to: (r.to ?? last) - first + 1, now: r.to === null }]

/** Every role on the same years, the oldest at the top. A role that goes on runs off the edge of the page. */
export function RoleYears() {
  return (
    <div className="ry" style={{ '--n': years.length } as CSSProperties}>
      <ol className="ry-years" aria-hidden="true">{years.map(y => <li key={y}><span>{String(y).slice(0, 2)}</span>{String(y).slice(2)}</li>)}</ol>
      <ul className="ry-rows">
        {[...roles].reverse().map((r, row) => {
          const all = spans(r), from = all[0]!.at, to = all.at(-1)!.to
          return (
            <li key={r.org} data-project={pageOf(r.org) || undefined} data-end={from > years.length / 2 || undefined} style={{ '--from': from, '--to': to, '--row': row } as CSSProperties}>
              <a href={`#${roleId(r)}`}>
                <span className="ry-name">{r.org}</span>
                {all.map(s => <i key={s.at} data-now={s.now || undefined} data-about={!r.spans || r.about ? '' : undefined} style={{ '--at': s.at, '--len': s.to - s.at } as CSSProperties} />)}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
