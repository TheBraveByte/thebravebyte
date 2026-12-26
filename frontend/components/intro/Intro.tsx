'use client'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { usePathname } from 'next/navigation'
import { DEFAULT_DESIGN, designs, type Design } from '@/data/designs'
import { currentDesign, matchBrowserBars, remembered, root, warmFonts, wear } from '@/lib/design'
import { enterIntro, leaveIntro, onIntroAsked } from '@/lib/intro'
import { LogoMark } from '../LogoMark'
import { Miniature } from './Miniature'
import css from './Intro.module.css'

// The opening screen: the home page four times, once in each mode, and the choice of one. The screen
// itself wears the mode that is pointed at. Left alone, it opens the default when the line on that sheet
// is full. The line is the clock: CSS runs it, and pointing at a sheet empties it.
//
// The sheets are links to ?design=<id>, so they work before this code has arrived.
export function Intro() {
  const path = usePathname()
  // Written into the home page, which may open with it. Elsewhere it is made when somebody asks.
  const [ready, setReady] = useState(path === '/')
  const [on, setOn] = useState<Design>()
  const [mine, setMine] = useState<Design>()
  const list = useRef<HTMLUListElement>(null)
  const clock = useRef<HTMLElement>(null)
  const away = useRef(0)
  const opener = useRef<Element>(null)

  const sheet = (design: Design) => list.current?.querySelector<HTMLElement>(`[data-design='${design}'] > span:last-child`) ?? undefined

  // The design that is on when nothing is pointed at: the one the visitor came from, or the default.
  const rest = () => mine ?? DEFAULT_DESIGN

  const point = (design: Design | undefined) => {
    clearTimeout(away.current)
    // Once a sheet has been chosen, the pointer has no say.
    if (design === on || !root().dataset.intro || root().dataset.moving) return
    // On the way from one sheet to the next there is a gap to cross.
    if (!design) { away.current = window.setTimeout(() => { setOn(undefined); root().dataset.design = rest() }, 160); return }
    setOn(design)
    root().dataset.design = design
  }

  const choose = async (design: Design) => {
    clearTimeout(away.current)
    const byKeyboard = list.current?.contains(document.activeElement)
    await leaveIntro(design, sheet(design))
    setOn(undefined)
    setMine(undefined)
    const next = opener.current ?? (byKeyboard ? document.getElementById('main') : null)
    if (next instanceof HTMLElement) next.focus({ preventScroll: true })
    opener.current = null
  }

  useEffect(() => {
    window.__intro = true
    const { intro } = root().dataset
    // The clock may have run out before this code arrived. In a tab nobody has looked at yet, it starts again.
    if (intro === 'first' && !document.hidden && clock.current?.getAnimations()[0]?.playState === 'finished') choose(DEFAULT_DESIGN)
    // Opened from its own address, /?choose.
    if (intro === 'asked') setMine(remembered())
    if (intro) warmFonts()
    return onIntroAsked(async () => {
      opener.current = document.activeElement
      const now = currentDesign()
      flushSync(() => { setReady(true); setMine(now) })
      warmFonts()
      await enterIntro(() => sheet(now))
      matchBrowserBars()
      list.current?.querySelector<HTMLElement>(`[data-design='${now}']`)?.focus({ preventScroll: true, focusVisible: false } as FocusOptions)
    })
  }, [])

  const keys = useEffectEvent((e: KeyboardEvent) => { if (e.key === 'Escape' && root().dataset.intro) choose(rest()) })
  // Back and Forward lead to a page, so they show it.
  const travel = useEffectEvent(async () => {
    while (root().dataset.moving) await new Promise(requestAnimationFrame)
    if (!root().dataset.intro) return
    delete root().dataset.intro
    wear(rest())
    setOn(undefined)
    setMine(undefined)
  })
  // Listening once, for good: Back draws the next page before its own event is over, and a listener that
  // was replaced on the way would never hear it.
  useEffect(() => {
    const stop = new AbortController()
    const { signal } = stop
    // The clock starts again after a scroll or a touch, and in a tab that was opened in the background.
    const again = () => { if (root().dataset.intro === 'first' && !document.hidden) clock.current?.getAnimations().forEach(a => { a.currentTime = 0 }) }
    document.addEventListener('visibilitychange', again, { signal })
    addEventListener('scroll', again, { passive: true, signal })
    addEventListener('touchstart', again, { passive: true, signal })
    addEventListener('keydown', e => keys(e), { signal })
    addEventListener('popstate', () => travel(), { signal })
    return () => stop.abort()
  }, [])

  if (!ready) return null
  return (
    <section role="main" className={css.intro} aria-labelledby="intro" data-held={on && ''}>
      <div className={css.head}>
        <p className={css.who}><LogoMark /><span><b>Yusuf Akinleye</b> Backend engineer</span></p>
        <p id="intro" role="heading" aria-level={1} className={css.title}>How would you like to experience my work?</p>
        <p className={css.note}>Four presentations of the same engineering work. You can switch at any time.</p>
      </div>
      <ul ref={list} className={css.sheets} onPointerLeave={() => point(undefined)}>
        {designs.map((d, i) => (
          <li key={d.id} style={{ '--i': i } as object}>
            <a
              href={`?design=${d.id}`}
              rel="nofollow"
              className={css.choice}
              data-design={d.id}
              data-on={on === d.id ? '' : undefined}
              aria-current={mine === d.id ? 'true' : undefined}
              onPointerMove={e => { if (e.pointerType === 'mouse') point(d.id) }}
              onFocus={e => { if (e.currentTarget.matches(':focus-visible')) point(d.id) }}
              onBlur={() => point(undefined)}
              onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); choose(d.id) }}
            >
              <span className={css.name}>{d.label}{d.id === DEFAULT_DESIGN && <small className={css.soon}>opens by itself</small>}{mine === d.id && <small className={css.now}>you are here</small>}</span>
              <span className={css.about}>{d.about}</span>
              <span className={css.sheet}>
                {d.id === DEFAULT_DESIGN && <i ref={clock} className={css.clock} onAnimationEnd={() => choose(DEFAULT_DESIGN)} />}
                <Miniature design={d.id} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}