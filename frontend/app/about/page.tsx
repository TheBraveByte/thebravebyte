import Link from 'next/link'
import { Alarm } from '@/components/Alarm'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { roles, when } from '@/data/career'
import { FOLDLABS } from '@/data/site'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'
import css from './page.module.css'

export const metadata = pageMeta({
  title: 'About Yusuf Akinleye, backend engineer',
  description: 'Yusuf Akinleye is a backend engineer who works in Go at Busha and Rixl, and the founder of FoldLabs. Experience, education and contact links.',
  path: '/about',
  type: 'profile',
})

export default function AboutPage() {
  return (
    <div className="page pt-12 md:pt-16">
      <JsonLd graph={[
        { '@type': 'ProfilePage', url: `${SITE}/about`, name: 'About Yusuf Akinleye', mainEntity: personId() },
        ...personGraph(),
      ]} />
      <h1 className="page-title enter">About<Dot /></h1>
      <section className="mt-8 grid gap-8 md:grid-cols-[13rem_minmax(0,46rem)] md:gap-10 min-[1060px]:grid-cols-[19rem_minmax(0,46rem)]" aria-label="Introduction">
        <div className={`${css.portrait} enter w-40 self-start [--i:1] md:w-full md:max-w-[15rem]`}>
          <Media name="yusuf-sq" alt="Yusuf Akinleye" width={800} height={800} widths={[480, 800]} sizes="240px" eager />
        </div>
        <div className="enter space-y-4 text-[17px] text-text-secondary [--i:2]">
          <p className="text-[20px] leading-snug text-text md:text-[22px]">
            I'm Yusuf Akinleye, a backend engineer. I mostly write Go.
          </p>
          <p>
            At <Link href="/work/busha" className="quiet-link">Busha</Link> I work on business
            verification, stocks and staff tools. At <Link href="/work/rixl" className="quiet-link">Rixl</Link>{' '}
            I work on video encoding, billing and authentication. I've also built payment, delivery
            and health insurance systems.
          </p>
          <p>
            I founded <a href={FOLDLABS} target="_blank" rel="noopener" className="quiet-link">FoldLabs</a>,
            my own studio, where I design products and write the code.          </p>
          <p>
            I also research AI, robotics and automation. I built a machine-learning fire detector
            that runs on a Raspberry Pi 4, and I'm learning{' '}
            <a href="https://rust-lang.org/learn/" target="_blank" rel="noopener" className="quiet-link">Rust</a>.
          </p>
        </div>
      </section>

      <section className="rail mt-12" aria-labelledby="alarm" data-reveal>
        <h2 id="alarm" className="section-title">When to sound the alarm</h2>
        <Alarm />
      </section>

      <section className="rail mt-12" aria-labelledby="experience" data-reveal>
        <h2 id="experience" className="section-title">Experience</h2>
        <ul className={`rows ${css.roles}`}>
          {roles.map(r => <li key={r.org + r.title}><span className={css.when}>{when(r)}</span><span><b>{r.org}</b> {r.title}</span></li>)}
        </ul>
      </section>

      <section className="rail mt-12" aria-labelledby="education" data-reveal>
        <h2 id="education" className="section-title">Education</h2>
        <ul className={`rows ${css.roles}`}>
          <li><span className={css.when}>2018 to 2024</span><span><b>University of Ilorin</b> B.Eng. Electrical and Electronics Engineering</span></li>
        </ul>
      </section>
    </div>
  )
}
