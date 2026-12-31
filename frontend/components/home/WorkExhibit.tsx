'use client'
import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { PayoutDemo } from './PayoutDemo'
import { SignalLine, type Phase } from './SignalLine'
import { UploadDemo } from './UploadDemo'
// import { VideoDemo } from './VideoDemo'
import css from './WorkExhibit.module.css'

// The video demo is only on Rixl's page, because the opening of this one tells the same story. The upload doesn't come
// first: its server side isn't live yet.
const tabs = [/* ['video', 'Video'], */ ['payout', 'Payout'], ['upload', 'Upload']] as const

// The opening plays once a visit. Coming back to the page finds it finished, on the tab that was open.
let played = false
let last: string = tabs[0][0]

export function WorkExhibit() {
  const reduced = useReducedMotion()
  const [seen] = useState(played)
  const [mode, setMode] = useState(last)
  const [phase, setPhase] = useState<Phase>(seen ? 'inside' : 'waiting')

  // Where a design draws a line from the headline to this card, a dot runs down it once. Someone who scrolls first,
  // or comes from another page, finds it there already.
  useEffect(() => {
    if (seen) return
    let gone = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const arrive = () => {
      if (gone) return
      played = true
      setPhase('inside')
    }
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
        {/* All of them stay mounted, so on a wide screen the exhibit is always as tall as the tallest. The CSS hides the inert ones. */}
        <div className={`demos-panel opposite ${css.exhibit}`}>
          {/* <TabsContent {...panel('video', 'rixl')}><VideoDemo active={mode === 'video'} /></TabsContent> */}
          <TabsContent {...panel('payout', 'remittance-ledger')}><PayoutDemo active={mode === 'payout'} /></TabsContent>
          <TabsContent {...panel('upload', 'rixl')}><UploadDemo active={mode === 'upload'} /></TabsContent>
        </div>
        <SignalLine phase={reduced ? 'inside' : phase} />
      </div>
    </Tabs>
  )
}
