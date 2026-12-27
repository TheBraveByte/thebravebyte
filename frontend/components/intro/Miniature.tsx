import type { Design } from '@/data/designs'
import css from './Miniature.module.css'

// The home page in miniature, drawn from a mode's own tokens and laid out the way that mode lays it out.
// It is a picture: its words come from attributes, so they are never read out, indexed or selected. All
// four are in the home page's HTML, so it has a few things from each part of the page and no more.
const T = ({ t, className }: { t: string, className?: string }) => <i className={className} data-t={t} />

// The video demo, once it is over. Each range is [where it starts, what became of it].
const rows: [string, [number, 'again' | 'lost' | undefined][]][] = [
  ['worker 1', [[0, undefined], [4, undefined], [8, undefined]]],
  ['worker 2', [[1, undefined], [5, 'again'], [6, undefined]]],
  ['worker 3', [[2, undefined], [5, 'lost']]],
  ['worker 4', [[3, undefined], [7, undefined], [9, undefined]]],
]

// Some of the roles in data/career.ts. The file itself is too long to send along for a picture. A stretch
// is [start, end] in years since 2019, and 8 is now.
const roles: [org: string, slug: string | undefined, stretches: [number, number][]][] = [
  ['Busha', 'busha', [[7.4, 8]]],
  ['Rixl', 'rixl', [[6.3, 8]]],
  ['Eazyfit', 'eazyfit', [[6.4, 7.7]]],
  ['Paymax', 'paymax', [[6, 7.3], [7.75, 7.85]]],
  ['SQE.io', undefined, [[4.7, 6]]],
  ['Fiverr', undefined, [[0, 3]]],
]
const at = (n: number, to?: number) => ({ '--at': n, '--to': to }) as object

export function Miniature({ design }: { design: Design }) {
  // Mono's black panels, and Product's colour for each company, hang on these.
  const panel = design === 'mono' ? 'opposite' : ''
  const project = (slug?: string) => design === 'product' ? slug : undefined
  return (
    <span className={css.page} aria-hidden="true">
      <span className={css.bar}><T t="Yusuf Akinleye" className={css.brand} /><T t="Work" /><T t="Writing" /><T t="About" /></span>
      <span className={css.hero}>
        <span className={css.who}><span className={css.photo} /><T t="Yusuf Akinleye" className={css.strong} /><T t="Backend engineer" className={css.quiet} /></span>
        <span className={css.title}><T t="I build backends" /> <T t="that know what to do" /> <span><T t="when things go wrong" /><i className={css.dot} /></span></span>
        <T className={css.lede} t="At Busha, a Nigerian digital-asset exchange, I work on business verification and staff tools. At Rixl, a video platform, I work on encoding, billing and analytics." />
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
        <span className={css.item} data-project={project('rixl')}><T t="Rixl" className={css.name} /><T t="Video encoding, billing and analytics" className={css.news} /></span>
      </span>
      <span className={`${css.path} ${panel}`}>
        <T t="Experience" className={css.sec} />
        <span className={css.years}><T t="2019" /><T t="now" /></span>
        {roles.map(([org, slug, stretches]) => (
          <span key={org} className={css.role} data-project={project(slug)}>
            <T t={org} />
            {stretches.map(([from, to]) => <u key={from} className={to === 8 ? css.now : undefined} style={at(from, to)} />)}
            {org === 'Paymax' && <T t="Transport, health, voting and payments" className={css.open} />}
          </span>
        ))}
      </span>
      <span className={css.end}>
        <span className={css.sec}><T t="Work with me" /><i className={css.dot} /></span>
        <span className={`${css.hire} ${panel}`}><T t="Hiring a backend engineer?" className={css.strong} /><T t="I’m available for remote roles." /><T t="Email me about a role" className={css.button} /></span>
        <T t="Home Work Writing About" className={css.foot} />
      </span>
    </span>
  )
}
