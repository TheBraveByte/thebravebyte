import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Chain } from '@/components/figures/Chain'
import { NewTab } from '@/components/OutLink'
import { talk } from '@/data/career'
import { PLAN_FIRST } from '@/data/site'
import { findWork } from '@/data/work'

const babit = findWork('babit')!

interface Item { name: string, text: string, meta: [string, string], to?: string, slug?: string, tag?: string, drawing?: ReactNode }
const items: Item[] = [
  { name: babit.name, text: babit.headline, meta: [babit.role, `${babit.context}, ${babit.years}`], to: '/work/babit', slug: 'babit', tag: babit.status, drawing: <><Chain /><p className="fig-cap">In babit, editing one event breaks the chain.</p></> },
  { name: 'Rixl’s MCP server', text: 'AI agents can search and read Rixl’s API, within the caller’s permissions', meta: ['I built the first version', 'Rixl, 2026'], to: 'https://developers.rixl.com/mcp', slug: 'rixl' },
  { name: 'How I work with coding agents', text: 'They plan, draft and check each other. I approve the plan, read the diff and decide what ships', meta: ['Written down as skills', 'Open source, 2026'], to: PLAN_FIRST },
  { name: 'AI governance for business', text: 'What an AI system may do, how to prove what it did, and how to stop it', meta: [`Guest speaker, ${talk.event}`, talk.when], to: talk.href },
  { name: 'Training AI models', text: 'I rate AI answers, write training material and have built backend tasks that test AI models', meta: ['Contracts at Mercor and Turing', 'Since August 2026'] },
]

/** The work with AI, as things that can be opened: what I built, how I use it, what I say about it and what I teach it. */
export function AiWork() {
  return (
    <section className="sec more ai-work" aria-labelledby="ai-work">
      <h2 id="ai-work" className="sec-title">Work with AI</h2>
      <ul className="rows">
        {items.map(({ name, text, meta, to, slug, tag, drawing }) => {
          const out = to?.startsWith('http')
          const row = (
            <>
              <b className="row-name">{name}{tag && <><span className="sr-only">, </span><span className="tag">{tag}</span></>}</b>{' '}
              <span className="row-text">{text}</span>
              <span className="row-meta"><span>{meta[0]}</span><span>{meta[1]}</span></span>
              {drawing && <div className="row-figure draws" aria-hidden="true">{drawing}</div>}
              {out && <NewTab />}
              {to && (out ? <ArrowUpRight className="arrow-ur go" aria-hidden="true" /> : <ArrowRight className="arrow-r go" aria-hidden="true" />)}
            </>
          )
          return (
            <li key={name} data-project={slug} data-reveal={drawing && ''}>
              {!to ? <div className="row">{row}</div> : out ? <a href={to} target="_blank" rel="noopener" className="row">{row}</a> : <Link href={to} className="row">{row}</Link>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
