'use client'
import { useState } from 'react'
import { Choice } from '@/components/home/DemoParts'
import { Steady } from './Steady'
import s from './BentoMerge.module.css'

const views = [{ id: 'before', label: 'Before' }, { id: 'after', label: 'After' }] as const
const says = {
  before: 'Two services to deploy, and 3 more systems to keep running: Kafka, OPA and Elasticsearch.',
  after: 'One application to deploy. Delivery is a module like the others, with its boundary in the code.',
}
// The application's main parts when delivery moved in, February 2025: accounts in its core, and 5 modules.
const rooms = ['accounts', 'wallet', 'bills', 'event tickets', 'groups', 'voting']

// Drawn as a floor plan: a service is a building and a module is a room. Delivery is the same block in
// both views, so what moves in the drawing is what moved in the code. It comes to stand beside the
// application's name, inside the outer walls, and keeps only a thin wall of its own.
export function BentoMerge() {
  const [view, setView] = useState<keyof typeof says>('before')
  return (
    <div className={s.merge}>
      <div className={s.plan} data-view={view} aria-hidden="true">
        <div className={s.main}><b>Main application</b>{rooms.map(r => <span key={r}>{r}</span>)}</div>
        <div className={s.delivery}><b>Delivery</b></div>
        <div className={s.systems}><span>Kafka</span><span>OPA</span><span>Elasticsearch</span></div>
      </div>
      <div className={s.words}>
        <div><Choice label="Delivery, before and after the move" options={views} value={view} onChange={setView} /></div>
        <p aria-live="polite"><Steady options={Object.values(says)} value={says[view]} /></p>
      </div>
    </div>
  )
}
