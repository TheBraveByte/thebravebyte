'use client'
import { useState, type MouseEvent } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui'
import { Steady } from './Steady'
import s from './BentoMerge.module.css'

const says = {
  before: 'Two services, and three more systems to keep running.',
  after: 'One process to deploy. Delivery keeps its boundary in the code.',
}

// Rixl scrolls a pressed tab into view, which would move the page under the pointer.
const stay = (e: MouseEvent) => e.preventDefault()

const before = (
  <div className={s.map}>
    <div className={s.app}><b>Main application</b><span>other domains</span></div>
    <div className={s.side}><b>Delivery service</b><span>Kafka</span><span>OPA</span><span>Elasticsearch</span></div>
  </div>
)

export function BentoMerge() {
  const [view, setView] = useState<keyof typeof says>('before')
  return (
    <Tabs value={view} onValueChange={setView} className={s.merge}>
      <TabsList activateOnFocus scrollable={false} aria-label="Paymax delivery service, before and after">
        <TabsTrigger value="before" className={s.tab} onClick={stay}>Before</TabsTrigger>
        <TabsTrigger value="after" className={s.tab} onClick={stay}>After</TabsTrigger>
      </TabsList>
      <div className={s.stage}>
        {/* Before is the taller view. An unseen copy holds its height for both. */}
        <div className={s.hold} aria-hidden="true">{before}</div>
        <TabsContent value="before">{before}</TabsContent>
        <TabsContent value="after">
          <div className={s.map} data-after="">
            <div className={s.app}><b>Main application</b><span>other domains</span><span className={s.in}>delivery</span></div>
          </div>
        </TabsContent>
      </div>
      <p className={s.says} aria-live="polite"><Steady options={Object.values(says)} value={says[view]} /></p>
    </Tabs>
  )
}
