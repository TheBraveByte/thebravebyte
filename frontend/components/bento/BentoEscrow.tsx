'use client'
import { useState } from 'react'
import { Action } from '@/components/ui'
import { Steady } from './Steady'
import demo from './Demo.module.css'
import s from './BentoEscrow.module.css'

// Eazyfit's two-stage escrow, and the guard against a payout event that arrives twice.
const steps = [
  { paid: 0, says: 'The customer has paid. The money is held.', action: 'Accept the order' },
  { paid: 70, says: 'First stage recorded.', action: 'Confirm delivery' },
  { paid: 100, says: 'Second stage recorded.', action: 'Send that event twice' },
  { paid: 100, says: 'Ignored. That order and stage already has a payout.', action: 'Start again' },
] as const

export function BentoEscrow() {
  const [i, setStep] = useState(0)
  const step = steps[i] ?? steps[0]
  return (
    <div className={demo.demo}>
      <p className={s.total}><span>{step.paid}%</span> released to the stylist</p>
      <div className={s.track} aria-hidden="true"><i data-on={step.paid >= 70} /><i data-on={step.paid === 100} /></div>
      <div className={s.marks} aria-hidden="true"><span>acceptance</span><span>delivery</span></div>
      <p className={demo.says} aria-live="polite"><Steady options={steps.map(x => x.says)} value={step.says} /></p>
      <Action className={demo.press} onClick={() => setStep((i + 1) % steps.length)}>
        <Steady options={steps.map(x => x.action)} value={step.action} />
      </Action>
    </div>
  )
}
