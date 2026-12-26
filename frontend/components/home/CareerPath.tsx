'use client'
import { useEffect, useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { Action } from '@/components/ui'
import { roles, when, type Role } from '@/data/career'
import { useReducedMotion } from '@/lib/useReducedMotion'
import css from './CareerPath.module.css'

const first = Math.min(...roles.map(r => r.from))
const last = Math.max(...roles.map(r => r.to ?? r.from))
const years = Array.from({ length: last - first + 1 }, (_, i) => first + i)

// Each stretch of a role as a left edge and a width, in years from the first one.
const month = (m: string, end: number) => Number(m.slice(0, 4)) - first + (Number(m.slice(5)) - 1 + end) / 12
const bars = (r: Role) => r.spans
  ? r.spans.map(([a, b]) => ({ at: month(a, 0), to: b && month(b, 1) }))
  : [{ at: r.from - first, to: r.to && r.to - first + 1 }]

// "Backend engineer (contract)" becomes the title and its terms, so the terms can stand out.
const split = (title: string) => title.match(/^(.*) \((.*)\)$/)?.slice(1) ?? [title]

export function CareerPath() {
  const reduced = useReducedMotion()
  const [year, setYear] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  if (reduced && playing) setPlaying(false)

  useEffect(() => {
    if (!playing || year === null) return
    const timer = setTimeout(() => {
      if (year === last) setPlaying(false)
      setYear(year === last ? null : year + 1)
    }, 1300)
    return () => clearTimeout(timer)
  }, [playing, year])

  function pick(y: number) {
    setPlaying(false)
    setYear(year === y ? null : y)
  }
  function toggle() {
    if (!playing && (year === null || year === last)) setYear(first)
    setPlaying(!playing)
  }

  return (
    <div>
      <div className={css.head}>
        <h2 id="path-title" className="sec-title">Experience by year</h2>
        {!reduced && (
          <Action variant="outline" className={css.play} aria-label={playing ? 'Pause the years' : 'Play the years'} onClick={toggle}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{playing ? 'Pause' : 'Play'}
          </Action>
        )}
      </div>
      <div className={`path-chart ${css.chart}`} style={{ '--n': years.length } as CSSProperties}>
        <div className={css.years} role="group" aria-label="Highlight a year">
          {years.map(y => (
            <button key={y} type="button" aria-pressed={year === y} onClick={() => pick(y)}>
              <span className={css.century}>{String(y).slice(0, 2)}</span>{String(y).slice(2)}
            </button>
          ))}
          <span className={css.now}>now</span>
        </div>
        <ul>
          {roles.map((r) => {
            const [title, terms] = split(r.title)
            return (
            <li key={r.org + r.title} data-project={r.org.toLowerCase()} className={year !== null && (year < r.from || year > (r.to ?? last)) ? css.off : undefined}>
              <p><b>{r.org}</b> <span>{title}</span>{terms && <> <span className={css.terms}>{terms}</span></>}<span className="sr-only">, {when(r)}</span></p>
              <div className={css.lane} aria-hidden="true">
                {bars(r).map(b => (
                  <i key={b.at} className={b.to === null ? css.current : undefined} style={{ '--at': b.at, '--to': b.to ?? undefined } as CSSProperties} />
                ))}
              </div>
            </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
