import type { WorkItem } from '@/data/work'

// Role, kind of work and dates, as labelled facts. On the page they are two short lines; the names are
// there for screen readers.
export function Meta({ item, className = '' }: { item: WorkItem, className?: string }) {
  const facts = [['Role', item.role], ['Type', item.context], ['When', item.years]]
  return (
    <dl className={`meta ${className}`}>
      {facts.map(([name, fact]) => fact && <div key={name}><dt>{name}</dt><dd>{fact}</dd></div>)}
    </dl>
  )
}
