import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Actions, Choice, Demo, Result, Rows, Verdict, type Tone } from './DemoParts'
import css from './DemoParts.module.css'
import { ANSWERED, payoutEnd, SENT, SignalPayout, type Outcome } from './SignalPayout'
import { useFrames, useOnScreen, useStill, watched } from './SignalStage'

interface Answer { id: Outcome, label: string, raw: string, state: string, tone?: Tone, next: string }
const unknown: Answer = { id: 'unknown', label: 'Unclear', raw: '"PRC_09"', state: 'unsure', tone: 'warn', next: 'Nobody knows what PRC_09 means, so it isn’t sent again. The system asks the provider what happened.' }
const answers: Answer[] = [
  { id: 'paid', label: 'Paid', raw: '"SUCCESS"', state: 'paid', next: 'The provider paid it.' },
  { id: 'declined', label: 'Declined', raw: '"REJECTED"', state: 'declined', next: 'Nothing was paid, so the customer is owed a refund. That step isn’t built yet.' },
  unknown,
]
const waiting = 'Waiting for the provider to answer.'

// An answer nobody recognizes.
export function PayoutDemo({ active, alone }: { active: boolean, alone?: boolean }) {
  const still = useStill()
  const [stageRef, visible] = useOnScreen()
  const [answer, setAnswer] = useState(unknown)
  const [clock, setClock] = useState(0)
  const [touched, setTouched] = useState(false)

  const end = payoutEnd(answer.id)
  const t = still ? end : clock
  useFrames(active && watched(visible, touched || clock > 0) && t < end, seconds => setClock(Math.min(clock + seconds, end)))

  return (
    <Demo
      kicker={alone ? undefined : 'Remittance ledger / my own project, in development'}
      heading={alone ? 'h2' : 'h3'}
      title="When the answer is unclear"
      deck="Once a wallet is paid, the money is gone. If the payment provider’s answer is unclear, the system checks before it sends anything again."
      note="Simulation. The provider’s answers are examples."
      stageRef={stageRef}
      still={still}
      wide
      drawing={<SignalPayout outcome={answer.id} raw={answer.raw} t={t} />}
    >
      <Choice label="The provider answers" options={answers} value={answer.id} onChange={(id) => { setAnswer(answers.find(a => a.id === id) ?? unknown); setClock(0); setTouched(true) }} />
      <Actions>
        <Link href="/writing/unsure-is-not-failed" className={`inline-flex items-center gap-1.5 ${css.out}`}>Read the note<span className="sr-only"> on unknown payout responses</span><ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
      </Actions>
      <Result>
        <Rows rows={[{ name: 'provider said', state: t < SENT ? 'waiting' : answer.raw }, t < ANSWERED ? { name: 'payout state', state: 'waiting' } : { name: 'payout state', state: answer.state, tone: answer.tone }]} />
        <Verdict live={touched} options={[waiting, ...answers.map(a => a.next)]} value={t < ANSWERED ? waiting : answer.next} />
      </Result>
    </Demo>
  )
}
