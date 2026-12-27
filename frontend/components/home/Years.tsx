'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Action } from '@/components/ui'
import { useReducedMotion } from '@/lib/useReducedMotion'

// Which role was open. Coming back to the page finds the same one open.
let opened: number | undefined

// The years above the bars. One of them can be picked, or all of them played through, and the roles of
// other years step back. The rows are made on the server, so what happens to them is done from here.
export function Years({ years, roles }: { years: number[], roles: { org: string, from: number, to: number }[] }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [year, setYear] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [first, last] = [years[0]!, years.at(-1)!]
  if (reduced && playing) setPlaying(false)

  // Opening a role closes the one that was open. If that one is further up, everything below it moves, so the
  // page scrolls along and the row that was pressed stays where it is.
  useLayoutEffect(() => {
    const roles = [...ref.current?.parentElement?.querySelectorAll('details') ?? []]
    if (opened !== undefined) roles.forEach((role, i) => { role.open = i === opened })
    const press = (e: Event) => {
      const row = e.currentTarget as HTMLElement
      const { top } = row.getBoundingClientRect()
      requestAnimationFrame(() => {
        scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' })
        opened = roles.findIndex(role => role.open)
      })
    }
    const rows = roles.map(role => role.firstElementChild!)
    rows.forEach(row => row.addEventListener('click', press))
    return () => rows.forEach(row => row.removeEventListener('click', press))
  }, [])

  useEffect(() => {
    for (const row of ref.current?.parentElement?.querySelectorAll<HTMLElement>('[data-from]') ?? []) {
      row.toggleAttribute('data-off', year !== null && (year < Number(row.dataset.from) || year > Number(row.dataset.to)))
    }
  }, [year])

  useEffect(() => {
    if (!playing || year === null) return
    const timer = setTimeout(() => {
      if (year === last) setPlaying(false)
      setYear(year === last ? null : year + 1)
    }, 1300)
    return () => clearTimeout(timer)
  }, [playing, year, last])

  function pick(y: number) {
    setPlaying(false)
    setYear(year === y ? null : y)
  }
  function toggle() {
    if (!playing && (year === null || year === last)) setYear(first)
    setPlaying(!playing)
  }

  return (
    <div ref={ref} className="xp-bar">
      {!reduced && (
        <Action variant="outline" className="xp-play" aria-label={playing ? 'Pause the years' : 'Play the years'} onClick={toggle}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{playing ? 'Pause' : 'Play the years'}
        </Action>
      )}
      <div className="xp-years" role="group" aria-label="Highlight a year">
        {years.map(y => (
          <button key={y} type="button" aria-pressed={year === y} onClick={() => pick(y)}>
            <span className="xp-century">{String(y).slice(0, 2)}</span>{String(y).slice(2)}
          </button>
        ))}
        <span className="xp-now">now</span>
      </div>
      <p role="status" className="sr-only">{year !== null && !playing && `${year}: ${roles.filter(r => r.from <= year && year <= r.to).map(r => r.org).join(', ')}`}</p>
    </div>
  )
}
