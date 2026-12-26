import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Marked } from 'marked'
import { gfmHeadingId } from 'marked-gfm-heading-id'
import { Crumbs } from '@/components/Crumbs'
import { Dot } from '@/components/Dot'
import { EndNav } from '@/components/EndNav'
import { JsonLd } from '@/components/JsonLd'
import { NoteGlyph } from '@/components/NoteGlyph'
import { findNote, notes } from '@/lib/notes'
import { crumbs, pageMeta, personId, SITE } from '@/lib/seo'
import css from './page.module.css'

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
  return (
    <article className="page pt-8 md:pt-12">
      <JsonLd graph={[
        crumbs([['Writing', '/writing'], [note.short, `/writing/${note.slug}`]]),
        { '@type': 'TechArticle', headline: note.title, description: note.summary, datePublished: note.date, inLanguage: 'en', url: `${SITE}/writing/${note.slug}`, image: `${SITE}/og.png`, author: { '@type': 'Person', ...personId(), name: 'Yusuf Akinleye', url: `${SITE}/` } },
      ]} />
      <div className="read-progress" aria-hidden="true" />
      <Crumbs to="/writing" label="Writing" current={note.short} />
      <h1 className="page-title enter mt-3 max-w-[22ch] [--i:1]">{note.title}<Dot /></h1>
      <div className="rail mt-12">
        <div className="enter mb-6 text-[15px] leading-relaxed text-text-muted [--i:2] md:mb-0">
          <NoteGlyph slug={note.slug} className="mb-4 w-24" />
          <p>
          By <Link href="/about" className="quiet-link">Yusuf Akinleye</Link><br />
          <time dateTime={note.date}>{fmt(note.date)}</time><br />
          {note.context}</p>
        </div>
        {/* Trusted markdown from this repo's stories/ folder. */}
        <div className={`${css.prose} enter [--i:3]`} dangerouslySetInnerHTML={{ __html: marked.parse(note.body, { async: false }) }} />
      </div>
      <EndNav label="More writing" back={{ to: '/writing', label: 'All writing' }} next={{ to: `/writing/${next.slug}`, label: next.short }} />
    </article>
  )
}
