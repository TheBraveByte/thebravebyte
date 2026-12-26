import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'
import css from './SignalStage.module.css'

// The drawing all three demos share: five rows, and dots that run along them leaving a trail.

// x is a share of the drawing's width, row counts from the top, and nudge moves the point sideways
// by that many dot widths, so a trail can stop short of its neighbour at any size.
export type Point = readonly [x: number, row: number, nudge?: number]
export type Tone = 'live' | 'done' | 'again' | 'lost'

export const clamp = (n: number) => Math.min(1, Math.max(0, n))
export const between = (a: Point, b: Point, p: number): Point => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, (a[2] ?? 0) + ((b[2] ?? 0) - (a[2] ?? 0)) * p]
const place = ([x, row, nudge = 0]: Point) => ({ '--x': x, '--row': row, '--nudge': nudge }) as CSSProperties

const never = () => () => {}

// True when a drawing should show how it ends: with less motion, and before the page's code runs.
export function useStill() {
  const loaded = useSyncExternalStore(never, () => true, () => false)
  return useReducedMotion() || !loaded
}

// Seconds since the last frame, only while `running`. A hidden tab gets no frames, and the cap keeps
// the first one back from jumping.
export function useFrames(running: boolean, onFrame: (seconds: number) => void) {
  const tick = useEffectEvent(onFrame)
  useEffect(() => {
    if (!running) return
    let last = performance.now()
    let frame = requestAnimationFrame(function loop(now) {
      tick(Math.min(Math.max(now - last, 0) / 1000, 0.1))
      last = now
      frame = requestAnimationFrame(loop)
    })
    return () => cancelAnimationFrame(frame)
  }, [running])
}

// A drawing starts once most of it can be seen, so nothing in it is missed, and then runs on for as long
// as part of it can.
export const watched = (seen: number, begun: boolean) => seen > (begun ? 0 : 1)

// How much of an element can be seen: 0 while it is under a quarter, then 1, and 2 from three quarters on.
export function useOnScreen() {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      const share = entries.at(-1)!.intersectionRatio
      setSeen(share >= 0.75 ? 2 : share >= 0.25 ? 1 : 0)
    }, { threshold: [0.25, 0.75] })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

const Mark = ({ at, ...props }: { at: Point } & ComponentProps<'span'> & { [data: `data-${string}`]: string | boolean | undefined }) => <span {...props} style={place(at)} />

export const Ball = ({ at, look }: { at: Point, look?: 'stopped' | 'held' | 'small' | 'quiet' }) => <Mark at={at} className={css.ball} data-look={look} />
export const Label = ({ at, side, tone, children }: { at: Point, side?: 'middle' | 'end', tone?: 'on', children: ReactNode }) => <Mark at={at} className={css.label} data-side={side} data-tone={tone}>{children}</Mark>
export const Lane = ({ row, name, off }: { row: number, name: ReactNode, off?: boolean }) => <Mark at={[0, row]} className={css.lane} data-off={off || undefined}><span>{name}</span></Mark>

// A trail from a to b, drawn up to p. One that lands drops into place as it appears. One that turns
// meets another at a corner.
export function Trail({ a, b, p = 1, tone, lands, turns }: { a: Point, b: Point, p?: number, tone: Tone, lands?: boolean, turns?: boolean }) {
  const size = { '--dx': b[0] - a[0], '--drow': b[1] - a[1], '--dnudge': (b[2] ?? 0) - (a[2] ?? 0), '--left': 1 - p } as CSSProperties
  return <span className={css.trail} data-tone={tone} data-lands={lands || undefined} data-turns={turns || undefined} data-down={a[1] !== b[1] || undefined} style={{ ...place(a), ...size }}><i /></span>
}
