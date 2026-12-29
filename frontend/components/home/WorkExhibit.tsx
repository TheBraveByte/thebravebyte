'use client'
import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui'
import { OPENING } from '@/data/designs'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { PayoutDemo } from './PayoutDemo'
import { SignalLine, type Phase } from './SignalLine'
import { UploadDemo } from './UploadDemo'
import { VideoDemo } from './VideoDemo'
import css from './WorkExhibit.module.css'

// Editorial's film and Product's shirt have shown the encode, so there the payout comes first. The other modes open on it.
const tabs = OPENING
  ? [['video', 'Video'], ['payout', 'Payout'], ['upload', 'Upload']] as const
  : [['payout', 'Payout'], ['upload', 'Upload'], ['video', 'Video']] as const

// The opening plays once a visit. Coming back to the page finds it finished, on the tab that was open.
let played = false
let last: string = tabs[0][0]

export function WorkExhibit() {
  const reduced = useReducedMotion()
  const [seen] = useState(played)
  const [mode, setMode] = useState(last)
  const [phase, setPhase] = useState<Phase>(seen ? 'inside' : 'waiting')

  // Where a design draws a line from the headline to this card, a dot runs down it and the Video demo
  // starts when it lands. Anywhere else the demo just starts. Someone who scrolls first, or comes from
  // another page, doesn't wait either.
  useEffect(() => {
    if (seen) return
    let gone = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const arrive = () => { if (!gone) setPhase(now => now === 'inside' ? now : 'arrived') }
    const root = document.documentElement
    const run = root.classList.contains('is-nav') ? 0 : Number(getComputedStyle(root).getPropertyValue('--line-run'))
    const landed = run ? document.querySelector('h1 .dot')?.getAnimations()[0]?.finished : undefined
    Promise.resolve(landed).then(() => {
      if (gone || !run) return arrive()
      setPhase(now => now === 'waiting' ? 'running' : now)
      timer = setTimeout(arrive, run)
    }, arrive)
    addEventListener('scroll', arrive, { once: true, passive: true })
    return () => {
      gone = true
      clearTimeout(timer)
      removeEventListener('scroll', arrive)
    }
  }, [seen])

  function start() {
    played = true
    setPhase('inside')
  }
  function choose(tab: string) {
    last = tab
    setMode(tab)
  }

  const panel = (value: string, project: string) => ({ value, 'data-project': project, keepMounted: true, hidden: false, className: css.panel })
  return (
    <Tabs value={mode} onValueChange={choose} className="gap-4">
      <div className="demos-bar">
        <h2 id="work" className="sec-title">Demos from my work</h2>
        <TabsList activateOnFocus scrollable={false} aria-label="Demos from my work" className={css.tabs}>
          {tabs.map(([value, label]) => <TabsTrigger key={value} value={value} className="tab">{label}</TabsTrigger>)}
        </TabsList>
      </div>
      <div className={`demos-frame ${css.frame}`}>
        {/* All three stay mounted, so on a wide screen the exhibit is always as tall as the tallest. The CSS hides the inert ones. */}
        <div className={`demos-panel opposite ${css.exhibit}`}>
          <TabsContent {...panel('video', 'rixl')}><VideoDemo active={mode === 'video'} go={phase === 'arrived' || phase === 'inside'} seen={seen} onStart={start} /></TabsContent>
          <TabsContent {...panel('payout', 'remittance-ledger')}><PayoutDemo active={mode === 'payout'} /></TabsContent>
          <TabsContent {...panel('upload', 'rixl')}><UploadDemo active={mode === 'upload'} /></TabsContent>
        </div>
        <SignalLine phase={reduced ? 'inside' : phase} />
      </div>
    </Tabs>
  )
}
