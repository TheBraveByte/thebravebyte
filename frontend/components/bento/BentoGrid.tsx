'use client'
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { Action } from '@/components/ui'
import s from './BentoGrid.module.css'

const ALL = 'Everything'
const Filter = createContext(ALL)

// Filtering dims what doesn't match instead of removing it, so the composition holds. On a
// phone, where the grid is one column, tiles that don't match are hidden.
export function BentoGrid({ filters, className = '', children }: { filters: string[]; className?: string; children: ReactNode }) {
  const [active, setActive] = useState(ALL)
  const root = useRef<HTMLDivElement>(null)

  // A link to a tile must find it on the page, so bring every tile back before the browser scrolls.
  useEffect(() => {
    const follow = (hash: string) => {
      const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target && root.current?.contains(target)) flushSync(() => setActive(ALL))
    }
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href*="#"]')
      if (link) follow(link.hash)
    }
    const onHash = () => follow(location.hash)
    document.addEventListener('click', onClick, true)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  // The bar stays in view while the grid scrolls. On a phone, picking a filter shortens the page,
  // so go back to where the matching tiles start.
  function pick(filter: string) {
    const scrolled = (root.current?.getBoundingClientRect().top ?? 0) < 0
    flushSync(() => setActive(filter))
    if (!scrolled || !matchMedia('(max-width: 699px)').matches) return
    window.scrollTo({ top: scrollY + (root.current?.getBoundingClientRect().top ?? 0), behavior: 'instant' })
  }

  return (
    <div ref={root} className={className}>
      <div className={`${s.filters} hide-scrollbar`} role="group" aria-label="Highlight work by kind">
        {filters.map(f => (
          <Action key={f} variant="ghost" className={s.filter} aria-pressed={active === f} onClick={() => pick(f)}>{f}</Action>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{active === ALL ? 'Showing everything' : `Highlighting ${active}`}</p>
      <Filter value={active}><ul className={s.bento}>{children}</ul></Filter>
    </div>
  )
}

/** The only part of a tile that needs the filter. Outside a BentoGrid it never dims. */
export function BentoCell({ kinds, id, area, children }: { kinds: string[]; id?: string; area?: string; children: ReactNode }) {
  const active = useContext(Filter)
  const dim = active !== ALL && !kinds.includes(active)
  return (
    <li id={id} className={s.cell} data-dim={dim || undefined} data-reveal="" style={area ? { '--area': area } as CSSProperties : undefined}>
      {children}
    </li>
  )
}
