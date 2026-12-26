'use client'
import { useState } from 'react'
import { Action } from '@/components/ui'
import { Steady } from './Steady'
import demo from './Demo.module.css'
import s from './BentoEscrow.module.css'

// One payment in two parts, and who has each part. It opens after the first payout, so the drawing says
// something before anyone presses. The last step is the guard against an event that arrives twice.
const steps = [
  { paid: 0, says: 'The customer has paid, and Eazyfit holds all of it.', action: 'Accept the order' },
  { paid: 1, says: 'The stylist accepted the order, so 70 percent is paid out.', action: 'Complete the order' },
  { paid: 2, says: 'The order is completed, so the other 30 percent is paid out.', action: 'Send that event again' },
  { paid: 2, says: 'Ignored. That stage of the order already has a payout.', action: 'Start again' },
] as const

export function BentoEscrow() {
  const [i, setStep] = useState(1)
  const step = steps[i] ?? steps[1]
  return (
    <div className={demo.demo}>
      <div className={s.escrow} aria-hidden="true">
        <p>held by Eazyfit</p>
        <div className={s.place} />
        <p>paid to the stylist</p>
        <div className={s.place} />
        <b className={s.part} data-paid={step.paid > 0 || undefined}><span>70%</span></b>
        <b className={s.part} data-paid={step.paid > 1 || undefined}><span>30%</span></b>
        {i === 3 && <b className={s.again}>30%</b>}
      </div>
      <p className={demo.says} aria-live="polite"><Steady options={steps.map(x => x.says)} value={step.says} /></p>
      <Action className={demo.press} onClick={() => setStep((i + 1) % steps.length)}>
        <Steady options={steps.map(x => x.action)} value={step.action} />
      </Action>
    </div>
  )
}
