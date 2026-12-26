import { Fragment } from 'react'
import { Ball, between, Label, Lane, Trail, type Point } from './SignalStage'

const LANES = 4

// One lane for each try. A resumed one starts under the point where the last one dropped.
export function SignalUpload({ tries, keeps, sending }: { tries: { from: number, to: number }[], keeps: boolean, sending: boolean }) {
  const shown = tries.slice(-LANES)
  const first = tries.length - shown.length
  const sent = tries.at(-1)!.to
  const on = (share: number, row: number) => between([0, row, 0.5], [1, row, -0.5], share)

  return (
    <>
      <Label at={[0, -0.75]}>0</Label>
      <Label at={[1, -0.75]} side="end">420 MiB</Label>
      {Array.from({ length: LANES }, (_, row) => <Lane key={row} row={row} name={`try ${first + row + 1}`} />)}
      <Lane row={4} name="sent" />
      {sent > 0 && <Trail a={on(0, 4)} b={on(sent, 4)} tone="done" />}
      {shown.map(({ from, to }, row) => {
        const last = row === shown.length - 1
        const dropped = to < 1 && !(last && sending)
        const a: Point = on(from, row)
        const b: Point = on(to, row)
        return (
          <Fragment key={first + row}>
            {to > from && <Trail a={a} b={b} tone={dropped && !keeps ? 'lost' : first + row > 0 ? 'again' : last && sending ? 'live' : 'done'} />}
            <Ball at={b} look={dropped && to > 0 ? 'stopped' : undefined} />
          </Fragment>
        )
      })}
    </>
  )
}
