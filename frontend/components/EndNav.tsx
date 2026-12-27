import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface EndNavProps { label: string, back: { to: string, label: string }, next: { to: string, label: string, what: string, company?: string } }

// The links that close a project page or a note. They stand on the next one’s colour where a design gives
// each company its own. What belongs to no company says so, or it would take the colour of the page it is on.
// `what` shows where there is room for it.
export function EndNav({ label, back, next }: EndNavProps) {
  return (
    <nav className="end-nav" aria-label={label} data-project={next.company ?? 'none'}>
      <Link href={back.to} className="act"><ArrowLeft className="arrow-l h-4 w-4" aria-hidden="true" />{back.label}</Link>
      <Link href={next.to} className="act end-next">
        <span className="end-name"><span>Next</span> {next.label}</span>
        <ArrowRight className="arrow-r h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="end-what"><span className="sr-only">, </span>{next.what}</span>
      </Link>
    </nav>
  )
}
