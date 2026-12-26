import css from './PipelineDiagram.module.css'

// Drawn from the architecture in TheBraveByte/bloom-parser's README, not invented.
const stops = [
  { label: 'request', x: 150, y: 14 },
  { label: 'validate · detect', x: 150, y: 58 },
  { label: 'image', x: 24, y: 128 },
  { label: 'pdf', x: 108, y: 128 },
  { label: 'xlsx', x: 178, y: 128 },
  { label: 'text', x: 252, y: 128 },
  { label: 'OCR', x: 24, y: 172, optional: true },
  { label: 'CSV / XLSX', x: 82, y: 328 },
  { label: 'Power BI', x: 218, y: 328 },
]

export function PipelineDiagram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 304 340" role="img" aria-labelledby="pd-title pd-desc" className={`${css.diagram} block h-auto w-full ${className}`}>
      <title id="pd-title">bloom-parser pipeline</title>
      <desc id="pd-desc">
        A request is validated and its format detected, then routed to one adapter per format:
        image (with an optional OCR engine), PDF, spreadsheet or text. Every adapter produces the
        same Document, which can be exported to CSV or XLSX, or published to Power BI.
      </desc>
      <g fill="none" stroke="color-mix(in srgb, var(--color-text-muted) 60%, transparent)" strokeWidth="2">
        <path d="M150 14V92M32 92H244a8 8 0 0 1 8 8V208a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V100a8 8 0 0 1 8-8" />
        <path d="M108 92V216M178 92V216M150 216V290M82 328V298a8 8 0 0 1 8-8H210a8 8 0 0 1 8 8V328" />
      </g>
      {/* A signal travels one file's way through. */}
      <path className={css.flow} pathLength="100" d="M150 14V92H108V216H150V290H210a8 8 0 0 1 8 8V328" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
      <g fontFamily="var(--font-mono)" fontSize="13.5" fill="var(--color-text)">
        {stops.map(({ label, x, y, optional }) => (
          <g key={label}>
            <circle cx={x} cy={y} r="5" fill="var(--color-surface)" stroke="var(--color-text-muted)" strokeWidth="2" strokeDasharray={optional ? '3 2.2' : undefined} />
            <text x={x + 13} y={y + 4.5}>{label}</text>
          </g>
        ))}
        <circle cx="150" cy="253" r="7" fill="var(--color-accent)" />
        <text x="165" y="257.5" fontWeight="500">Document</text>
      </g>
    </svg>
  )
}
