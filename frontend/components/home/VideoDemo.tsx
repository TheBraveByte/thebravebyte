import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Action } from '@/components/ui'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { Actions, Choice, Demo, Rows, Verdict, type Row } from './DemoParts'
import css from './DemoParts.module.css'

const methods = [{ id: 'ranges', label: 'Short ranges' }, { id: 'whole', label: 'Whole video' }] as const
type Method = (typeof methods)[number]['id']

const before = { ranges: 'Many workers, one short range each.', whole: 'One worker, the whole file.' }
const after: Record<Method, { rows: Row[], verdict: string }> = {
  ranges: {
    rows: [{ name: 'finished work', state: 'kept', tone: 'good' }, { name: 'to encode again', state: 'one range', tone: 'good' }],
    verdict: 'Another worker takes that range. The rest is kept.',
  },
  whole: {
    rows: [{ name: 'finished work', state: 'lost', tone: 'bad' }, { name: 'to encode again', state: 'the whole video', tone: 'bad' }],
    verdict: 'The encode starts again from zero.',
  },
}

// A worker dies in the middle of an encode.
export function VideoDemo({ active }: { active: boolean }) {
  const reduced = useReducedMotion()
  const [method, setMethod] = useState<Method>('ranges')
  const [step, setStep] = useState<'idle' | 'crashed' | 'done'>('idle')
  if (!active && step === 'crashed') setStep('idle')

  useEffect(() => {
    if (step !== 'crashed') return
    const timer = setTimeout(() => setStep('done'), reduced ? 0 : 800)
    return () => clearTimeout(timer)
  }, [step, reduced])

  const done = step === 'done'
  const rows: Row[] = done ? after[method].rows : [
    { name: 'finished work', state: 'most of it' },
    step === 'crashed' ? { name: 'worker', state: 'stopped', tone: 'bad' } : { name: 'worker', state: 'encoding' },
  ]

  return (
    <Demo
      kicker="Rixl / video encoding"
      title="One range, one retry"
      deck="I built the stages that split a video into short ranges, encode them on many workers and join the result. Try crashing one."
      note="Simulation. No Rixl system is contacted."
    >
      <Choice label="How the video is encoded" options={methods} value={method} onChange={(id) => { setMethod(id); setStep('idle') }} />
      <Rows rows={rows} />
      <Verdict>{done ? after[method].verdict : before[method]}</Verdict>
      <Actions>
        <Action className={css.primary} onClick={() => setStep('crashed')}>{done ? 'Crash it again' : 'Crash a worker'}</Action>
        <Link href="/writing/one-range-one-retry" className={`inline-flex items-center gap-1.5 ${css.out}`}>Read the decision<ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
      </Actions>
    </Demo>
  )
}
