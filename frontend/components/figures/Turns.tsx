import s from './Turns.module.css'

// Two people and one record. Time runs down, the record is the line in the middle, and each save makes
// the next version. An example: the document is refused because the record has changed since.
const steps = [
  { left: 'opens it', version: 4, right: 'opens it' },
  { version: 5, right: 'saves a decision' },
  { left: 'sends a document', version: 5, refused: 'refused' },
  { left: 'refreshes, then sends it', version: 6 },
] as const

export function Turns() {
  return (
    <div className={s.turns}>
      <p className={s.head} aria-hidden="true"><span>the business</span><span>a reviewer</span></p>
      <ol>
        {steps.map((x, i) => (
          <li key={i} data-left={'left' in x || undefined} data-right={'right' in x || undefined} data-refused={'refused' in x || undefined}>
            <span className={s.left}>{'left' in x && <><span className="sr-only">The business </span>{x.left}</>}{'refused' in x && <em>{x.refused}</em>}</span>
            <span className={s.version}><span className="sr-only">{'left' in x && '. '}Version </span>{x.version}<span className="sr-only">. </span></span>
            <span className={s.right}>{'right' in x && <><span className="sr-only">A reviewer </span>{x.right}</>}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
