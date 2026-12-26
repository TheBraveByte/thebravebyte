import type { Design } from '@/data/designs'
import css from './Miniature.module.css'

// The home page in miniature, drawn from a mode's own tokens and laid out the way that mode lays it out.
// It is a picture: its words come from attributes, so they are never read out, indexed or selected.
const T = ({ t, className }: { t: string, className?: string }) => <i className={className} data-t={t} />

// The video demo, once it is over. Each range is [where it starts, what became of it].
const rows: [string, [number, 'again' | 'lost' | ''][]][] = [
  ['worker 1', [[0, ''], [4, ''], [8, '']]],
  ['worker 2', [[1, ''], [5, 'again'], [6, '']]],
  ['worker 3', [[2, ''], [5, 'lost']]],
  ['worker 4', [[3, ''], [7, ''], [9, '']]],
]
const at = (n: number) => ({ '--at': n }) as object

export function Miniature({ design }: { design: Design }) {
  // Mono's one black panel, and Product's colour for each project, hang on these.
  const panel = design === 'mono' ? 'opposite' : ''
  const project = (slug: string) => design === 'product' ? slug : undefined
  return (
    <span className={css.page} aria-hidden="true">
      <span className={css.bar}><T t="Yusuf Akinleye" className={css.brand} /><T t="Work" /><T t="Writing" /><T t="About" /></span>
      <span className={css.hero}>
        <span className={css.who}><span className={css.photo} /><T t="Yusuf Akinleye" className={css.strong} /><T t="Backend engineer" className={css.quiet} /></span>
        <span className={css.title}><T t="I build backends" /> <T t="that know what to do" /> <span><T t="when things go wrong" /><i className={css.dot} /></span></span>
        <T className={css.lede} t="At Busha, a Nigerian digital-asset exchange, I work on business verification and staff tools. At Rixl, a video platform, I work on encoding, billing and authentication." />
        <span className={css.act}><T t="Email me" className={css.button} /><T t="See the work" className={css.link} /></span>
      </span>
      <span className={`${css.fig} ${panel}`} data-project={project('rixl')}>
        <T t="Encoding in short ranges" className={css.strong} />
        <span className={css.chart}>
          {rows.map(([name, ranges]) => (
            <span key={name} className={css.row}>
              <T t={name} className={css.quiet} />
              <span className={css.lane}>{ranges.map(([n, what]) => <i key={n} className={what && css[what]} style={at(n)} />)}</span>
            </span>
          ))}
          <span className={css.row}><T t="result" className={css.quiet} /><span className={css.lane}><i className={css.whole} /><i className={css.again} style={at(5)} /></span></span>
        </span>
        <T t="A worker crashes. Only its range is done again." className={css.cap} />
      </span>
      <span className={css.work}>
        <T t="Selected work" className={css.sec} />
        <span className={css.item} data-project={project('busha')}><T t="Busha" className={css.name} /><T t="Business verification and staff tools" className={css.news} /></span>
        <span className={css.item} data-project={project('rixl')}><T t="Rixl" className={css.name} /><T t="Video encoding, billing and authentication" className={css.news} /></span>
      </span>
    </span>
  )
}
