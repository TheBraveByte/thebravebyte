import s from './DotCode.module.css'

// A made-up pattern that nothing can scan: a square grid, and a hexagon of dots around it with a few missing.
const SIDE = 6 // dots along one side
const missing = [3, 8, 16, 17, 25, 33]
const grid = ['101101', '010011', '110100', '001011', '101010', '011101']

const at = (n: number) => Math.round(n * 100) / 100
const corners = Array.from({ length: 6 }, (_, i) => [50 + 44 * Math.sin((i * Math.PI) / 3), 50 - 44 * Math.cos((i * Math.PI) / 3)] as const)
const dots = corners.flatMap(([x, y], i) => {
  const [nextX, nextY] = corners[(i + 1) % 6]!
  return Array.from({ length: SIDE }, (_, j) => [at(x + ((nextX - x) * j) / SIDE), at(y + ((nextY - y) * j) / SIDE)] as const)
}).filter((_, i) => !missing.includes(i))
const hexagon = `M${corners.map(c => c.map(at).join(' ')).join('L')}Z`
const cells = grid.flatMap((row, y) => [...row].map((on, x) => (on === '1' ? `M${32 + x * 6} ${32 + y * 6}h6v6h-6z` : ''))).join('')

const Code = ({ found }: { found?: boolean }) => (
  <svg viewBox="0 0 100 100" className={s.code} data-found={found || undefined}>
    {found && <path className={s.hexagon} d={hexagon} />}
    <path d={cells} />
    <g>{dots.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="2.1" />)}</g>
  </svg>
)

export function DotCode() {
  return (
    <div className={s.wrap}>
      <ol className={s.steps}>
        <li><div className={s.sheet} aria-hidden="true"><Code /></div><span>printed</span></li>
        <li><div className={s.photo} aria-hidden="true"><div className={s.tilted}><Code /></div></div><span>photographed at an angle</span></li>
        <li><div className={s.photo} aria-hidden="true"><div className={s.upright}><Code found /></div></div><span>dots found, picture turned upright</span></li>
        <li><div className={s.missing} /><span>message read back<span className="sr-only">: </span><b>not built</b></span></li>
      </ol>
    </div>
  )
}
