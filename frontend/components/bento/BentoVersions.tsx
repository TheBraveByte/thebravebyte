'use client'
import { useState } from 'react'
import { Action } from '@/components/ui'
import { Steady } from './Steady'
import demo from './Demo.module.css'
import s from './BentoVersions.module.css'

// An example of the behaviour, not a Busha screen: replacing a document adds a version, and
// the business stays verified while the new one is reviewed.
const steps = [
  { one: 'approved', two: 'not sent', says: 'The business is verified.', action: 'Send a new version' },
  { one: 'approved', two: 'in review', says: 'Still verified while the new document is reviewed.', action: 'Approve it' },
  { one: 'replaced', two: 'approved', says: 'The new document is current. The old one is kept.', action: 'Start again' },
] as const

const Lane = ({ version }: { version?: 'one' | 'two' }) => (
  <span className={s.lane} data-version={version} aria-hidden="true"><i className={s.bar} />{version && <i className={s.dot} />}</span>
)

export function BentoVersions() {
  const [i, setStep] = useState(0)
  const step = steps[i] ?? steps[0]
  return (
    <div className={demo.demo}>
      {/* Time runs left to right. The top bar never breaks; the dot marks the version in use. */}
      <ul className={s.docs} data-step={i}>
        <li><span>Business</span><Lane /><span>verified</span></li>
        <li><span>Version 1</span><Lane version="one" /><span>{step.one}</span></li>
        <li data-state={step.two}><span>Version 2</span><Lane version="two" /><span>{step.two}</span></li>
      </ul>
      <p className={demo.says} aria-live="polite"><Steady options={steps.map(x => x.says)} value={step.says} /></p>
      <Action className={demo.press} onClick={() => setStep((i + 1) % steps.length)}>
        <Steady options={steps.map(x => x.action)} value={step.action} />
      </Action>
    </div>
  )
}
