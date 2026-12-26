import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Alarm } from '@/components/Alarm'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { PrintContact, SocialLinks } from '@/components/SocialLinks'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { roles, when } from '@/data/career'
import { FOLDLABS } from '@/data/site'
import { work } from '@/data/work'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'
import css from './page.module.css'

export const metadata = pageMeta({
  title: 'About Yusuf Akinleye, backend engineer',
  description: 'Yusuf Akinleye is a backend engineer in Nigeria who works in Go at Busha and Rixl, and the founder of FoldLabs. Experience, education and code review with AI.',
  path: '/about',
  type: 'profile',
})

const projectPage = (org: string) => work.find(w => w.name === org)?.slug
const aiSteps = ['Matches the pull request to its task', 'Lists the gaps', 'Suggests failure cases']
const mySteps = ['Read the diff', 'Check the tests']

export default function AboutPage() {
  return (
    <div className="page pt-12 md:pt-16 print:pt-5">
      <JsonLd graph={[
        { '@type': 'ProfilePage', url: `${SITE}/about`, name: 'About Yusuf Akinleye', mainEntity: personId() },
        ...personGraph(),
      ]} />
      <h1 className="page-title enter print:hidden">About<Dot /></h1>
      <section className={css.intro} aria-label="Introduction">
        <div className={`${css.portrait} enter [--i:1]`}>
          <Media name="yusuf-sq" alt="Yusuf Akinleye" width={800} height={800} widths={[480, 800]} sizes="(min-width: 768px) 256px, 144px" eager />
        </div>
        <div className="enter space-y-4 text-base text-text-secondary [--i:2]">
          <p className={css.message}>I’m Yusuf, a backend engineer in Nigeria. I mostly write Go.</p>
          <PrintContact />
          <p>
            I build payments, APIs and the background work that has to stay correct when a vendor
            times out or a worker dies.
          </p>
          <p>
            At <Link href="/work/busha" className="quiet-link">Busha</Link> I work on business
            verification, stocks and staff tools. At <Link href="/work/rixl" className="quiet-link">Rixl</Link>{' '}
            I work on video encoding, billing and authentication. I’ve also built delivery and
            health insurance systems.
          </p>
          <p>
            I founded <a href={FOLDLABS} target="_blank" rel="noopener" className="quiet-link">FoldLabs</a>,
            my own studio, where I design products and write the code. I also research AI, robotics and
            automation, and I’m learning{' '}
            <a href="https://rust-lang.org/learn/" target="_blank" rel="noopener" className="quiet-link">Rust</a>.
          </p>
        </div>
      </section>

      <section className={`rail mt-14 ${css.cv}`} aria-labelledby="experience" data-reveal>
        <h2 id="experience" className="section-title">Experience</h2>
        <ul className={`rows ${css.roles}`}>
          {roles.map((r) => {
            const slug = projectPage(r.org)
            return (
              <li key={r.org + r.title}>
                <span className={css.when} data-now={r.to === null || undefined}>{when(r)}</span>
                <b>{slug ? <Link href={`/work/${slug}`} className="quiet-link">{r.org}</Link> : r.org}</b>
                <span>{r.title}</span>
              </li>
            )
          })}
        </ul>
      </section>

      <section className={`rail mt-14 ${css.cv}`} aria-labelledby="education" data-reveal>
        <h2 id="education" className="section-title">Education</h2>
        <ul className={`rows ${css.roles}`}>
          <li><span className={css.when}>2018 to 2024</span><b>University of Ilorin</b><span>B.Eng. Electrical and Electronics Engineering</span></li>
        </ul>
      </section>

      <section className={`rail mt-14 ${css.cv}`} aria-labelledby="alarm" data-reveal>
        <h2 id="alarm" className="section-title">When to sound the alarm</h2>
        <div>
          <Alarm />
          <p className="mt-6 text-text-secondary print:hidden">
            The remittance ledger I’m building has the same problem: a payout vendor can send back an
            answer the system can’t read. I made that its own state, “unsure”. The payout is not sent
            again until its real state is known.
          </p>
          <Link href="/writing/unsure-is-not-failed" className="act font-medium print:hidden">Read the note<ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className={`rail mt-14 ${css.cv}`} aria-labelledby="how-i-use-ai" data-reveal>
        <h2 id="how-i-use-ai" className="section-title">How I review code with AI</h2>
        <div className={css.handover}>
          <div className={css.half}>
            <h3>AI suggests what to check</h3>
            <ul>{aiSteps.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className={`${css.half} ${css.mine}`}>
            <h3><i className={css.signal} aria-hidden="true" />I read the code and decide</h3>
            <ul>{mySteps.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className={`rail mt-14 print:hidden ${css.contact}`} aria-labelledby="contact" data-reveal>
        <h2 id="contact">Get in touch<Dot /></h2>
        <div>
          <p className="max-w-[38rem] text-base text-text-secondary">
            Hiring a backend engineer, or need one on contract? Email me and tell me what you’re building.
            To work with my studio, go to <a href={FOLDLABS} target="_blank" rel="noopener" className="quiet-link">FoldLabs</a>.
          </p>
          <p className="mt-5"><WorkWithMeEmail label="Email me" /></p>
          <SocialLinks className="mt-3 text-[15px] text-text-secondary" />
        </div>
      </section>
    </div>
  )
}
