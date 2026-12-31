'use client'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { Action } from '@/components/ui'
import { onDesignChange } from '@/lib/design'
import type { Film as Playing } from './engine'

export interface Chapter { name: string, body: ReactNode }

/** The first part of the home page in Editorial: one picture that turns into a scene for each project, and then into
 *  the years. The words are ordinary sections, so they are there without the picture, without JavaScript and on paper. */
export function Film({ chapters, photo }: { chapters: Chapter[], photo: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const playing = useRef<Playing>(null)
  const [scene, setScene] = useState(0)
  const [words, setWords] = useState('')
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const last = chapters.length - 1
  const crashes = scene === 1 // Rixl. Its work is what the workers do, so only there one can be crashed.

  useEffect(() => {
    let gone = false
    const film = root.current!
    // Another mode doesn't show the film, and a window without room for it has only its words. Then nothing is fetched
    // until the film is there to be seen.
    let begun = false
    const begin = () => {
      if (begun || !film.offsetHeight || getComputedStyle(film.querySelector('canvas')!).display === 'none') return
      begun = true
      void import('./engine').then(({ playFilm }) => {
        if (gone) return
        playing.current = playFilm({
          film, stage: film.querySelector('.film-stage')!, canvas: film.querySelector('canvas')!,
          photo: matchMedia('(min-width: 50.0625em)').matches ? '/img/work/yusuf-blocks-head-1900.webp' : '/img/work/yusuf-blocks-head-1200.webp',
          onScene: setScene, onSay: setWords, onReady: () => setReady(true),
        })
      })
    }
    begin()
    const off = onDesignChange(begin)
    return () => {
      gone = true
      off()
      playing.current?.stop()
      playing.current = null
    }
  }, [])

  return (
    <div ref={root} className="film" data-over="" data-ready={ready || undefined} data-scene={scene}>
      <div className="film-stage">
        <div className="film-photo" aria-hidden="true">{photo}</div>
        <canvas className="film-picture" role="img" aria-label="A picture cut into strips. Workers draw it strip by strip. When one crashes, another does its strip again." />
        <div className="film-shade" />
        {chapters.map(({ name, body }, i) => (
          // A keyboard that reaches a chapter further on brings its scene with it.
          <section key={name} className="chapter" data-on={i === scene || undefined} aria-label={name} onFocus={() => { if (i !== scene) playing.current?.go(i) }}>{body}</section>
        ))}
        <div className="film-foot">
          <div className="film-live" data-off={scene === last || undefined}>
            <p role="status">{crashes && words}</p>
            <Action variant="ghost" className="film-pause" aria-label={paused ? 'Play the film' : 'Pause the film'} onClick={() => { playing.current?.pause(!paused); setPaused(!paused) }}>
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </Action>
            {crashes && <Action variant="outline" onClick={() => playing.current?.crash()}>Crash a worker</Action>}
          </div>
          <ol className="film-reel">
            {chapters.map(({ name }, i) => (
              <li key={name} style={{ '--i': i } as CSSProperties}><button type="button" aria-current={i === scene || undefined} onClick={() => playing.current?.go(i)}><span>{name}</span></button></li>
            ))}
          </ol>
        </div>
      </div>
      {/* Links to the roles stop where their scene is. */}
      <div id="roles" className="film-mark" />
    </div>
  )
}
