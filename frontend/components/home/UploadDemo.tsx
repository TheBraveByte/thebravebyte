import { useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { OutLink } from '@/components/OutLink'
import { Action, Slider } from '@/components/ui'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { Actions, Choice, Demo, Result, Rows, Verdict } from './DemoParts'
import css from './DemoParts.module.css'
import { useFrames, useOnScreen } from './SignalStage'
import stage from './SignalStage.module.css'
import { SignalUpload } from './SignalUpload'

const SIZE = 420
const DROPPED_AT = 300
const SPEED = 75
const methods = [{ id: 'resumable', label: 'Resumable' }, { id: 'single', label: 'Single request' }] as const
const verdicts = { resumable: 'The next try starts where the last one dropped.', single: 'A single request starts again from zero.', complete: `All ${SIZE} MiB sent.` }

// What survives a dropped connection.
export function UploadDemo({ active }: { active: boolean }) {
  const reduced = useReducedMotion()
  const [stageRef, visible] = useOnScreen()
  const [method, setMethod] = useState<(typeof methods)[number]['id']>('resumable')
  const [sending, setSending] = useState(false)
  // How far the file has got, and where each try started and stopped.
  const [at, setAt] = useState(DROPPED_AT)
  const [past, setPast] = useState<{ from: number, to: number }[]>([])
  const [from, setFrom] = useState(0)

  if (sending && (!active || at === SIZE)) setSending(false)
  useFrames(sending && visible > 0, seconds => setAt(Math.min(at + seconds * SPEED, SIZE)))

  const sent = Math.round(at / 10) * 10
  const complete = at === SIZE
  const percent = Math.round((sent / SIZE) * 100)

  function start(at: number, past: { from: number, to: number }[]) {
    setPast(past)
    setFrom(at)
    setAt(reduced ? SIZE : at)
    setSending(!reduced)
  }
  function toggle() {
    if (sending) {
      setSending(false)
      setAt(sent)
    } else if (complete || sent === 0) start(0, [])
    // A single request has nothing to resume from: it starts again from zero.
    else start(method === 'single' ? 0 : sent, [...past, { from, to: sent }])
  }
  function rest(at: number) {
    setSending(false)
    setPast([])
    setFrom(0)
    setAt(at)
  }

  const [title, status, action, Icon] = complete ? ['Upload complete', 'complete', 'Replay', RotateCcw] as const
    : sending ? [`Sending, ${percent}%`, 'uploading', 'Interrupt', Pause] as const
    : sent === 0 ? ['Ready to send', 'ready', 'Start upload', Play] as const
    : [`Dropped at ${percent}%`, 'interrupted', method === 'resumable' ? 'Resume upload' : 'Start over', Play] as const

  return (
    <Demo
      kicker="Rixl / Go SDK"
      title={title}
      deck="When the connection drops, the upload carries on from the last byte the server confirmed. I added this to Rixl’s Go SDK."
      note="Simulation. No file is uploaded, and the server side of this isn’t live yet."
      stageRef={stageRef}
      drawing={<SignalUpload tries={[...past, { from, to: at }].map(t => ({ from: t.from / SIZE, to: t.to / SIZE }))} keeps={method === 'resumable'} sending={sending} />}
      under={<Slider className={stage.handle} value={Math.round(at)} onValueChange={rest} min={0} max={SIZE} step={10} getAriaLabel={() => 'How much of the file has arrived, in MiB'} />}
    >
      <Choice label="Upload method" options={methods} value={method} onChange={(id) => { setMethod(id); rest(sent === 0 || complete ? DROPPED_AT : sent) }} />
      <Actions>
        <Action className={css.primary} onClick={toggle}><Icon aria-hidden="true" />{action}</Action>
        <OutLink href="https://github.com/rixlhq/rixl-go/blob/main/sdk/tus.go" label="View the code" className={css.out} />
      </Actions>
      <Result>
        <Rows rows={[{ name: 'upload', state: status, live: true }, { name: 'sent', state: `${sent} / ${SIZE} MiB` }]} />
        <Verdict live options={Object.values(verdicts)} value={verdicts[complete ? 'complete' : method]} />
      </Result>
    </Demo>
  )
}
