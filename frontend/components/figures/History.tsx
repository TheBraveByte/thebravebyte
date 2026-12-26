import s from './History.module.css'

// An example of what staff can look back at. The people and times are made up.
const events = [
  { at: '09:12', who: 'The business', did: 'sent a new version of a document' },
  { at: '10:40', who: 'Reviewer A', did: 'tagged Reviewer B in a note' },
  { at: '11:05', who: 'Reviewer B', did: 'approved the new version' },
] as const

export function History() {
  return (
    <ol className={s.history}>
      {events.map(e => <li key={e.at}><time>{e.at}</time><span><b>{e.who}</b> {e.did}</span></li>)}
    </ol>
  )
}
