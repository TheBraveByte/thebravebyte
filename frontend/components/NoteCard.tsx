import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { WorkItem } from '@/data/work'
import type { Note } from '@/lib/notes'
import { NoteGlyph } from './NoteGlyph'

// A note to open: its drawing, its title and what I learned. `project` puts a name to the colour it wears.
// On the page of that project the name would say nothing new, so it is left out there.
export function NoteCard({ note, project }: { note: Note, project?: WorkItem }) {
  return (
    <Link href={`/writing/${note.slug}`} className="entry">
      <NoteGlyph slug={note.slug} />
      <b>{note.title}</b>
      <span className="entry-text">{note.lesson}</span>
      {project && <span className="where">{project.name}</span>}
      <ArrowRight className="arrow-r go" aria-hidden="true" />
    </Link>
  )
}
