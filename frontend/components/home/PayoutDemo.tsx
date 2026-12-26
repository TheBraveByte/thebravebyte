import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Action } from '@/components/ui'
import { Actions, Choice, Demo, Rows, Verdict, type Tone } from './DemoParts'

interface Answer { id: string, label: string, raw: string, state: string, tone?: Tone, next: string }
const unknown: Answer = { id: 'unknown', label: 'Something else', raw: '"PRC_09"', state: 'unsure', tone: 'warn', next: 'Not resent and not rerouted. The system asks the vendor what happened first.' }
const answers: Answer[] = [
  { id: 'paid', label: 'Paid', raw: '"SUCCESS"', state: 'succeeded', tone: 'good', next: 'Settled in its own transaction.' },
  { id: 'declined', label: 'Declined', raw: '"REJECTED"', state: 'declined', next: 'Known to have failed, so it is safe to try another way.' },
  unknown,
]

// An answer nobody recognizes.
export function PayoutDemo() {
  const [id, setId] = useState(unknown.id)
  const answer = answers.find(a => a.id === id) ?? unknown

  return (
    <Demo
      kicker="Remittance ledger / independent project"
      title="Unsure is not failed"
      deck="Once a wallet is paid, the money is gone. So an answer the system can't read gets its own state."
      note="Simulation. The vendor messages are examples."
    >
      <Choice label="The vendor answers" options={answers} value={id} onChange={setId} />
      <Rows rows={[{ name: 'vendor said', state: answer.raw }, { name: 'payout state', state: answer.state, tone: answer.tone }]} />
      <Verdict>{answer.next}</Verdict>
      <Actions>
        {/* Base UI gives a rendered anchor role="button"; it is still a link. */}
        <Action role={undefined} render={<Link href="/writing/unsure-is-not-failed" />}>Read the decision<ArrowRight className="arrow-r" aria-hidden="true" /></Action>
      </Actions>
    </Demo>
  )
}
