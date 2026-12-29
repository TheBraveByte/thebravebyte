'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

/** The other roles, behind one line. A link to one of them, from the years or from outside, opens it first, and so does printing. */
export function MoreRoles({ count, names, children }: { count: number, names: string, children: ReactNode }) {
  const box = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const details = box.current!
    const open = (hash: string) => {
      const role = hash.length > 1 && document.getElementById(hash.slice(1))
      if (!role || details.open || !details.contains(role)) return false
      details.open = true
      return role
    }
    const came = () => { const role = open(location.hash); if (role) role.scrollIntoView() }
    const press = (e: MouseEvent) => { const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]'); if (a) open(a.hash) }
    const print = () => { details.open = true }
    came()
    addEventListener('hashchange', came)
    addEventListener('beforeprint', print)
    document.addEventListener('click', press, true)
    return () => {
      removeEventListener('hashchange', came)
      removeEventListener('beforeprint', print)
      document.removeEventListener('click', press, true)
    }
  }, [])
  return (
    <details ref={box} className="career-more">
      <summary><b><span className="when-shut">Show</span><span className="when-open">Hide</span> {count} more roles</b><span className="career-names">{names}</span><ChevronDown aria-hidden="true" /></summary>
      {children}
    </details>
  )
}
