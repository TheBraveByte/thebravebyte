import Link from 'next/link'
import { NoteGlyph } from '@/components/NoteGlyph'
import { Pieces } from '@/components/Pieces'
import { projectOf } from '@/data/work'
import { notes } from '@/lib/notes'

// The film and the Rixl page tell the story of the encode, so its note isn't here a third time.
const shown = notes.filter(n => n.slug !== 'one-range-one-retry')

export function Writing() {
  return (
    <section className="sec" aria-labelledby="writing">
      <h2 id="writing" className="sec-title">Writing</h2>
      <Pieces />
      <h3 id="notes" className="notes-title">Notes on one decision each</h3>
      <ul className="note-list" aria-labelledby="notes">
        {shown.map(n => {
          const project = projectOf(n.slug)
          return <li key={n.slug} data-project={project?.slug}><Link href={`/writing/${n.slug}`} className="note-link"><NoteGlyph slug={n.slug} /><b>{n.short}</b>{project && <span className="where">{project.name}</span>}</Link></li>
        })}
      </ul>
    </section>
  )
}
