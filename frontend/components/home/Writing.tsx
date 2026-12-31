import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { NoteGlyph } from '@/components/NoteGlyph'
import { projectOf } from '@/data/work'
import { notes } from '@/lib/notes'

// The film and the Rixl page tell the story of the encode, so its note isn't here a third time.
const shown = notes.filter(n => n.slug !== 'one-range-one-retry')

export function Writing() {
  return (
    <section className="sec" aria-labelledby="writing">
      <h2 id="writing" className="sec-title">Writing</h2>
      <ul className="note-list" aria-label="Notes on one decision each">
        {shown.map(n => {
          const project = projectOf(n.slug)
          return <li key={n.slug} data-project={project?.slug}><Link href={`/writing/${n.slug}`} className="note-link"><NoteGlyph slug={n.slug} /><b>{n.short}</b>{project && <span className="where">{project.name}</span>}</Link></li>
        })}
      </ul>
      <Link href="/writing" className="act home-more">All my writing <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
    </section>
  )
}
