import type { CSSProperties } from 'react'
import s from './Ladder.module.css'

// One source, cut into ranges, and each range encoded at every size. The sizes and the number of
// ranges are examples. One cell is the piece that was lost and done again.
const RANGES = 10
const sizes = [['1080p', 1], ['720p', 0.72], ['480p', 0.48], ['240p', 0.3]] as const
const LOST = { size: 1, range: 6 }

// The order the pieces finish in. Fixed, so the server and the browser draw the same picture, and
// uneven, because no two ranges take the same time.
const finished = (size: number, range: number) => (range * 3 + size * 5 + ((range * 7 + size * 3) % 5)) * 45

export function Ladder() {
  return (
    <div className={s.ladder} role="img" aria-label={`One source video is cut into ${RANGES} ranges and encoded at ${sizes.length} sizes, which makes ${RANGES * sizes.length} small pieces of work. One piece is lost and done again. The finished sizes are packaged for HLS and DASH.`}>
      <div className={s.row} data-source="">
        <span className={s.name}>source</span>
        <span className={s.source}>{Array.from({ length: RANGES }, (_, i) => <i key={i} />)}</span>
        <span />
      </div>
      {sizes.map(([name, height], size) => (
        <div key={name} className={s.row} style={{ '--h': height } as CSSProperties}>
          <span className={s.name}>{name}</span>
          <span className={s.cells}>
            {Array.from({ length: RANGES }, (_, range) => (
              <i key={range} data-again={(size === LOST.size && range === LOST.range) || undefined} style={{ '--at': `${finished(size, range)}ms` } as CSSProperties} />
            ))}
          </span>
          <span className={s.out} />
        </div>
      ))}
      <span className={s.pack}><b>HLS, DASH</b></span>
    </div>
  )
}
