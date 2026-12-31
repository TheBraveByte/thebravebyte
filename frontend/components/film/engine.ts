import { clamp, ease, moves, scenes, sheetOf, type Frame, type Look } from './scenes'

// The film is one picture cut into strips. 4 workers draw it, strip by strip. When one crashes its strip is lost,
// another does that strip again, and the picture is whole. Scrolling turns the strips over, one after another, to the
// next scene. It never holds the scroll: the page moves as far as the visitor moves it.

interface Strip { i: number, y: number, state: 'wait' | 'busy' | 'dead' | 'done', by: number, again: boolean, wait: number, glow: number }
interface Worker { n: number, on: Strip | null, down: number }
interface Scene { paint: (typeof scenes)[number], look: Look, big: HTMLCanvasElement | null, small: HTMLCanvasElement | null, since: number, seen: boolean, fresh: boolean }

export interface Film { crash(): void, go(scene: number): void, pause(paused: boolean): void, stop(): void }
interface Parts { film: HTMLElement, stage: HTMLElement, canvas: HTMLCanvasElement, photo: string, onScene(i: number): void, onSay(words: string): void, onReady(): void }

const LAST = scenes.length - 1
const RIXL = 1 // the scene where a visitor can crash a worker

export function playFilm({ film, stage, canvas, photo, onScene, onSay, onReady }: Parts): Film {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const x = canvas.getContext('2d', { alpha: false })!
  const img = new Image()
  const over = new AbortController()
  let g: Frame = { w: 0, h: 0, phone: false, cx: 0, cy: 0, r: 0, ps: 0, px: 0, py: 0 }
  let looks: Look[] = [], gold = '', fail = ''
  let D = 1, N = 16, W = 1
  let strips: Strip[] = [], queue: number[] = [], reel: Scene[] = []
  let first = !still, opening = !still, paused = false, dirty = true, key = ''
  let raf = 0, last = 0, clock = 0, at = -1, crashAt = 0
  const crashed = new Set<number>()
  const workers: Worker[] = [1, 2, 3, 4].map(n => ({ n, on: null, down: 0 }))

  function dress() {
    const css = getComputedStyle(film), v = (name: string) => css.getPropertyValue(name).trim()
    const dark = document.documentElement.classList.contains('dark')
    // Each scene has its own ground and its own ink (app/designs/editorial.css).
    looks = ['me', 'rixl', 'eazyfit', 'paymax', 'busha', ''].map(own => ({
      dark, bg: v(own ? `--${own}-tint` : '--p-bg'), ink: v('--p-ink'), own: v(own ? `--${own}-ink` : '--p-ink'),
      head: css.getPropertyValue('--font-newsreader') || 'serif', ui: css.getPropertyValue('--font-franklin') || 'sans-serif',
    }))
    gold = v('--gold')
    fail = v('--p-fail')
    reel.forEach((s, i) => { s.look = looks[i]!; s.fresh = true })
    dirty = true
  }

  function size() {
    const w = stage.clientWidth, h = stage.clientHeight, phone = !matchMedia('(min-width: 50.0625em)').matches
    D = Math.min(devicePixelRatio || 1, 1.6)
    canvas.width = Math.round(w * D)
    canvas.height = Math.round(h * D)
    N = phone ? 8 : 16
    W = w / N
    const s = phone ? Math.min(w * 1.28, h * 0.68) : Math.min(h * 1.3, w * (w / h < 1.5 ? 0.76 : 0.815))
    g = phone
      ? { w, h, phone, cx: w / 2, cy: h * 0.31, r: Math.min(w * 0.42, h * 0.24), ps: s, px: (w - s) / 2, py: Math.min(88, h * 0.105) }
      : { w, h, phone, cx: w * 0.685, cy: h * 0.48, r: Math.min(h * 0.36, w * 0.25), ps: s, px: w * (w < 1000 ? 0.76 : w / h < 1.5 ? 0.74 : 0.685) - s / 2, py: Math.max(h - s * 0.83, 64) }
    if (strips.length !== N) {
      strips = Array.from({ length: N }, (_, i) => ({ i, y: first ? 0 : 1, state: first ? 'wait' : 'done', by: 0, again: false, wait: 0, glow: 0 }))
      workers.forEach(v => { v.on = null })
      const mid = g.cx / W - 0.6
      queue = first ? [...strips.keys()].sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid)) : []
    }
    reel = scenes.map((paint, i) => ({ paint, look: looks[i]!, big: null, small: null, since: 0, seen: false, fresh: true }))
    dirty = true
  }

  function render(s: Scene) {
    s.big ??= sheetOf(canvas.width, canvas.height)
    s.small ??= sheetOf(N * 2, Math.max(2, g.h / (W / 2)))
    if (!s.fresh && (!moves.has(s.paint) || still)) return
    const c = s.big.getContext('2d', { alpha: false })!
    c.setTransform(D, 0, 0, D, 0, 0)
    s.paint({ c, g, look: s.look, img, still, t: still ? 6000 : clock, since: still ? 10_000 : clock - s.since })
    s.fresh = false
    const q = s.small.getContext('2d')!
    q.imageSmoothingQuality = 'high'
    q.drawImage(s.big, 0, 0, s.small.width, s.small.height)
  }

  const face = () => Math.floor((g.cx + W * 0.55) / W)

  function lose(s: Strip) {
    let v = workers.find(v => v.on === s)
    if (v) v.on = null
    else v = workers.find(v => !v.on && v.down <= 0) ?? workers[s.i % 4]!
    if (!v.on) v.down = 2400
    if (s.state === 'done') s.y = 0.58
    s.state = 'dead'
    s.wait = 850
    onSay(`Worker ${v.n} crashed. Its strip is lost.`)
  }
  function hit(i: number) {
    const s = strips[clamp(i, 0, N - 1)]
    if (at < LAST && s && (s.state === 'done' || s.state === 'busy')) lose(s)
  }

  function work(dt: number) {
    for (const v of workers) {
      if (v.down > 0) { v.down -= dt; continue }
      if (!v.on && queue.length) {
        const s = strips[queue.shift()!]!
        v.on = s
        s.state = 'busy'
        s.y = 0
        s.by = v.n
        if (s.again) onSay(`Worker ${v.n} does that strip again. The rest is kept.`)
      }
      const s = v.on
      if (!s) continue
      s.y += dt / (s.again ? 1250 : 1000)
      if (opening && s.i === face() && s.y > 0.44) { opening = false; lose(s); continue }
      if (s.y < 1) continue
      s.y = 1
      s.state = 'done'
      v.on = null
      if (!s.again) continue
      s.again = false
      s.glow = 1
      onSay('Done. Only that strip was drawn again.')
    }
    for (const s of strips) {
      if (s.state === 'dead' && (s.wait -= dt) <= 0) { s.state = 'wait'; s.y = 0; s.again = true; queue.unshift(s.i) }
      if (s.glow > 0) s.glow -= dt / 1800
    }
    if (first && !queue.length && strips.every(s => s.state === 'done')) first = false
  }

  // One strip of one scene, as wide as its turn leaves it.
  function drawStrip(scene: Scene, s: Strip, left: number, wide: number, shade: number) {
    const { look } = scene
    if (wide < 0.6 || !scene.big || !scene.small) return
    const H = canvas.height, sx = s.i * W * D, sw = W * D, X = left * D, Q = wide * D + 0.8, y = Math.round(s.y * H)
    if (s.state !== 'done') {
      x.imageSmoothingEnabled = false
      x.drawImage(scene.small, s.i * 2, 0, 2, scene.small.height, X, 0, Q, H)
      x.imageSmoothingEnabled = true
    }
    if (y > 0 && s.state !== 'wait') x.drawImage(scene.big, sx, 0, sw, y, X, 0, Q, y)
    if (s.state === 'dead') {
      for (let j = 0; j < 8; j++) {
        const Y = (j * 197 + Math.floor(s.wait / 60) * 61) % H
        x.drawImage(scene.big, clamp(sx + ((j * 53) % 50 - 25) * D, 0, canvas.width - sw), Y, sw, 22 * D, X, Y, Q, 22 * D)
      }
      x.globalAlpha = 0.42
      x.fillStyle = fail
      x.fillRect(X, 0, Q, H)
      x.globalAlpha = 1
      x.fillRect(X, y - 2 * D, Q, 4 * D)
    }
    if (s.state === 'busy') {
      const l = 110 * D, tone = s.again ? gold : look.ink, b = x.createLinearGradient(0, y - l, 0, y)
      b.addColorStop(0, `${tone}00`)
      b.addColorStop(1, `${tone}${s.again ? 'a0' : '30'}`)
      x.fillStyle = b
      x.fillRect(X, y - l, Q, l)
      x.fillStyle = tone
      x.fillRect(X, y - 1.5 * D, Q, 3 * D)
      if (wide > 50) {
        // On a chip of the page, because it stands on any picture.
        const Y = Math.min(y + 6 * D, H - 26 * D)
        x.fillStyle = look.bg
        x.fillRect(X, Y, Math.min(Q, 66 * D), 21 * D)
        x.fillStyle = look.ink
        x.font = `500 ${13 * D}px ${look.ui}`
        x.fillText(`worker ${s.by}`, X + 6 * D, Y + 15 * D)
      }
    }
    if (s.glow > 0) {
      x.globalAlpha = 0.34 * s.glow
      x.fillStyle = gold
      x.fillRect(X, 0, Q, H)
      x.globalAlpha = 1
    }
    if (s.state !== 'done') { x.fillStyle = `${look.ink}20`; x.fillRect(X, 0, D, H) }
    if (shade > 0) { x.fillStyle = `rgba(12,10,8,${shade})`; x.fillRect(X, 0, Q, H) }
  }

  const reach = () => (film.offsetHeight - stage.clientHeight) / LAST

  function frame(now: number) {
    raf = requestAnimationFrame(frame)
    if (!film.offsetHeight) return // another mode is on
    const dt = Math.min(50, now - last || 16)
    last = now
    if (!paused) clock += dt
    const u = clamp(-film.getBoundingClientRect().top / reach(), 0, LAST)
    const k = Math.min(LAST - 1, Math.floor(u))
    let p = clamp((u - k - 0.4) / 0.5)
    if (still) p = p < 0.5 ? 0 : 1
    film.style.setProperty('--at', u.toFixed(3))
    film.toggleAttribute('data-over', film.getBoundingClientRect().bottom > 180) // the header gets its ground before the row at the foot reaches it
    const on = p < 0.5 ? k : k + 1
    if (on !== at) {
      at = on
      onScene(on)
      crashAt = on === 1 || on === 2 ? clock + 1500 : 0
      if (on === RIXL) onSay('4 workers drew this picture. Crash one.')
    }
    // Once in each of these 2 scenes, a worker crashes without being asked, each time on another strip.
    if (crashAt && clock > crashAt && !still && !paused) {
      crashAt = 0
      if (!crashed.has(on) && p === 0) { crashed.add(on); hit(face() + (on === 1 ? (g.phone ? 1 : 2) : g.phone ? -1 : -2)) }
    }
    if (!paused || strips.some(s => s.state !== 'done')) work(still ? dt * 6 : dt)

    const a = reel[k]!, b = reel[k + 1]!
    const busy = strips.some(s => s.state !== 'done' || s.glow > 0)
    const moving = !still && !paused && ((p < 1 && moves.has(a.paint)) || (p > 0 && moves.has(b.paint)))
    const next = `${k} ${p.toFixed(4)}`
    if (next === key && !busy && !dirty && !moving) return
    key = next
    dirty = busy
    for (const [s, use] of [[a, p < 1], [b, p > 0]] as const) {
      if (!use) { s.seen = false; continue }
      if (!s.seen) { s.seen = true; s.since = clock; s.fresh = true }
      render(s)
    }
    x.setTransform(1, 0, 0, 1, 0, 0)
    for (const s of strips) {
      const q = ease(clamp(p * 1.7 - (s.i / N) * 0.7)), turn = (q * Math.PI) / 2
      const c = Math.cos(turn), z = Math.sin(turn), r = c / (c + z), X = s.i * W, dark = a.look.dark, dim = dark ? 0.46 : 0.3
      if (q < 1) drawStrip(a, s, X, W * r, z * dim)
      if (q > 0) drawStrip(b, s, X + W * r, W * (1 - r), c * dim)
      if (q > 0 && q < 1) {
        x.fillStyle = dark ? 'rgba(244,241,234,.28)' : 'rgba(26,24,21,.3)'
        x.fillRect((X + W * r) * D - D / 2, 0, D, canvas.height)
        x.fillStyle = dark ? '#000' : 'rgba(26,24,21,.55)'
        x.fillRect(X * D - D / 2, 0, D, canvas.height)
      }
    }
  }

  function begin() {
    if (over.signal.aborted) return
    const { signal } = over
    dress()
    size()
    // A new height alone is a phone hiding its address bar.
    let width = stage.clientWidth
    addEventListener('resize', () => {
      if (!film.offsetHeight || (stage.clientWidth === width && g.phone && stage.clientHeight === g.h)) return
      width = stage.clientWidth
      size()
    }, { signal })
    const themes = new MutationObserver(() => {
      if (!film.offsetHeight) return
      dress()
      if (stage.clientWidth !== g.w || stage.clientHeight !== g.h) size() // the window changed while another mode was on
    })
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-design'] })
    const near = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      film.toggleAttribute('data-over', e!.isIntersecting)
      if (e!.isIntersecting) raf = requestAnimationFrame(frame)
    })
    near.observe(film)
    signal.addEventListener('abort', () => { themes.disconnect(); near.disconnect(); cancelAnimationFrame(raf) })
    canvas.addEventListener('click', e => { if (at === RIXL) hit(Math.floor(e.offsetX / W)) }, { signal })
    onReady()
  }

  img.src = photo
  img.decode().then(() => {
    const css = getComputedStyle(film), head = css.getPropertyValue('--font-newsreader'), ui = css.getPropertyValue('--font-franklin')
    return Promise.all([`400 20px ${head}`, `italic 400 20px ${head}`, `500 15px ${ui}`].map(f => document.fonts.load(f))).catch(() => [])
  }).then(begin, () => {})

  return {
    crash() {
      const mid = face(), ready = [0, -1, 1, -2, 2].map(d => strips[mid + d]).filter(s => s?.state === 'done' || s?.state === 'busy') as Strip[]
      const s = ready[Math.floor(Math.random() * Math.min(3, ready.length))]
      if (s) hit(s.i)
    },
    go(scene) {
      scrollTo({ top: film.getBoundingClientRect().top + scrollY + scene * reach(), behavior: still ? 'instant' : 'smooth' })
    },
    pause(value) { paused = value; dirty = true },
    stop() { over.abort() },
  }
}
