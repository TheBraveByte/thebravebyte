'use client'
import { useState, type CSSProperties } from 'react'
import { Action } from '@/components/ui'
import { Steady } from './Steady'
import demo from './Demo.module.css'
import s from './BentoEscrow.module.css'

// Eazyfit's escrow in 2 stages, and the guard against a payout event that arrives twice. It opens
// after the first payout, so the picture says something before anyone presses.
const steps = [
  { paid: 70, says: 'Order accepted. The first payout is recorded.', action: 'Confirm delivery' },
  { paid: 100, says: 'Delivered. The second payout is recorded.', action: 'Send that event twice' },
  { paid: 100, says: 'Ignored. That stage of the order already has a payout.', action: 'Start again' },
] as const

export function BentoEscrow() {
  const [i, setStep] = useState(0)
  const step = steps[i] ?? steps[0]
  return (
    <div className={demo.demo}>
      <p className={s.total}><span>{step.paid}%</span> released to the stylist</p>
      <div className={s.track} style={{ '--paid': step.paid / 100 } as CSSProperties} aria-hidden="true">
        <span className={s.fill}><i /></span>
        <i className={s.ball} />
        {i === 2 && <i className={s.again} />}
      </div>
      <div className={s.marks} aria-hidden="true"><span>acceptance</span><span>delivery</span></div>
      <p className={demo.says} aria-live="polite"><Steady options={steps.map(x => x.says)} value={step.says} /></p>
      <Action className={demo.press} onClick={() => setStep((i + 1) % steps.length)}>
        <Steady options={steps.map(x => x.action)} value={step.action} />
      </Action>
    </div>
  )
}
