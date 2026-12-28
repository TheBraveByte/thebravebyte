import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Alarm } from '@/components/Alarm'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { PrintButton } from '@/components/PrintButton'
import { PrintContact, SocialLinks } from '@/components/SocialLinks'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { NewTab, OutLink } from '@/components/OutLink'
import { dates, roles } from '@/data/career'
import { FOLDLABS } from '@/data/site'
import { pageOf } from '@/data/work'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'About Yusuf Akinleye, backend engineer',
  description: 'Yusuf Akinleye is a backend engineer in Nigeria who works in Go at Busha and Rixl, and the founder of FoldLabs. Experience, education and code review with AI.',
  path: '/about',
  type: 'profile',
})

const aiSteps = ['Matches the pull request to its task', 'Lists the gaps', 'Suggests failure cases']
const mySteps = ['Read the diff', 'Check the tests']

export default function AboutPage() {
  return (
    <div className="page about">
      <JsonLd graph={[
        { '@type': 'ProfilePage', url: `${SITE}/about`, name: 'About Yusuf Akinleye', mainEntity: personId() },
        ...personGraph(),
      ]} />
      <h1 className="page-title enter print:hidden">About<Dot /></h1>
      <section className="about-intro" aria-label="Introduction">
        <div className="about-photo enter [--i:1]">
          <Media name="yusuf-head" alt="Yusuf Akinleye" width={1200} height={1200} widths={[480, 800, 1200]} sizes="(min-width: 900px) 500px, 202px" eager />
        </div>
        <div className="about-words enter [--i:2]">
          <p className="message">I’m Yusuf, a backend engineer in Nigeria. I mostly write Go.</p>
          <PrintContact />
          <p>
            I build payments, APIs and the background work that has to stay correct when a provider
            times out or a server crashes.
          </p>
          <p>
            At <Link href="/work/busha" className="quiet-link">Busha</Link> I work on business
            verification and staff tools. At <Link href="/work/rixl" className="quiet-link">Rixl</Link>{' '}
            I work on video encoding, billing and analytics. I’ve also built payouts for a
            marketplace, transport and health services, research prototypes and booking systems.
          </p>
          <p>
            I founded <a href={FOLDLABS} target="_blank" rel="noopener" className="quiet-link">FoldLabs<NewTab /></a>,
            my own studio, where I design products and write the code. I also research AI, robotics and
            automation. I’m learning{' '}
            <a href="https://rust-lang.org/learn/" target="_blank" rel="noopener" className="quiet-link">Rust<NewTab /></a>,
            and some of my recent work at Rixl is in it.
          </p>
          <PrintButton />
        </div>
      </section>

      <section className="sec cv" aria-labelledby="experience">
        <h2 id="experience" className="sec-title">Experience</h2>
        <ul className="roles">
          {roles.map((r) => {
            const slug = pageOf(r.org)
            return (
              <li key={r.org} data-project={slug}>
                <span className="role-when label" data-now={r.to === null || undefined}>{dates(r)}</span>
                <b>{slug ? <Link href={`/work/${slug}`} className="quiet-link">{r.org}</Link> : r.org}</b>
                <div>
                  <p className="role-title">{r.title}{r.terms && <> <span className="whitespace-nowrap">({r.terms})</span></>}</p>
                  {r.what && <p>{r.what}. {r.did?.join(' ') ?? `${r.work}.`}</p>}
                  {r.link && <OutLink {...r.link} className="act" />}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="sec cv" aria-labelledby="education">
        <h2 id="education" className="sec-title">Education</h2>
        <ul className="roles">
          <li><span className="role-when label">2018 to 2024</span><b>University of Ilorin</b><span>B.Eng. Electrical and Electronics Engineering</span></li>
        </ul>
      </section>

      <section className="sec cv" aria-labelledby="alarm" data-reveal>
        <h2 id="alarm" className="sec-title">My fire detector</h2>
        <div className="sec-body">
          <Alarm />
          <p className="print:hidden">
            The remittance ledger I’m building has the same problem: a payout provider can send back an
            answer the system can’t read. I made that its own state, “unsure”. The payout is not sent
            again until its real state is known.
          </p>
          <Link href="/writing/unsure-is-not-failed" className="act print:hidden">Read the note<span className="sr-only"> on unknown payout responses</span><ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="sec cv" aria-labelledby="how-i-use-ai" data-reveal>
        <h2 id="how-i-use-ai" className="sec-title">How I review code with AI</h2>
        <div className="handover draws">
          <div className="half">
            <h3>AI suggests what to check</h3>
            <ul>{aiSteps.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="half mine">
            <h3><i className="signal" aria-hidden="true" />I read the code and decide</h3>
            <ul>{mySteps.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sec contact print:hidden" aria-labelledby="contact">
        <h2 id="contact" className="sec-title">Get in touch<Dot /></h2>
        <div className="sec-body">
          <p>
            I’m available for remote roles and for contract work. Email me and tell me what you’re building.
            To work with my studio, go to <a href={FOLDLABS} target="_blank" rel="noopener" className="quiet-link">FoldLabs<NewTab /></a>.
          </p>
          <p className="mt-5"><WorkWithMeEmail label="Email me" /></p>
          <SocialLinks className="routes-social" />
        </div>
      </section>
    </div>
  )
}
