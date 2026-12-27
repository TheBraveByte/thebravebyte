import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Action } from '@/components/ui'
import { Actions, Choice, Demo, Result, Rows, Verdict, type Row } from './DemoParts'
import css from './DemoParts.module.css'
import { useFrames, useOnScreen, useStill, watched } from './SignalStage'
import { crashIn, plan, RETURNED, SignalVideo, victimAt, type Method } from './SignalVideo'

const methods: { id: Method, label: string }[] = [{ id: 'ranges', label: 'Short ranges' }, { id: 'whole', label: 'Whole video' }]

const before = { ranges: 'Several workers, one short range each.', whole: 'One worker, the whole video.' }
const after: Record<Method, { rows: Row[], verdict: string }> = {
  ranges: {
    rows: [{ name: 'finished work', state: 'kept' }, { name: 'to do again', state: 'one range' }],
    verdict: 'Another worker takes that range. The rest is kept.',
  },
  whole: {
    rows: [{ name: 'finished work', state: 'lost', tone: 'bad' }, { name: 'to do again', state: 'the whole video', tone: 'bad' }],
    verdict: 'The encode starts again from zero.',
  },
}
const verdicts = [...Object.values(before), ...Object.values(after).map(a => a.verdict)]
// Demo seconds in each real one. The opening run, crash and repair included, takes under 5.
const PACE = 1.6

// A worker crashes in the middle of an encode. Each run has one crash; the button brings it forward.
export function VideoDemo({ active, alone, go, seen, onStart }: { active: boolean, alone?: boolean, go: boolean, seen?: boolean, onStart?: () => void }) {
  const still = useStill()
  const [stageRef, visible] = useOnScreen()
  const [method, setMethod] = useState<Method>('ranges')
  const [crash, setCrash] = useState(crashIn('ranges'))
  const { end } = plan(method, crash)
  const [clock, setClock] = useState(seen ? end : 0)
  const [touched, setTouched] = useState(false)

  const t = still ? end : clock
  useFrames(active && (go || touched) && watched(visible, touched || clock > 0) && t < end, seconds => {
    if (clock === 0) onStart?.()
    setClock(Math.min(clock + seconds * PACE, end))
  })

  function crashOne() {
    const worker = t < crash.at ? victimAt(method, t) : undefined
    const next = worker === undefined ? crashIn(method) : { at: t, worker }
    setTouched(true)
    setCrash(next)
    setClock(next.at)
  }
  function choose(id: Method) {
    setTouched(true)
    setMethod(id)
    setCrash(crashIn(id))
    setClock(0)
  }

  const retried = t >= crash.at + RETURNED
  const rows: Row[] = retried ? after[method].rows : [
    { name: 'finished work', state: t < 1.2 || method === 'whole' ? 'none yet' : 'some of it' },
    t >= crash.at ? { name: 'worker', state: 'crashed', tone: 'bad' } : { name: 'worker', state: t > 0 ? 'encoding' : 'waiting' },
  ]

  return (
    <Demo
      kicker={alone ? undefined : 'Rixl / video encoding'}
      heading={alone ? 'h2' : 'h3'}
      title="Encoding in short ranges"
      deck="A long video is cut into short ranges, and several workers encode them at once. When one crashes, only its range is done again. I wrote nearly all of the splitting."
      note="Simulation. No Rixl system is contacted."
      stageRef={stageRef}
      still={still}
      drawing={<SignalVideo method={method} crash={crash} t={t} />}
    >
      <Choice label="How the video is encoded" options={methods} value={method} onChange={choose} />
      <Actions>
        <Action className={`${css.primary} ${css.moving}`} onClick={crashOne}>{retried ? 'Crash it again' : 'Crash a worker'}</Action>
        <Link href="/writing/one-range-one-retry" className={`inline-flex items-center gap-1.5 ${css.out}`}>Read the note<span className="sr-only"> on splitting a video</span><ArrowRight className="arrow-r h-4 w-4" aria-hidden="true" /></Link>
      </Actions>
      <Result>
        <Rows rows={rows} />
        <Verdict live={touched} options={verdicts} value={retried ? after[method].verdict : before[method]} />
      </Result>
    </Demo>
  )
}
