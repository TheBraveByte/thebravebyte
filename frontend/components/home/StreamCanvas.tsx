import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

// The exhibit artwork: a stream (upload), a run of frames (video) and three receipts (payout).
// Draws only while on screen, in a visible tab and not paused.
export type Artwork = 'upload' | 'video' | 'payout'

const W = 850
const H = 420
const TAU = Math.PI * 2

function stream(c: CanvasRenderingContext2D, t: number, sent: number) {
  const at = (u: number, v: number): [number, number] => {
    const a = u * 6.3 + t * 0.52
    const r = 65 + 36 * Math.sin(a * 1.65 - 0.6) + 14 * Math.sin(3 * v + a * 2)
    const b = v + u * 4
    return [u * 930 - 40 + Math.sin(b) * r * 0.58, 205 + 77 * Math.sin(a + 0.5) + r * Math.cos(b)]
  }
  for (let i = 0; i < 100; i++) {
    const u = i / 99
    const waiting = u > sent
    const glow = 0.35 + 0.65 * Math.pow(Math.cos(9 * u - t), 6)
    c.strokeStyle = waiting ? 'rgba(114,151,227,.17)' : `rgba(${35 + Math.round(50 * glow)},${92 + Math.round(95 * glow)},255,${0.24 + 0.35 * glow})`
    c.lineWidth = waiting ? 0.65 : 1.1
    c.beginPath()
    for (let j = 0; j <= 52; j++) c.lineTo(...at(u, (j * TAU) / 52))
    c.stroke()
  }
  c.strokeStyle = 'rgba(55,110,255,.21)'
  for (let i = 0; i < 25; i++) {
    c.beginPath()
    for (let j = 0; j <= 100; j++) c.lineTo(...at((j / 100) * sent, (i * TAU) / 25))
    c.stroke()
  }
  // The server-confirmed offset.
  const x = 930 * sent - 40
  c.fillStyle = 'rgba(183,229,255,.7)'
  c.fillRect(x, 24, 1, 372)
  for (const y of [24, 396]) {
    c.beginPath()
    c.arc(x, y, 3, 0, TAU)
    c.fill()
  }
}

function frames(c: CanvasRenderingContext2D, t: number) {
  for (let i = 0; i < 13; i++) {
    c.save()
    c.translate(70 + i * 47, 94 + Math.cos(i * 0.45 + t) * 45)
    c.transform(1, -0.32, 0, 1, 0, 0)
    c.strokeStyle = `rgba(187,143,255,${0.25 + i * 0.045})`
    c.lineWidth = 2
    c.beginPath()
    c.roundRect(0, 0, 165, 238, 12)
    c.stroke()
    c.fillStyle = 'rgba(140,65,255,.3)'
    for (let j = 0; j < 20; j++) {
      c.fillRect(9, 10 + j * 11, 5, 6)
      c.fillRect(151, 10 + j * 11, 5, 6)
    }
    c.fillStyle = 'rgba(115,54,248,.08)'
    c.fillRect(20, 15, 125, 208)
    c.restore()
  }
}

function receipts(c: CanvasRenderingContext2D, t: number) {
  for (let i = 0; i < 3; i++) {
    c.save()
    c.translate(210 + i * 202, 111 + Math.sin(t + i) * 22)
    c.rotate((i - 1) * 0.14)
    c.strokeStyle = 'rgba(255,160,79,.85)'
    c.lineWidth = 2
    c.strokeRect(-90, -20, 180, 270)
    for (let j = 0; j < 46; j++) {
      c.fillStyle = `rgba(251,${100 + j * 2},39,.8)`
      c.fillRect(-75 + j * 3.3, 143, 1 + Number(j % 4 === 0), 59)
    }
    c.fillStyle = 'rgba(255,152,88,.75)'
    for (let j = 0; j < 7; j++) {
      c.fillRect(-75, j * 17, 65 + Math.cos(j * 14) * 25, 3)
      c.fillRect(42, j * 17, 32, 3)
    }
    c.restore()
  }
}

const artworks = { upload: stream, video: frames, payout: receipts }

export function StreamCanvas({ mode, progress, paused }: { mode: Artwork, progress: number, paused: boolean }) {
  const reduced = useReducedMotion()
  const still = paused || reduced
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef({ mode, progress, still })
  const redraw = useRef<() => void>(undefined)

  // The loop reads the latest props from a ref, so a change never rebuilds the observers.
  useEffect(() => {
    scene.current = { mode, progress, still }
    redraw.current?.()
  }, [mode, progress, still])

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    let frame = 0
    let clock = 0
    let onScreen = false

    function paint(el: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
      const { mode, progress, still } = scene.current
      const box = el.getBoundingClientRect()
      if (!box.width || !box.height) return
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const w = Math.round(box.width * dpr)
      const h = Math.round(box.height * dpr)
      if (el.width !== w || el.height !== h) {
        el.width = w
        el.height = h
      }
      if (!still) clock = performance.now() * 48e-5
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.setTransform(w / W, 0, 0, h / H, 0, 0)
      ctx.globalCompositeOperation = 'lighter'
      artworks[mode](ctx, clock, progress)
    }
    function loop() {
      frame = 0
      if (!el || !ctx) return
      paint(el, ctx)
      if (onScreen && !scene.current.still && !document.hidden) frame = requestAnimationFrame(loop)
    }
    function restart() {
      cancelAnimationFrame(frame)
      frame = 0
      if (onScreen) loop()
    }
    const idleRestart = () => { if (!frame) restart() }

    redraw.current = idleRestart
    const io = new IntersectionObserver((entries) => {
      onScreen = !!entries.at(-1)?.isIntersecting
      restart()
    })
    const ro = new ResizeObserver(idleRestart)
    io.observe(el)
    ro.observe(el)
    document.addEventListener('visibilitychange', restart)
    return () => {
      cancelAnimationFrame(frame)
      redraw.current = undefined
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', restart)
    }
  }, [])

  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
