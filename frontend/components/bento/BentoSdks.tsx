import s from './BentoSdks.module.css'

const rows = Array.from({ length: 8 }, (_, i) => 14 + i * 25)
const branch = (y: number) => `M214 102 C241 102 241 ${y} 268 ${y}`

export function BentoSdks() {
  return (
    <svg viewBox="0 0 360 204" role="img" aria-label="Service definitions generate one API spec, and the spec generates eight SDKs" className={s.sdks}>
      <g fill="none" stroke="var(--color-border)" strokeWidth="1.5">
        <path d="M107 102H130" />
        {rows.map(y => <path key={y} d={branch(y)} />)}
      </g>
      <g className={s.flow} fill="none" stroke="var(--tile)" strokeWidth="2" strokeLinecap="round">
        <path d="M107 102H130" pathLength="100" />
        {rows.map((y, i) => <path key={y} d={branch(y)} pathLength="100" style={{ animationDelay: `${(0.5 + i * 0.07).toFixed(2)}s` }} />)}
      </g>
      <g fontFamily="var(--font-mono)" fontSize="14" textAnchor="middle" fill="var(--color-text)">
        <rect x="1" y="70" width="106" height="64" rx="12" fill="var(--color-surface)" stroke="var(--color-border)" />
        <text x="54" y="98" fontSize="13">service</text>
        <text x="54" y="117" fontSize="13">definitions</text>
        <rect x="130" y="70" width="84" height="64" rx="12" fill="color-mix(in srgb, var(--tile) 14%, var(--color-surface))" stroke="var(--tile)" />
        <text x="172" y="107">one spec</text>
        {rows.map((y, i) => (
          <g key={y}>
            <rect x="268" y={y - 10} width="90" height="20" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
            <text x="313" y={y + 4.5} fontSize="13" fill="var(--color-text-secondary)">{`SDK ${i + 1}`}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
