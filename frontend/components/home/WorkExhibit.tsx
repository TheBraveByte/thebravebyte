'use client'
import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { PayoutDemo } from './PayoutDemo'
import { RUN, SignalLine, type Phase } from './SignalLine'
import { UploadDemo } from './UploadDemo'
import { VideoDemo } from './VideoDemo'
import css from './WorkExhibit.module.css'

const tabs = [['video', 'Video'], ['payout', 'Payout'], ['upload', 'Upload']] as const

// The opening plays once a visit. Coming back to the page finds it finished.
let played = false

export function WorkExhibit() {
  const reduced = useReducedMotion()
  const [seen] = useState(played)
  const [mode, setMode] = useState<string>('video')
  const [phase, setPhase] = useState<Phase>(seen ? 'inside' : 'waiting')

  // The headline's dot lands, a second one runs down to this card, and the Video demo starts when
  // it is on screen. Someone who scrolls first, or comes from another page, doesn't wait for it.
  useEffect(() => {
    if (seen) return
    let timer: ReturnType<typeof setTimeout> | undefined
    let gone = false
    const arrive = () => setPhase(now => now === 'inside' ? now : 'arrived')
    const landed = document.querySelector('h1 .dot')?.getAnimations()[0]?.finished ?? Promise.resolve()
    const run = () => {
      if (gone) return
      if (!matchMedia('(min-width: 1184px)').matches) return arrive()
      setPhase(now => now === 'waiting' ? 'running' : now)
      timer = setTimeout(arrive, RUN)
    }
    if (document.documentElement.classList.contains('is-nav')) timer = setTimeout(arrive)
    else landed.then(run, arrive)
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

  const panel = (value: string) => ({ value, keepMounted: true, hidden: false, className: css.panel })
  return (
    <Tabs value={mode} onValueChange={setMode} className="gap-4">
      <div className={css.bar}>
        <h2 id="work" className="section-title">Demos from my work</h2>
        <TabsList activateOnFocus scrollable={false} aria-label="Demos from my work" className={css.tabs}>
          {tabs.map(([value, label]) => <TabsTrigger key={value} value={value} className="min-h-11 px-4 text-[15px]">{label}</TabsTrigger>)}
        </TabsList>
      </div>
      <div className={css.frame}>
        {/* All three stay mounted, so the exhibit is always as tall as the tallest. The CSS hides the inert ones. */}
        <div className={css.exhibit}>
          <TabsContent {...panel('video')}><VideoDemo active={mode === 'video'} go={phase === 'arrived' || phase === 'inside'} seen={seen} onStart={start} /></TabsContent>
          <TabsContent {...panel('payout')}><PayoutDemo active={mode === 'payout'} /></TabsContent>
          <TabsContent {...panel('upload')}><UploadDemo active={mode === 'upload'} /></TabsContent>
        </div>
        <SignalLine phase={reduced ? 'inside' : phase} />
      </div>
    </Tabs>
  )
}
