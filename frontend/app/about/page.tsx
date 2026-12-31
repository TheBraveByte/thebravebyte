import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Alarm } from '@/components/Alarm'
import { BookCall } from '@/components/BookCall'
import { Dot } from '@/components/Dot'
import { JsonLd } from '@/components/JsonLd'
import { Media } from '@/components/Media'
import { CvLink } from '@/components/CvLink'
import { PrintContact, SocialLinks } from '@/components/SocialLinks'
import { WorkWithMeEmail } from '@/components/home/WorkWithMeEmail'
import { NewTab, OutLink } from '@/components/OutLink'
import { dates, roles, talk, training } from '@/data/career'
import { FILM, OTHERS } from '@/data/designs'
import { CALL_OPEN, FOLDLABS, SKILLS_FLOW } from '@/data/site'
import { pageOf } from '@/data/work'
import { pageMeta, personGraph, personId, SITE } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'About Yusuf Akinleye, backend engineer',
  description: 'Yusuf Akinleye is a backend engineer in Nigeria. Experience, education and how I work with AI.',
  path: '/about',
  type: 'profile',
})

const agentSteps = ['Read the code and propose a plan', 'Draft the change', 'Review it, with one agent for each risk', 'Try to prove each finding wrong']
const mySteps = ['Approve the plan', 'Read the diff', 'Check the tests', 'Say when to commit, push and merge']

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
          <p className="message">I’m Yusuf, a backend engineer in Nigeria.</p>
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
            I research AI, robotics and automation, and on the side I’m building{' '}
            <a href={FOLDLABS} target="_blank" rel="noopener" className="quiet-link">foldlab<NewTab /></a>,
            where I design products and write the code. I’m learning{' '}
            <a href="https://rust-lang.org/learn/" target="_blank" rel="noopener" className="quiet-link">Rust<NewTab /></a>,
            and some of my recent work at Rixl is in it.
          </p>
          <CvLink className="print:hidden" />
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
                  {r.work && <p>{r.link ? <OutLink href={r.link.href} label={r.work} className="quiet-link" /> : r.work}</p>}
                </div>
              </li>
            )
          })}
        </ul>
        {FILM && <Link href="/#roles" className="act with-film print:hidden">What I did in each role <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>}
        {OTHERS && <Link href="/#path" className="act without-film print:hidden">What I did in each role <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>}
      </section>

      <section className="sec cv" aria-labelledby="training">
        <h2 id="training" className="sec-title">AI training</h2>
        <ul className="roles">
          {training.map(t => (
            <li key={t.org}><span className="role-when label">{t.when}</span><b>{t.org}</b><div><p className="role-title">{t.title} <span className="whitespace-nowrap">({t.terms})</span></p><p>{t.did}</p></div></li>
          ))}
        </ul>
      </section>

      <section className="sec cv" aria-labelledby="talks">
        <h2 id="talks" className="sec-title">Talks</h2>
        <ul className="roles">
          <li><span className="role-when label">{talk.when}</span><b>{talk.event}</b><div><p className="role-title">Guest speaker <span className="whitespace-nowrap">(online)</span></p><p>What an AI system in a business may do, how to prove what it did, and how to stop it. Hosted by {talk.host}.</p><OutLink href={talk.href} label="See the slides" className="act" /></div></li>
        </ul>
      </section>

      <section className="sec cv" aria-labelledby="education">
        <h2 id="education" className="sec-title">Education</h2>
        <ul className="roles">
          <li><span className="role-when label">2018 to 2024</span><b>University of Ilorin</b><span>B.Eng. Electrical and Electronics Engineering</span></li>
        </ul>
      </section>

      <section className="sec cv print:hidden" aria-labelledby="alarm" data-reveal>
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

      <section className="sec cv print:hidden" aria-labelledby="how-i-use-ai" data-reveal>
        <h2 id="how-i-use-ai" className="sec-title">How I work with AI</h2>
        <div className="handover draws">
          <div className="half">
            <h3>Coding agents do the first pass</h3>
            <ul>{agentSteps.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="half mine">
            <h3><i className="signal" aria-hidden="true" />I decide</h3>
            <ul>{mySteps.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-6">
          <Link href="/writing/spec-before-the-code" className="act">Why I write a spec first <ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
          <OutLink href={SKILLS_FLOW} label="The skills I use, on GitHub" className="act" />
        </div>
      </section>

      <section className="sec contact print:hidden" aria-labelledby="contact">
        <h2 id="contact" className="sec-title">Get in touch<Dot /></h2>
        <div className="sec-body">
          <p>
            I’m available for remote roles and for contract work. {CALL_OPEN ? 'Email me, or pick a time to talk.' : 'Email me and tell me what you’re building.'}
          </p>
          <p className="ask-ways mt-5"><WorkWithMeEmail label="Email me" /><BookCall /></p>
          <SocialLinks className="routes-social" />
        </div>
      </section>
    </div>
  )
}
