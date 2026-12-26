import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { problems } from '@/data/problems'

// The breadth of the work as questions. Two projects can share a subject and still ask different things.
export function Problems() {
  return (
    <section className="sec" aria-labelledby="problems">
      <h2 id="problems" className="sec-title" data-reveal>Problems I’ve worked on</h2>
      <div className="problem-groups">
        {problems.map(group => (
          <section key={group.id} className="problem-group" aria-labelledby={`p-${group.id}`} data-reveal>
            <h3 id={`p-${group.id}`} className="problem-kind">{group.kind}</h3>
            <ul className="problem-list">
              {group.items.map(p => (
                <li key={p.ask} data-project={p.slug}>
                  <Link href={p.to} className="problem">
                    <span className="problem-where">{p.where}</span>
                    <b className="problem-ask">{p.ask}</b>
                    <span className="problem-did">{p.did}</span>
                    <ArrowRight className="arrow-r go" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}
