import { useEffect, useRef, useState } from 'react'
import { onDesignChange } from '@/lib/design'
import css from './SignalLine.module.css'

export type Phase = 'waiting' | 'running' | 'arrived' | 'inside'

// Where an element sits once its entrance is over.
function settled(el: Element, mover: Element | null = el) {
  const { left, top, width, height } = el.getBoundingClientRect()
  const { m41, m42 } = new DOMMatrix(mover ? getComputedStyle(mover).transform : undefined)
  return { x: left - m41 + width / 2, left: left - m41, top: top - m42, width, bottom: top - m42 + height }
}

// The headline's full stop, handed to the demo: a line from the dot to the top edge of the card
// this sits in. Drawn once both have been measured, and only where the headline leaves room for it.
export function SignalLine({ phase }: { phase: Phase }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [line, setLine] = useState<{ x: number, from: number, dot: number }>()

  useEffect(() => {
    const card = ref.current?.parentElement
    const dot = document.querySelector('h1 .dot')
    const hero = dot?.closest('section')
    if (!card || !dot || !hero) return
    const measure = () => {
      // While the opening screen gives way, the page is drawn smaller than it is.
      if (document.documentElement.dataset.moving) { requestAnimationFrame(measure); return }
      const a = settled(dot)
      const b = settled(card, card.closest('.enter'))
      setLine({ x: a.x - b.left, from: b.top - a.bottom, dot: a.width })
    }
    const watch = new ResizeObserver(measure)
    watch.observe(hero)
    watch.observe(card)
    document.fonts.ready.then(measure)
    const forget = onDesignChange(() => requestAnimationFrame(measure))
    return () => { watch.disconnect(); forget() }
  }, [])

  return (
    <span ref={ref} className={css.signal} data-phase={phase} aria-hidden="true" hidden={!line} style={line && { '--x': `${line.x}px`, '--from': `${line.from}px`, '--dot': `${line.dot}px` } as object}>
      <i className={css.line} /><i className={css.ring} /><i className={css.dot} />
    </span>
  )
}
