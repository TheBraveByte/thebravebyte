import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface EndNavProps { label: string, back: { to: string, label: string }, next: { to: string, label: string, project?: string } }

// The links that close a project page or a note.
export function EndNav({ label, back, next }: EndNavProps) {
  return (
    <nav className="end-nav" aria-label={label}>
      <Link href={back.to} className="act"><ArrowLeft className="arrow-l h-4 w-4" aria-hidden="true" />{back.label}</Link>
      <Link href={next.to} className="act end-next" data-project={next.project}>Next: {next.label}<ArrowRight className="arrow-r h-4 w-4 shrink-0" aria-hidden="true" /></Link>
    </nav>
  )
}
