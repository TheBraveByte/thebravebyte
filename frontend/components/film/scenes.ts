// The pictures of the film. Each one is painted whole, and the engine cuts it into strips. The colours come from the
// page's own tokens, so a scene has a light and a dark version and not an inverted one. The portrait is black and white,
// and the work has colour: each scene stands on its company's tint, and its things have the colours they have in life.

export interface Look { dark: boolean, bg: string, ink: string, own: string, head: string, ui: string }
export interface Frame { w: number, h: number, phone: boolean, cx: number, cy: number, r: number, ps: number, px: number, py: number }
export interface Props { c: CanvasRenderingContext2D, g: Frame, look: Look, img: HTMLImageElement, t: number, since: number, still: boolean }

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
  a.addColorStop(0, look.dark ? '#ffffff24' : '#ffffffa6')
  a.addColorStop(1, '#ffffff00')
  c.globalAlpha = glow
  c.fillStyle = a
  c.fillRect(0, 0, g.w, g.h)
  c.globalAlpha = 1
}

export function portrait(p: Props) {
  ground(p, 0.9)
  p.c.drawImage(p.img, p.g.px, p.g.py, p.g.ps, p.g.ps)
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
  a.addColorStop(0, dark ? '#fbf8f0' : '#fffdf2')
  a.addColorStop(0.6, dark ? '#e9e5da' : '#ffefc4')
  a.addColorStop(1, dark ? '#a3a7b0' : '#fbcf86')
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
      p.fillStyle = dark ? `rgba(${44 + k * 8},${60 + k * 8},${84 + k * 8},.34)` : `rgba(255,${240 - k * 9},${226 - k * 14},.34)`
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
  a.addColorStop(0, dark ? '#0c1a2a' : '#a3c3d4')
  a.addColorStop(0.55, dark ? '#1f3a55' : '#eec9b0')
  a.addColorStop(1, dark ? '#54708c' : '#f6b57c')
  c.fillStyle = a
  c.fillRect(0, 0, w, H)
  if (dark) {
    for (const [x, y, k] of stars) {
      c.fillStyle = `rgba(244,241,234,${0.25 + 0.5 * Math.abs(Math.sin(t / 1400 + k * 9))})`
      c.fillRect(x * w, y * H, 2, 2)
    }
  }
  a = c.createRadialGradient(mx, my, R * 0.9, mx, my, R * 4)
  a.addColorStop(0, dark ? 'rgba(214,230,246,.36)' : 'rgba(255,240,200,.85)')
  a.addColorStop(1, dark ? 'rgba(214,230,246,0)' : 'rgba(255,240,200,0)')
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
  a.addColorStop(0, dark ? '#1d3d5a' : '#2f6486')
  a.addColorStop(1, dark ? '#0a1622' : '#9dbfce')
  c.fillStyle = a
  c.fillRect(0, H, w, h - H)
  for (const [x, z, k] of glints) {
    const d = z * z, reach = R * (0.7 + d * 2.6)
    const v = (1 - Math.abs(x * 2 - 1)) * (0.5 + 0.5 * Math.sin(t / 420 + k * 40))
    if (v < 0.03) continue
    const l = (10 + k * 46) * (0.5 + d * 1.9)
    c.fillStyle = `rgba(${dark ? '226,238,250' : '255,226,176'},${((dark ? 0.75 : 0.95) * v).toFixed(3)})`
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

// ── Eazyfit: the same photograph, measured across the shoulders ──
export function measure(p: Props) {
  const { c, g, look, since } = p
  portrait(p)
  c.font = `500 ${g.phone ? 14 : 16}px ${look.ui}`
  ;([['shoulders', 0.15, 0.805, 0.545]] as const).forEach(([word, from, to, at], i) => {
    const u = ease(clamp((since - 300 - i * 500) / 800))
    if (u <= 0) return
    const a = g.px + from * g.ps, d = g.px + to * g.ps, y = g.py + at * g.ps, end = a + (d - a) * u
    // A tailor's tape, laid on the shirt. The shirt is white on both pages.
    const ink = '#1a1815', deep = g.phone ? 20 : 28
    c.save()
    c.shadowColor = '#1a181566'
    c.shadowBlur = 9
    c.shadowOffsetY = 4
    c.fillStyle = '#eebf3c'
    c.fillRect(a, y - deep / 2, end - a, deep)
    c.restore()
    c.strokeStyle = ink
    c.lineWidth = 1.3
    c.beginPath()
    for (let x = a + 12, n = 1; x < end - 4; x += 12, n++) { c.moveTo(x, y - deep / 2); c.lineTo(x, y - deep / 2 + deep * (n % 5 ? 0.3 : 0.58)) }
    c.stroke()
    c.fillStyle = '#8b8779'
    for (const x of [a, end - 5]) c.fillRect(x, y - deep / 2 - 1, 5, deep + 2)
    if (u < 0.9) return
    const wide = c.measureText(word).width, x = (a + d) / 2 - wide / 2
    c.fillStyle = ink
    c.fillText(word, x, y + deep / 2 + (g.phone ? 18 : 24))
  })
}

// ── Paymax: one app for many services, and delivery moves into it ──
// The signs are Lucide's, as on the rest of the page.
const services: [name: string, sign: string][] = [
  ['Rides', 'M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3M9 18h5M5 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
  ['Food', 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7'],
  ['Doctors', 'M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3M18 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
  ['Elections', 'm9 12 2 2 4-4M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5zM22 19H2'],
  ['Groups', 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0'],
  ['Delivery', 'M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zM12 22V12M3.29 7 12 12l8.71-5M7.5 4.27l9 5.15'],
]

function box(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
}

// One service, around the middle of its square.
function tile(c: CanvasRenderingContext2D, look: Look, i: number, z: number, own = false) {
  const [name, sign] = services[i]!
  c.fillStyle = own ? '#d9ab6c' : '#e3efe0'
  box(c, -z / 2, -z / 2, z, z, z * 0.16)
  c.fill()
  c.shadowColor = 'transparent'
  c.fillStyle = c.strokeStyle = own ? '#3a2408' : '#1f5438'
  c.save()
  const k = (z * 0.42) / 24
  c.translate(-12 * k, -z * 0.12 - 12 * k)
  c.scale(k, k)
  c.lineWidth = 1.7
  c.lineCap = c.lineJoin = 'round'
  c.stroke(new Path2D(sign))
  c.restore()
  c.font = `500 ${Math.max(13, Math.round(z * 0.13))}px ${look.ui}`
  c.textAlign = 'center'
  c.fillText(name, 0, z * 0.36)
  c.textAlign = 'left'
}

export function app(p: Props) {
  const { c, g, look, since, still } = p
  ground(p, 1)
  const h = g.r * 1.86, w = h * 0.66, x = g.cx - w / 2, y = g.cy - g.r * 0.1 - h / 2, edge = w * 0.032
  c.save()
  c.shadowColor = look.dark ? '#000b' : '#1a181552'
  c.shadowBlur = g.r * 0.16
  c.shadowOffsetY = g.r * 0.06
  c.fillStyle = '#171a18'
  box(c, x, y, w, h, w * 0.12)
  c.fill()
  c.restore()
  c.fillStyle = '#fbfaf6'
  box(c, x + edge, y + edge, w - edge * 2, h - edge * 2, w * 0.092)
  c.fill()
  c.fillStyle = '#171a18'
  box(c, g.cx - w * 0.12, y + edge * 2, w * 0.24, w * 0.035, w)
  c.fill()
  const z = w * 0.41, gap = w * 0.035, top = y + (h - z * 3 - gap * 2) / 2 + w * 0.035
  const at = (i: number) => [g.cx + (i % 2 ? 1 : -1) * (z + gap) / 2, top + z / 2 + Math.floor(i / 2) * (z + gap)] as const
  for (let i = 0; i < 5; i++) {
    c.save()
    c.translate(...at(i))
    tile(c, look, i, z)
    c.restore()
  }
  // The place that waits for the last one, and then the last one.
  const [ex, ey] = at(5), u = still ? 1 : ease(clamp((since - 700) / 1500))
  c.save()
  c.globalAlpha = 1 - u
  c.strokeStyle = '#1f543888'
  c.lineWidth = 1.5
  c.setLineDash([6, 6])
  box(c, ex - z / 2, ey - z / 2, z, z, z * 0.16)
  c.stroke()
  c.restore()
  c.save()
  c.translate(ex + (1 - u) * (g.phone ? w * 0.42 : w * 0.66), ey - (1 - u) * h * 0.1)
  c.rotate((1 - u) * 0.2)
  c.shadowColor = '#0007'
  c.shadowBlur = z * 0.22 * (1 - u)
  c.shadowOffsetY = z * 0.08 * (1 - u)
  tile(c, look, 5, z, true)
  c.restore()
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
  c.fillStyle = '#c4bfcc'
  for (let i = 0; i < 13; i++) c.fillRect(-z * 0.4, -z * 0.32 + i * z * 0.068, z * (0.8 - 0.13 * ((i * 5) % 4)), z * 0.017)
  c.restore()
}

function stamp(c: CanvasRenderingContext2D, look: Look, x: number, y: number, R: number) {
  const ink = look.dark ? '#6a59ad' : look.own, on = '#ffffff'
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
  const tone = (k: number) => ['#fbfaf7', '#ffffff', '#f6f4f1'][k % 3]!
  paper(c, look, g.cx - z * 0.13, g.cy + z * 0.05, z, -0.07, `Version ${Math.max(1, n - 1)}${n > 1 ? ', kept' : ''}`, look.dark ? '#b9b2cf' : '#c3bad9')
  paper(c, look, g.cx, g.cy, z, 0.012, `Version ${n}`, tone(n))
  if (u > 0) paper(c, look, g.cx + (1 - u) * (g.w - g.cx + z), g.cy, z, 0.012 + 0.16 * (1 - u), `Version ${n + 1}`, tone(n + 1))
  stamp(c, look, g.cx + z * 0.3, g.cy + z * 0.42, z * 0.25)
}

// ── The years: the strips turn to plain paper, and the roles are laid on it (home/RoleYears.tsx) ──
const years = (p: Props) => ground(p)

export const scenes = [portrait, sea, measure, app, papers, years] as const
export const moves = new Set<(typeof scenes)[number]>([sea, measure, app, papers])
