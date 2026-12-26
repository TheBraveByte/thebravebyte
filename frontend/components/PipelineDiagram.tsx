import css from './PipelineDiagram.module.css'

// Drawn from the architecture in TheBraveByte/bloom-parser's README, not invented.
const nodes = [
  { label: 'request', x: 200, y: 26, w: 110 },
  { label: 'validate · detect', x: 200, y: 96, w: 164 },
  { label: 'image', x: 50, y: 176, w: 88 },
  { label: 'pdf', x: 150, y: 176, w: 88 },
  { label: 'xlsx', x: 250, y: 176, w: 88 },
  { label: 'text', x: 350, y: 176, w: 88 },
  { label: 'Document', x: 200, y: 256, w: 130, core: true },
  { label: 'CSV / XLSX', x: 110, y: 336, w: 130 },
  { label: 'Power BI', x: 290, y: 336, w: 130 },
]

export function PipelineDiagram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 362" role="img" aria-labelledby="pd-title pd-desc" className={`h-full w-full ${className}`}>
      <title id="pd-title">bloom-parser pipeline</title>
      <desc id="pd-desc">
        A request is validated and its format detected, then routed to one adapter per format:
        image (with an optional OCR engine), PDF, spreadsheet or text. Every adapter produces the
        same Document, which can be exported to CSV or XLSX, or published to Power BI.
      </desc>
      <g fill="none" stroke="color-mix(in srgb, var(--color-text-muted) 55%, transparent)" strokeWidth="1.5">
        <path d="M200 48 V74 M200 118 V136 M50 136 H350 M50 136 V154 M150 136 V154 M250 136 V154 M350 136 V154" />
        <path d="M50 198 V216 M150 198 V216 M250 198 V216 M350 198 V216 M50 216 H350 M200 216 V234" />
        <path d="M200 278 V296 M110 296 H290 M110 296 V314 M290 296 V314" />
        <path d="M16 198 V228" strokeDasharray="3 4" />
      </g>
      {/* A short dash travelling the main spine. */}
      <path className={css.flow} d="M200 48 V74 M200 118 V136 H150 V154 M150 198 V216 H200 V234 M200 278 V296 H290 V314" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
      <g fontFamily="var(--font-mono)" fontSize="14" textAnchor="middle">
        {nodes.map(n => (
          <g key={n.label}>
            <rect
              x={n.x - n.w / 2} y={n.y - 22} width={n.w} height="44" rx="10"
              fill={n.core ? 'color-mix(in srgb, var(--color-accent) 12%, var(--color-bg))' : 'var(--color-bg)'}
              stroke={n.core ? 'color-mix(in srgb, var(--color-accent) 60%, transparent)' : 'color-mix(in srgb, var(--color-text-muted) 45%, transparent)'}
            />
            <text x={n.x} y={n.y + 4.5} fill="var(--color-text)">{n.label}</text>
          </g>
        ))}
        <g textAnchor="start" fontSize="12" fill="var(--color-text-secondary)">
          <text x="2" y="243">OCR engine</text>
          <text x="2" y="258">behind an</text>
          <text x="2" y="273">interface</text>
        </g>
      </g>
    </svg>
  )
}
