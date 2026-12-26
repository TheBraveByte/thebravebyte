import s from './Statement.module.css'

// An account statement for the two rules that keep a balance right: a request that arrives again moves
// nothing, and two transfers at the same moment can't both spend the same money. Example amounts.
const lines = [
  { at: '10:02', name: 'Transfer A', out: '5,000', left: '15,000' },
  { at: '10:02', name: 'Transfer A again', says: 'gets the first result', left: '15,000' },
  { at: '10:05', name: 'Transfer B', out: '12,000', left: '3,000' },
  { at: '10:05', name: 'Transfer C', says: 'refused: not enough left', refused: true, left: '3,000' },
] as const

export function Statement() {
  return (
    <table className={s.statement}>
      <thead><tr><th scope="col">time</th><th scope="col">request</th><th scope="col">out</th><th scope="col">balance</th></tr></thead>
      <tbody>
        {lines.map((x, i) => (
          <tr key={i} data-refused={'refused' in x || undefined}>
            <td>{x.at}</td>
            <th scope="row">{x.name}{'says' in x && <span>{x.says}</span>}</th>
            <td>{'out' in x ? x.out : '0'}</td>
            <td>{x.left}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
