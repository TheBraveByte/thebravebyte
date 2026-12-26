import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { OutLink } from '@/components/OutLink'
import { Action, Slider } from '@/components/ui'
import { Actions, Choice, Demo } from './DemoParts'
import css from './DemoParts.module.css'

export const UPLOAD_SIZE = 420
const DROPPED_AT = 300
const methods = [{ id: 'resumable', label: 'Resumable' }, { id: 'single', label: 'Single request' }] as const

// What survives a dropped connection.
export function UploadDemo({ active, sent, onSent }: { active: boolean, sent: number, onSent: (sent: number) => void }) {
  const [method, setMethod] = useState<(typeof methods)[number]['id']>('resumable')
  const [sending, setSending] = useState(false)
  if (!active && sending) setSending(false)

  useEffect(() => {
    if (!sending) return
    const timer = setTimeout(() => {
      const next = Math.min(sent + 10, UPLOAD_SIZE)
      onSent(next)
      if (next === UPLOAD_SIZE) setSending(false)
    }, 140)
    return () => clearTimeout(timer)
  }, [sending, sent, onSent])

  const complete = sent === UPLOAD_SIZE
  const percent = Math.round((sent / UPLOAD_SIZE) * 100)

  function toggle() {
    // A single request has nothing to resume from: it starts again from zero.
    if (!sending && (complete || method === 'single')) onSent(0)
    setSending(!sending)
  }
  function choose(id: typeof method) {
    setSending(false)
    setMethod(id)
    if (sent === 0 || complete) onSent(DROPPED_AT)
  }
  function seek(value: number) {
    setSending(false)
    onSent(value)
  }

  const [title, status, action, Icon] = complete ? ['Upload complete', 'Complete', 'Replay', RotateCcw] as const
    : sending ? [`Sending, ${percent}%`, 'Uploading', 'Interrupt', Pause] as const
    : sent === 0 ? ['Ready to send', 'Ready', 'Start upload', Play] as const
    : [`Dropped at ${percent}%`, 'Interrupted', method === 'resumable' ? 'Resume upload' : 'Start over', Play] as const

  return (
    <Demo
      kicker="Rixl / Go SDK"
      title={title}
      deck="I added resumable uploads to the Go SDK. After a dropped connection, the upload continues from the last byte the server confirmed."
      note="Simulation. No file is uploaded. The server side was not live yet when this merged."
    >
      <Choice label="Upload method" options={methods} value={method} onChange={choose} />
      <div className={css.readout}><span aria-live="polite">{status}</span><span>{sent} / {UPLOAD_SIZE} MiB</span></div>
      <Slider className={css.slider} value={sent} onValueChange={seek} min={0} max={UPLOAD_SIZE} step={10} getAriaLabel={() => 'Simulated server offset in MiB'} />
      <Actions>
        <Action className={css.primary} onClick={toggle}><Icon aria-hidden="true" />{action}</Action>
        <OutLink href="https://github.com/rixlhq/rixl-go/pull/37" label="View the code" className={css.out} />
      </Actions>
    </Demo>
  )
}
