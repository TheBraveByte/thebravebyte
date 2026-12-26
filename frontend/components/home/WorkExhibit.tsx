'use client'
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { Action, Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { PayoutDemo } from './PayoutDemo'
import { StreamCanvas, type Artwork } from './StreamCanvas'
import { UPLOAD_SIZE, UploadDemo } from './UploadDemo'
import { VideoDemo } from './VideoDemo'
import css from './WorkExhibit.module.css'

const tabs: { value: Artwork, label: string }[] = [
  { value: 'video', label: 'Video' },
  { value: 'payout', label: 'Payout' },
  { value: 'upload', label: 'Upload' },
]

export function WorkExhibit() {
  const reduced = useReducedMotion()
  const [mode, setMode] = useState<Artwork>('video')
  const [paused, setPaused] = useState(false)
  // Held here because the artwork draws it too.
  const [sent, setSent] = useState(300)

  // All three panels stay mounted in one grid cell, so the exhibit is always as tall as the
  // tallest and switching tabs never moves the page. The CSS hides the inert ones.
  const panel = (value: Artwork) => ({ value, keepMounted: true, hidden: false, className: css.panel })

  return (
    <Tabs value={mode} onValueChange={(value: Artwork) => setMode(value)} className="gap-4">
      <div className={css.bar}>
        <h2 id="work" className="section-title">Demos from my work</h2>
        <TabsList activateOnFocus scrollable={false} aria-label="Demos from my work" className={css.tabs}>
          {tabs.map(t => <TabsTrigger key={t.value} value={t.value} className="min-h-11 px-4 text-[15px]">{t.label}</TabsTrigger>)}
        </TabsList>
      </div>

      <div className={`dark ${css.exhibit}`} data-mode={mode}>
        <div className={css.art}>
          <StreamCanvas mode={mode} progress={sent / UPLOAD_SIZE} paused={paused} />
          {!reduced && (
            <Action variant="outline" className={css.freeze} aria-label={paused ? 'Play artwork' : 'Pause artwork'} onClick={() => setPaused(!paused)}>
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </Action>
          )}
        </div>
        <div className={css.legend}>
          <TabsContent {...panel('upload')}><UploadDemo active={mode === 'upload'} sent={sent} onSent={setSent} /></TabsContent>
          <TabsContent {...panel('video')}><VideoDemo active={mode === 'video'} /></TabsContent>
          <TabsContent {...panel('payout')}><PayoutDemo /></TabsContent>
        </div>
      </div>
    </Tabs>
  )
}
