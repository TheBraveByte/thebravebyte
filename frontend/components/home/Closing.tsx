import { Media } from '@/components/Media'

// A guilloche, the fine engraving behind the portrait on a banknote: one wave round a circle, drawn again and again,
// each time turned a little.
const wave = `M${Array.from({ length: 432 }, (_, i) => {
  const a = (i / 432) * Math.PI * 2, r = 37 + 6.5 * Math.sin(12 * a) + 1.6 * Math.sin(36 * a)
  return `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`
}).join('L')}Z`
const turns = Array.from({ length: 12 }, (_, k) => (k * 30) / 12)

/** The portrait from the start of the page again, beside the ways to reach me. */
export function Closing() {
  return (
    <figure className="closing">
      <div className="closing-picture">
        <svg className="guilloche" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="wave" d={wave} /></defs>{turns.map(t => <use key={t} href="#wave" transform={`rotate(${t} 50 50)`} />)}</svg>
        <div className="closing-photo">
          <Media name="yusuf-blocks-head" alt="Yusuf Akinleye, drawn in square blocks" width={1200} height={1200} widths={[480, 800, 1200]} sizes="(min-width: 900px) 690px, 128vw" />
        </div>
      </div>
    </figure>
  )
}
