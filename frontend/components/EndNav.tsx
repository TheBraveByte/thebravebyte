import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface EndNavProps { label: string, back: { to: string, label: string }, next: { to: string, label: string } }

// The links that close a project page or a note.
export function EndNav({ label, back, next }: EndNavProps) {
  return (
    <nav className="mt-12 flex flex-wrap justify-between gap-x-6 font-medium" aria-label={label}>
      <Link href={back.to} className="act shrink-0"><ArrowLeft className="arrow-l h-4 w-4" aria-hidden="true" />{back.label}</Link>
      <Link href={next.to} className="act ml-auto text-right">Next: {next.label}<ArrowRight className="arrow-r h-4 w-4 shrink-0" aria-hidden="true" /></Link>
    </nav>
  )
}
