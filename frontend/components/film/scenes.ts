// The pictures of the film. Each one is painted whole, and the engine cuts it into strips. The colours come from the
// page's own tokens, so a scene has a light and a dark version and not an inverted one. Nothing here is gold: gold
// is a strip that broke and was done again, and only the engine paints that.

export interface Look { dark: boolean, bg: string, ink: string, head: string, ui: string }
export interface Frame { w: number, h: number, phone: boolean, cx: number, cy: number, r: number, ps: number, px: number, py: number }
export interface Props { c: CanvasRenderingContext2D, g: Frame, look: Look, img: HTMLImageElement, lines: HTMLCanvasElement, t: number, since: number, still: boolean }

export const sheetOf = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) })
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const ease = (t: number) => t * t * (3 - 2 * t)
const TAU = Math.PI * 2
// The same scatter every time, without a seed to keep.
const spread = (i: number, a: number, n: number) => ((i * a) % n) / n

function ground({ c, g, look }: Props, glow = 0) {
  c.fillStyle = look.bg
  c.fillRect(0, 0, g.w, g.h)
  if (!glow) return
  const a = c.createRadialGradient(g.cx, g.cy, 0, g.cx, g.cy, g.r * 2.3)
  a.addColorStop(0, look.dark ? '#36332d' : '#fffdf8')
  a.addColorStop(1, look.dark ? '#36332d00' : '#fffdf800')
  c.globalAlpha = glow
  c.fillStyle = a
  c.fillRect(0, 0, g.w, g.h)
  c.globalAlpha = 1
}

export function portrait(p: Props) {
  ground(p, 0.9)
  p.c.drawImage(p.img, p.g.px, p.g.py, p.g.ps, p.g.ps)
}

/** The photograph as a line drawing: its edges, and lighter on the eyes and mouth, where lines get heavy. */
export function outline(img: HTMLImageElement, ink: string, dark: boolean) {
  const n = 800
  const sheet = sheetOf(n, n)
  const q = sheet.getContext('2d', { willReadFrequently: true })!
  q.fillStyle = '#2a2a2a'
  q.fillRect(0, 0, n, n)
  q.filter = 'blur(1.1px)'
  q.drawImage(img, 0, 0, n, n)
  const d = q.getImageData(0, 0, n, n).data
  const out = new ImageData(n, n)
  const [r, g, b] = [1, 3, 5].map(i => parseInt(ink.slice(i, i + 2), 16)) as [number, number, number]
  const v = (x: number, y: number) => d[(y * n + x) * 4]!
  for (let y = 1; y < n - 1; y++) {
    for (let x = 1; x < n - 1; x++) {
      const gx = v(x + 1, y - 1) + 2 * v(x + 1, y) + v(x + 1, y + 1) - v(x - 1, y - 1) - 2 * v(x - 1, y) - v(x - 1, y + 1)
      const gy = v(x - 1, y + 1) + 2 * v(x, y + 1) + v(x + 1, y + 1) - v(x - 1, y - 1) - 2 * v(x, y - 1) - v(x + 1, y - 1)
      out.data.set([r, g, b, clamp((Math.hypot(gx, gy) - 26) * (dark ? 2.1 : 2.6), 0, 235)], (y * n + x) * 4)
    }
  }
  q.filter = 'none'
  q.clearRect(0, 0, n, n)
  q.putImageData(out, 0, 0)
  q.globalCompositeOperation = 'destination-out'
  for (const [x, y] of [[0.391, 0.272], [0.548, 0.272], [0.44, 0.452], [0.5, 0.452]] as const) {
    const a = q.createRadialGradient(x * n, y * n, 0, x * n, y * n, n * 0.07)
    a.addColorStop(0, 'rgba(0,0,0,.72)')
    a.addColorStop(0.6, 'rgba(0,0,0,.6)')
    a.addColorStop(1, 'rgba(0,0,0,0)')
    q.fillStyle = a
    q.fillRect(0, 0, n, n)
  }
  return sheet
}

// ── Rixl: a film of a sailing boat, at night on a dark page and in the morning on a light one ──
const stars = Array.from({ length: 90 }, (_, i) => [spread(i, 7919, 997), spread(i, 6131, 991) * 0.6, (i % 5) / 5] as const)
const glints = Array.from({ length: 420 }, (_, i) => [spread(i, 4337, 983), spread(i, 2711, 977), spread(i, 1543, 971)] as const)
const skies = new Map<boolean, { disc: HTMLCanvasElement, clouds: HTMLCanvasElement[] }>()

function sky(dark: boolean) {
  const known = skies.get(dark)
  if (known) return known
  const R = 300
  const disc = sheetOf(R * 2, R * 2)
  const q = disc.getContext('2d')!
  q.beginPath()
  q.arc(R, R, R - 1, 0, TAU)
  q.clip()
  const a = q.createRadialGradient(R * 0.72, R * 0.66, R * 0.1, R, R, R * 1.05)
  a.addColorStop(0, dark ? '#fbf8f0' : '#fffefb')
  a.addColorStop(0.6, dark ? '#e9e5da' : '#fdfaf3')
  a.addColorStop(1, dark ? '#a9a69d' : '#efe8d9')
  q.fillStyle = a
  q.fillRect(0, 0, R * 2, R * 2)
  if (dark) {
    q.filter = 'blur(13px)'
    for (let i = 0; i < 34; i++) {
      const A = i * 2.39996, d = Math.sqrt((i + 0.5) / 34) * R * 0.86, z = R * (0.05 + 0.13 * spread(i, 37, 11))
      q.fillStyle = `rgba(92,90,84,${0.1 + 0.17 * spread(i, 53, 7)})`
      q.beginPath()
      q.ellipse(R + Math.cos(A) * d * 0.9 - R * 0.08, R + Math.sin(A) * d * 0.8 - R * 0.1, z * 1.25, z, A, 0, TAU)
      q.fill()
    }
    q.filter = 'blur(2px)'
    for (let i = 0; i < 46; i++) {
      const A = i * 1.713, d = Math.sqrt((i + 0.5) / 46) * R * 0.93, z = R * (0.009 + 0.022 * spread(i, 29, 13))
      const x = R + Math.cos(A) * d, y = R + Math.sin(A) * d
      for (const [o, k, tone] of [[0, 1, 'rgba(70,68,62,.28)'], [0.35, 0.62, 'rgba(255,253,246,.5)']] as const) {
        q.fillStyle = tone
        q.beginPath()
        q.arc(x + z * o, y + z * o, z * k, 0, TAU)
        q.fill()
      }
    }
  }
  const clouds = [0, 1, 2].map(k => {
    const s = sheetOf(900, 220), p = s.getContext('2d')!
    p.filter = 'blur(16px)'
    for (let i = 0; i < 46; i++) {
      const v = spread(i, (k * 2 + 7) * 61, 97), e = Math.sin((i / 45) * Math.PI)
      p.fillStyle = dark ? `rgba(${46 + k * 7},${45 + k * 7},${43 + k * 7},.34)` : `rgba(${252 - k * 5},${249 - k * 5},${241 - k * 6},.36)`
      p.beginPath()
      p.ellipse(90 + 720 * (i / 45), 110 + (v - 0.5) * 46 * e, 58 + 50 * v, (9 + 22 * v) * e + 3, 0, 0, TAU)
      p.fill()
    }
    return s
  })
  const made = { disc, clouds }
  skies.set(dark, made)
  return made
}

export function sea({ c, g, look, t }: Props) {
  const { w, h, phone, cx, r } = g
  const { dark } = look
  const { disc, clouds } = sky(dark)
  const H = h * (phone ? 0.42 : 0.64), R = r * 0.42
  const mx = cx + Math.sin(t / 16000) * r * 0.25, my = H - r * (0.95 + 0.16 * Math.sin(t / 11000))
  let a = c.createLinearGradient(0, 0, 0, H)
  a.addColorStop(0, dark ? '#12110f' : '#e6dfd0')
  a.addColorStop(1, dark ? '#4f4c46' : '#bdb39f')
  c.fillStyle = a
  c.fillRect(0, 0, w, H)
  if (dark) {
    for (const [x, y, k] of stars) {
      c.fillStyle = `rgba(244,241,234,${0.25 + 0.5 * Math.abs(Math.sin(t / 1400 + k * 9))})`
      c.fillRect(x * w, y * H, 2, 2)
    }
  }
  a = c.createRadialGradient(mx, my, R * 0.9, mx, my, R * 4)
  a.addColorStop(0, dark ? 'rgba(244,241,234,.34)' : 'rgba(255,253,246,.75)')
  a.addColorStop(1, 'rgba(255,253,246,0)')
  c.fillStyle = a
  c.fillRect(0, 0, w, H)
  c.drawImage(disc, mx - R, my - R, R * 2, R * 2)
  clouds.forEach((cloud, k) => {
    const W = R * (4.6 + k), y = my + R * (-0.5 + k * 0.62)
    c.globalAlpha = 0.86 - 0.1 * k
    c.drawImage(cloud, ((t / (26 + k * 9) + k * 690) % (w + W * 1.4)) - W * 1.2, y, W, W * 0.24)
  })
  c.globalAlpha = 1
  a = c.createLinearGradient(0, H, 0, h)
  a.addColorStop(0, dark ? '#2f2d29' : '#8f8672')
  a.addColorStop(1, dark ? '#0f0e0d' : '#cfc6b3')
  c.fillStyle = a
  c.fillRect(0, H, w, h - H)
  for (const [x, z, k] of glints) {
    const d = z * z, reach = R * (0.7 + d * 2.6)
    const v = (1 - Math.abs(x * 2 - 1)) * (0.5 + 0.5 * Math.sin(t / 420 + k * 40))
    if (v < 0.03) continue
    const l = (10 + k * 46) * (0.5 + d * 1.9)
    c.fillStyle = `rgba(255,252,244,${((dark ? 0.75 : 0.95) * v).toFixed(3)})`
    c.fillRect(mx + (x * 2 - 1) * reach * 1.25 + Math.sin(t / 900 + k * 20) * 9 * (1 + d * 3) - l / 2, H + 3 + d * (h - H), l, 1.5 + d * 3)
  }
  // The boat, black against the light.
  const x = cx + r * (phone ? 0.7 : 1.05) - ((t / 60) % (r * 2.1)), y = H + r * 0.13 + Math.sin(t / 800) * 3, z = r * 0.17
  c.fillStyle = dark ? '#0b0a09' : '#1a1815'
  for (const shape of [
    [[-1, 0], [1, 0], [0.7, 0.34], [-0.75, 0.34]],
    [[-0.05, -0.08], [-0.05, -1.9], [0.85, -0.08]],
    [[-0.14, -0.08], [-0.14, -1.6], [-0.75, -0.08]],
  ] as const) {
    c.beginPath()
    for (const [a, b] of shape) c.lineTo(x + a * z, y + b * z)
    c.fill()
  }
}

// ── Eazyfit: the portrait as a drawing, measured across the shoulders and the chest ──
export function measure(p: Props) {
  const { c, g, look, since } = p
  ground(p, 0.9)
  c.globalAlpha = look.dark ? 0.34 : 0.62
  c.drawImage(p.img, g.px, g.py, g.ps, g.ps)
  c.globalAlpha = look.dark ? 0.85 : 1
  c.drawImage(p.lines, g.px, g.py, g.ps, g.ps)
  c.globalAlpha = 1
  c.font = `500 ${g.phone ? 14 : 16}px ${look.ui}`
  ;([['shoulders', 0.115, 0.862, 0.655], ['chest', 0.145, 0.845, 0.85]] as const).forEach(([word, from, to, at], i) => {
    const u = ease(clamp((since - 300 - i * 500) / 800))
    if (u <= 0) return
    const a = g.px + from * g.ps, d = g.px + to * g.ps, y = g.py + at * g.ps, end = a + (d - a) * u
    c.strokeStyle = look.ink
    c.lineWidth = 2.5
    c.beginPath()
    c.moveTo(a, y)
    c.lineTo(end, y)
    for (const x of [a, end]) { c.moveTo(x, y - 11); c.lineTo(x, y + 11) }
    c.stroke()
    c.lineWidth = 1.2
    c.beginPath()
    for (let x = a + 14, n = 1; x < end; x += 14, n++) { c.moveTo(x, y); c.lineTo(x, y + (n % 5 ? 6 : 11)) }
    c.stroke()
    if (u < 0.9) return
    const wide = c.measureText(word).width, x = (a + d) / 2 - wide / 2
    c.fillStyle = look.bg
    c.fillRect(x - 10, y - 36, wide + 20, 27)
    c.fillStyle = look.ink
    c.fillText(word, x, y - 17)
  })
}

// ── Paymax: the same transfer arrives twice and is paid once ──
function coin(c: CanvasRenderingContext2D, x: number, y: number, R: number, dark: boolean) {
  c.save()
  c.translate(x, y)
  let f = c.createLinearGradient(-R, -R, R, R)
  f.addColorStop(0, '#ece8de'); f.addColorStop(0.45, '#938e83'); f.addColorStop(0.6, '#ccc7bb'); f.addColorStop(1, '#645f55')
  c.shadowColor = dark ? '#000b' : '#1a181559'
  c.shadowBlur = R * 0.16
  c.shadowOffsetY = R * 0.06
  c.fillStyle = f
  c.beginPath()
  c.arc(0, 0, R, 0, TAU)
  c.fill()
  c.shadowColor = 'transparent'
  c.strokeStyle = 'rgba(18,17,15,.55)'
  c.lineWidth = R * 0.011
  c.beginPath()
  for (let i = 0; i < 150; i++) {
    const A = (i / 150) * TAU
    c.moveTo(Math.cos(A) * R * 0.985, Math.sin(A) * R * 0.985)
    c.lineTo(Math.cos(A) * R * 0.93, Math.sin(A) * R * 0.93)
  }
  c.stroke()
  c.beginPath()
  c.arc(0, 0, R * 0.87, 0, TAU)
  c.stroke()
  f = c.createLinearGradient(R, R, -R, -R)
  f.addColorStop(0, '#dad5c9'); f.addColorStop(1, '#7c766a')
  c.fillStyle = f
  c.beginPath()
  c.arc(0, 0, R * 0.85, 0, TAU)
  c.fill()
  // The fine rings that make a banknote hard to copy.
  c.strokeStyle = 'rgba(18,17,15,.17)'
  c.lineWidth = 1
  for (let k = 0; k < 26; k++) {
    c.beginPath()
    for (let i = 0; i <= 120; i++) {
      const A = (i / 120) * TAU, q = R * (0.7 + 0.085 * Math.sin(A * 12 + k * 0.24))
      c.lineTo(Math.cos(A) * q, Math.sin(A) * q)
    }
    c.stroke()
  }
  // The naira sign, drawn, with a lit edge so that it stands in the metal.
  c.lineJoin = 'miter'
  c.miterLimit = 20
  for (const [o, tone] of [[R * 0.012, 'rgba(255,255,255,.55)'], [0, '#1c1a16']] as const) {
    c.save()
    c.beginPath()
    c.rect(-R, -R * 0.34 + o, R * 2, R * 0.68)
    c.clip()
    c.strokeStyle = tone
    c.lineWidth = R * 0.085
    c.beginPath()
    for (const e of [-1, 1]) { c.moveTo(e * R * 0.24 + o, R * 0.4); c.lineTo(e * R * 0.24 + o, -R * 0.4) }
    c.moveTo(-R * 0.265 + o, -R * 0.36 + o)
    c.lineTo(R * 0.265 + o, R * 0.36 + o)
    c.stroke()
    c.lineWidth = R * 0.05
    c.beginPath()
    for (const e of [-0.075, 0.075]) { c.moveTo(-R * 0.4 + o, e * R + o); c.lineTo(R * 0.4 + o, e * R + o) }
    c.stroke()
    c.restore()
  }
  c.restore()
}

export function coins(p: Props) {
  const { c, g, look, since, still } = p
  ground(p, 1)
  const R = g.r * 0.76, u = still ? 1 : (since % 5200) / 5200
  coin(c, g.cx, g.cy, R, look.dark)
  if (u < 0.36) coin(c, g.w + R * 1.2 - (g.w + R * 1.2 - g.cx) * ease(clamp(u / 0.36)), g.cy, R, look.dark)
  const go = (u - 0.36) / 0.16
  if (go > 0 && go < 1) {
    c.globalAlpha = 1 - go
    c.strokeStyle = look.ink
    c.lineWidth = 3
    c.beginPath()
    c.arc(g.cx, g.cy, R * (1 + go * 0.3), 0, TAU)
    c.stroke()
    c.globalAlpha = 1
  }
  c.font = `italic 400 ${g.phone ? 18 : 21}px ${look.head}`
  c.textAlign = 'center'
  c.fillStyle = look.ink
  c.fillText(u < 0.36 ? 'the same transfer, again' : 'paid once', g.cx, g.cy + R * 1.22)
  c.textAlign = 'left'
}

// ── Busha: the document changes, and the stamp stays ──
function paper(c: CanvasRenderingContext2D, look: Look, x: number, y: number, z: number, turn: number, name: string, tone: string) {
  c.save()
  c.translate(x, y)
  c.rotate(turn)
  c.shadowColor = look.dark ? '#000a' : '#1a18153d'
  c.shadowBlur = look.dark ? 40 : 30
  c.shadowOffsetY = 14
  c.fillStyle = tone
  c.fillRect(-z * 0.5, -z * 0.68, z, z * 1.36)
  c.shadowColor = 'transparent'
  c.fillStyle = '#1c1a16'
  c.font = `400 ${Math.round(z * 0.075)}px ${look.head}`
  c.fillText('Business document', -z * 0.4, -z * 0.5)
  c.fillStyle = '#575146'
  c.font = `500 ${Math.max(13, Math.round(z * 0.04))}px ${look.ui}`
  c.fillText(name, -z * 0.4, -z * 0.42)
  c.fillStyle = '#bdb5a4'
  for (let i = 0; i < 13; i++) c.fillRect(-z * 0.4, -z * 0.32 + i * z * 0.068, z * (0.8 - 0.13 * ((i * 5) % 4)), z * 0.017)
  c.restore()
}

function stamp(c: CanvasRenderingContext2D, look: Look, x: number, y: number, R: number) {
  const ink = '#1a1815', on = '#f6f2e9'
  c.save()
  c.translate(x, y)
  c.shadowColor = '#0006'
  c.shadowBlur = 18
  c.shadowOffsetY = 6
  c.fillStyle = ink
  c.beginPath()
  for (let i = 0; i <= 360; i++) {
    const A = (i / 180) * Math.PI, q = R * (1 + 0.045 * Math.cos(A * 24))
    c.lineTo(Math.cos(A) * q, Math.sin(A) * q)
  }
  c.fill()
  c.shadowColor = 'transparent'
  c.strokeStyle = c.fillStyle = on
  c.lineWidth = R * 0.02
  for (const q of [0.86, 0.58]) { c.beginPath(); c.arc(0, 0, R * q, 0, TAU); c.stroke() }
  c.font = `600 ${Math.round(R * 0.17)}px ${look.ui}`
  c.textAlign = 'center'
  const words = 'verified  ·  verified  ·  verified  ·  '
  for (let i = 0; i < words.length; i++) {
    c.save()
    c.rotate((i / words.length) * TAU)
    c.fillText(words[i]!, 0, -R * 0.66)
    c.restore()
  }
  c.lineWidth = R * 0.1
  c.lineCap = c.lineJoin = 'round'
  c.beginPath()
  c.moveTo(-R * 0.25, R * 0.02)
  c.lineTo(-R * 0.06, R * 0.21)
  c.lineTo(R * 0.28, -R * 0.19)
  c.stroke()
  c.restore()
}

export function papers(p: Props) {
  const { c, g, look, still } = p
  ground(p, 1)
  const z = g.r * 1.22, since = still ? 10_000 : p.since
  const n = Math.floor(since / 4200) + 1, u = ease(clamp(((since % 4200) - 900) / 1300))
  const tone = (k: number) => ['#f7f4ec', '#fbf9f3', '#f1ede2'][k % 3]!
  paper(c, look, g.cx - z * 0.13, g.cy + z * 0.05, z, -0.07, `Version ${Math.max(1, n - 1)}${n > 1 ? ', kept' : ''}`, '#d8d1c1')
  paper(c, look, g.cx, g.cy, z, 0.012, `Version ${n}`, tone(n))
  if (u > 0) paper(c, look, g.cx + (1 - u) * (g.w - g.cx + z), g.cy, z, 0.012 + 0.16 * (1 - u), `Version ${n + 1}`, tone(n + 1))
  stamp(c, look, g.cx + z * 0.3, g.cy + z * 0.42, z * 0.25)
}

// ── The years: the strips turn to plain paper, and the roles are laid on it (home/RoleYears.tsx) ──
const years = (p: Props) => ground(p)

export const scenes = [portrait, sea, measure, coins, papers, years] as const
export const moves = new Set<(typeof scenes)[number]>([sea, measure, coins, papers])
