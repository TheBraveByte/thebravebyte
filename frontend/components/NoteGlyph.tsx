import type { ReactNode } from 'react'

// Each note's idea in one small drawing. The accent marks the part the note is about.
const on = 'var(--color-accent)'
const glyphs: Record<string, ReactNode> = {
  // One range out of ten is done again.
  'one-range-one-retry': Array.from({ length: 10 }, (_, i) => <rect key={i} x={2 + i * 7} y={i === 6 ? 6 : 14} width="4" height="20" rx="1" fill={i === 6 ? on : 'currentColor'} />),
  // A written page comes first, and the code follows from it.
  'spec-before-the-code': <><rect x="4" y="5" width="28" height="38" rx="3" stroke={on} /><path d="M11 15h14M11 24h14M11 33h8" stroke={on} /><path d="M50 15l-8 9 8 9M60 15l8 9-8 9" stroke="currentColor" /></>,
  // Paid, declined, and the third state.
  'unsure-is-not-failed': <><circle cx="12" cy="24" r="8" fill="currentColor" /><circle cx="60" cy="24" r="8" stroke="currentColor" /><circle cx="36" cy="24" r="8" stroke={on} /><path d="M36 16a8 8 0 0 1 0 16Z" fill={on} /></>,
  // A service moves back inside the main one.
  'collapsing-early-microservices': <><rect x="16" y="6" width="50" height="36" rx="5" stroke="currentColor" /><rect x="38" y="15" width="18" height="18" rx="3" fill={on} /><path d="M2 24h27M24 19l5 5-5 5" stroke={on} /></>,
  // Code for three payment providers, behind one manager.
  'a-small-bot-that-takes-money': <><path d="M4 8h14c14 0 14 16 28 16M4 24h42M4 40h14c14 0 14-16 28-16" stroke="currentColor" /><circle cx="54" cy="24" r="8" fill={on} /></>,
}

export function NoteGlyph({ slug, className = '' }: { slug: string, className?: string }) {
  if (!glyphs[slug]) return null
  return <svg viewBox="0 0 72 48" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`glyph ${className}`} aria-hidden="true">{glyphs[slug]}</svg>
}
