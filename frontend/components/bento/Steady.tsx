import s from './Steady.module.css'

/** Text that changes in place. It takes the size of its longest option, so nothing around it moves. */
export function Steady({ options, value }: { options: readonly string[]; value: string }) {
  return (
    <span className={s.steady}>
      {options.map(o => <span key={o} data-text={o} aria-hidden="true" />)}
      <span>{value}</span>
    </span>
  )
}
