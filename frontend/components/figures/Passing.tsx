import s from './Passing.module.css'

// An example of the rule: a permission that is passed on can't use an action the first one doesn't list.
const actions = ['read', 'search', 'book', 'pay'] as const
const agents = [
  { name: 'first agent', has: ['read', 'search', 'book'], asks: undefined },
  { name: 'second agent', has: ['read', 'search'], asks: 'pay' },
] as const

export function Passing() {
  return (
    <div className={s.passing} role="img" aria-label="The first agent may read, search and book. It passes read and search to a second agent. The second agent asks to pay and is refused, because paying isn’t on the first agent’s list.">
      <div className={s.head}><span />{actions.map(a => <span key={a}>{a}</span>)}</div>
      {agents.map(({ name, has, asks }) => (
        <div key={name} className={s.row}>
          <span>{name}</span>
          {actions.map(a => <i key={a} data-state={(has as readonly string[]).includes(a) ? 'has' : a === asks ? 'refused' : undefined}>{a === asks && <b>refused</b>}</i>)}
        </div>
      ))}
    </div>
  )
}
