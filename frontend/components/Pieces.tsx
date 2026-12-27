import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { guides, tutorial, type Piece } from '@/data/writing'
import { Workers } from './figures/Workers'
import { NewTab } from './OutLink'

function Card({ piece, children }: { piece: Piece, children: ReactNode }) {
  return (
    <li data-project={piece.project} data-reveal>
      <a href={piece.href} target="_blank" rel="noopener" className="piece">
        <div className="piece-figure draws" aria-hidden="true">{children}</div>
        <b className="piece-title">{piece.title}&#8288;<ArrowUpRight className="arrow-ur ml-1 inline h-4 w-4" aria-hidden="true" /></b>
        <span className="piece-text">{piece.text}</span>
        <span className="label">{piece.by}<NewTab /></span>
      </a>
    </li>
  )
}

// Writing that was published somewhere else. Each shows what it is about: the program the tutorial builds,
// and the contents of the guides.
export function Pieces() {
  return (
    <ul className="pieces">
      <Card piece={tutorial}><Workers /></Card>
      <Card piece={guides}><ol className="guide-parts">{guides.parts.map(p => <li key={p}>{p}</li>)}</ol></Card>
    </ul>
  )
}
