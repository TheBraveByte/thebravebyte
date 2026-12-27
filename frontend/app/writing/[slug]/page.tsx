import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Marked } from 'marked'
import { gfmHeadingId } from 'marked-gfm-heading-id'
import { Ask } from '@/components/Ask'
import { Crumbs } from '@/components/Crumbs'
import { Dot } from '@/components/Dot'
import { EndNav } from '@/components/EndNav'
import { JsonLd } from '@/components/JsonLd'
import { NoteGlyph } from '@/components/NoteGlyph'
import { companyOf, projectOf } from '@/data/work'
import { findNote, notes } from '@/lib/notes'
import { crumbs, pageMeta, personId, SITE } from '@/lib/seo'

interface Props { params: Promise<{ slug: string }> }

// Articles moved to Hashnode; the two that lived here redirect there (next.config).
export const dynamicParams = false
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }))

const marked = new Marked(gfmHeadingId())
const load = async (params: Props['params']) => findNote((await params).slug) ?? notFound()
const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = await load(params)
  return pageMeta({ title: note.title, description: note.summary, path: `/writing/${note.slug}`, type: 'article', published: note.date })
}

export default async function NotePage({ params }: Props) {
  const note = await load(params)
  const next = notes[(notes.indexOf(note) + 1) % notes.length] ?? note
  const project = projectOf(note.slug)
  return (
    <article className="page note-page" data-project={project?.slug}>
      <JsonLd graph={[
        crumbs([['Writing', '/writing'], [note.short, `/writing/${note.slug}`]]),
        { '@type': 'TechArticle', headline: note.title, description: note.summary, datePublished: note.date, inLanguage: 'en', url: `${SITE}/writing/${note.slug}`, image: `${SITE}/og.png`, author: { '@type': 'Person', ...personId(), name: 'Yusuf Akinleye', url: `${SITE}/` } },
      ]} />
      <div className="read-progress" aria-hidden="true" />
      <header className="note-head">
        <Crumbs to="/writing" label="Writing" />
        <h1 className="page-title enter [--i:1]">{note.title}<Dot /></h1>
        {/* Only where a design opens the page with it. */}
        <NoteGlyph slug={note.slug} className="note-cover" />
      </header>
      <div className="note-body">
        <div className="note-side enter [--i:2]">
          <NoteGlyph slug={note.slug} />
          <p>
          By <Link href="/about" className="quiet-link">Yusuf Akinleye</Link><br />
          <time dateTime={note.date}>{fmt(note.date)}</time><br />
          {/* The details start with the project's name. It opens the project. */}
          {project && note.context.startsWith(project.name) ? <><Link href={`/work/${project.slug}`} className="quiet-link">{project.name}</Link>{note.context.slice(project.name.length)}</> : note.context}</p>
        </div>
        {/* Trusted markdown from this repo's stories/ folder. */}
        <div className="prose enter [--i:3]" dangerouslySetInnerHTML={{ __html: marked.parse(note.body, { async: false }) }} />
      </div>
      <EndNav label="More writing" back={{ to: '/writing', label: 'All writing' }} next={{ to: `/writing/${next.slug}`, label: next.short, what: next.lesson, company: companyOf(projectOf(next.slug)) }} />
      <Ask />
    </article>
  )
}
