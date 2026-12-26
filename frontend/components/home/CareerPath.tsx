'use client'
import { useEffect, useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { Action } from '@/components/ui'
import { roles, when } from '@/data/career'
import { useReducedMotion } from '@/lib/useReducedMotion'
import css from './CareerPath.module.css'

const first = Math.min(...roles.map(r => r.from))
const last = Math.max(...roles.map(r => r.to ?? r.from))
const years = Array.from({ length: last - first + 1 }, (_, i) => first + i)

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
    if (!playing) setYear(first)
    setPlaying(!playing)
  }

  return (
    <div>
      <div className={css.head}>
        <h2 id="path" className="section-title">Experience by year</h2>
        {!reduced && (
          <Action variant="outline" className="min-w-[10.25rem]" onClick={toggle}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{playing ? 'Pause' : 'Play the years'}
          </Action>
        )}
      </div>
      <div className={css.chart} style={{ '--n': years.length } as CSSProperties}>
        <div className={css.years} role="group" aria-label="Highlight a year">
          {years.map(y => (
            // Narrow screens show "19"; the label keeps the name "2019" there.
            <button key={y} type="button" aria-label={String(y)} aria-pressed={year === y} onClick={() => pick(y)}>
              <span className={css.century}>{String(y).slice(0, 2)}</span>{String(y).slice(2)}
            </button>
          ))}
        </div>
        <ul>
          {roles.map(r => (
            <li key={r.org + r.title} className={year !== null && (year < r.from || year > (r.to ?? last)) ? css.off : undefined}>
              <p><b>{r.org}</b> <span>{r.title}</span><span className="sr-only">, {when(r)}</span></p>
              <div className={css.lane} aria-hidden="true">
                <i className={r.to === null ? css.open : undefined} style={{ gridColumn: `${r.from - first + 1} / ${(r.to ?? last) - first + 2}` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
