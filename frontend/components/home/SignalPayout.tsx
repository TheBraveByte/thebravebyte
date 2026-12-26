import type { CSSProperties } from 'react'
import { Ball, between, clamp, Label, Trail, type Point } from './SignalStage'
import css from './SignalStage.module.css'

export type Outcome = 'paid' | 'declined' | 'unknown'

const FORK = 0.4
const STOP = 0.6
// The three tracks. Each has its name just above it.
const PAID = 0.4
const DECLINED = 2.2
const UNSURE = 4
const NAME = 0.45
const START: Point = [0, PAID, 0.5]
const PROVIDER: Point = [FORK, PAID]
// Where the dot goes once the provider has answered. The wallet is as tall as the two routes into it.
const routes: Record<Outcome, Point[]> = {
  paid: [PROVIDER, [1, PAID, -1]],
  declined: [PROVIDER, [FORK, DECLINED], [1, DECLINED, -1]],
  unknown: [PROVIDER, [FORK, UNSURE], [STOP, UNSURE]],
}
export const SENT = 0.9
export const ANSWERED = 1.6
const LEG = 0.7
const ASK = 1.3
export const payoutEnd = (outcome: Outcome) => ANSWERED + LEG * (routes[outcome].length - 1) + (outcome === 'unknown' ? ASK : 0) + 0.1

export function SignalPayout({ outcome, raw, t }: { outcome: Outcome, raw: string, t: number }) {
  const route = routes[outcome]
  const legs = route.slice(1).map((to, i) => ({ from: route[i]!, to, p: clamp((t - ANSWERED) / LEG - i) }))
  const leg = legs.findLast(l => l.p > 0)
  const at = leg ? between(leg.from, leg.to, leg.p) : between(START, PROVIDER, clamp(t / SENT))
  const arrived = legs.at(-1)!.p === 1
  const unsure = outcome === 'unknown' && arrived
  // The question goes back to the provider, and the payout waits where it is.
  const asked = clamp((t - ANSWERED - LEG * 2) / ASK)
  const lit = (id: Outcome) => outcome === id && t >= ANSWERED ? 'on' : undefined

  return (
    <>
      <Label at={[0, -0.75]}>payout</Label>
      <Label at={[FORK, -0.75]} side="middle">provider</Label>
      <Label at={[1, -0.75]} side="end" tone={unsure ? 'on' : undefined}>{unsure ? 'wallet: paid?' : 'wallet'}</Label>
      <span className={css.tracks} style={{ '--x': FORK, '--stop': STOP, '--paid': PAID, '--declined': DECLINED, '--unsure': UNSURE } as CSSProperties}><i /><i /><i /><i /></span>
      <Label at={[FORK, PAID - NAME, 0.9]} tone={lit('paid')}>succeeded</Label>
      <Label at={[FORK, DECLINED - NAME, 0.9]} tone={lit('declined')}>declined</Label>
      <Label at={[FORK, UNSURE - NAME, 0.9]} tone={lit('unknown')}>unsure</Label>
      {lit('declined') && <Label at={[1, DECLINED + NAME, -2.4]} side="end" tone="on">another way</Label>}
      {t >= SENT && <Label at={[FORK, PAID + 0.6, -1]} side="end" tone="on">{raw}</Label>}
      <Trail a={START} b={PROVIDER} p={clamp(t / SENT)} tone={leg ? 'done' : 'live'} />
      {legs.map((l, i) => l.p > 0 && <Trail key={i} a={l.from} b={l.to} p={l.p} tone={outcome === 'declined' ? 'again' : outcome === 'paid' && arrived ? 'done' : 'live'} />)}
      <span className={css.wallet} style={{ '--row': PAID, '--rows': DECLINED - PAID } as CSSProperties} data-unknown={unsure || undefined} />
      <Ball at={at} look={unsure ? 'stopped' : undefined} />
      {unsure && <Label at={[STOP, UNSURE, 1]} tone="on"><span>not sent again</span></Label>}
      {unsure && asked < 1 && <Ball look="small" at={asked < 0.5 ? between([STOP, UNSURE], [FORK, UNSURE], asked * 2) : between([FORK, UNSURE], PROVIDER, asked * 2 - 1)} />}
    </>
  )
}
