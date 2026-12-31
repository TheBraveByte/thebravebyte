// Draws the portraits on the home page: the photo split into square blocks, small where there is detail and large
// where it is flat, the way a video encoder splits a frame. Run it by hand: node scripts/blocks.mjs
import sharp from 'sharp' // comes with Next.js

const SIZE = 1900, LARGEST = 80, SMALLEST = 5, DETAIL = 0.045
const OUT = 'public/img/work/'
const clamp = x => Math.max(0, Math.min(1, x))

/** How light each pixel is, with the dark side of the face lifted a little, and where the person is. */
async function read(source) {
  const image = () => sharp(source).resize(SIZE, SIZE)
  const one = { raw: { width: SIZE, height: SIZE, channels: 1 } }
  const gray = pipeline => pipeline.toColourspace('b-w').raw().toBuffer()
  const person = await image().ensureAlpha().extractChannel(3).raw().toBuffer()
  const flat = await gray(image().flatten({ background: '#808080' }).greyscale())
  const near = await gray(sharp(flat, one).blur(1.6))
  const around = await gray(sharp(flat, one).blur(71))
  const lifted = await gray(sharp(await sharp(flat, one).blur(1.4).png().toBuffer()).clahe({ width: 280, height: 280, maxSlope: 4 }))
  const tone = Float32Array.from(near, (value, i) => {
    const shirt = clamp((around[i] / 255 - 0.45) * 4), light = value / 255
    return clamp((lifted[i] / 255 * 0.62 + light ** 0.6 * 0.38) * (1 - shirt) + light ** 0.8 * shirt)
  })
  return { person, tone }
}

function draw({ person, tone }) {
  const rects = []
  const split = (x, y, size) => {
    const step = Math.max(1, Math.floor(size / 12))
    let all = 0, inside = 0, sum = 0, squares = 0
    for (let v = Math.floor(y); v < Math.min(SIZE, y + size); v += step) {
      for (let u = Math.floor(x); u < Math.min(SIZE, x + size); u += step) {
        const i = v * SIZE + u
        all++
        if (person[i] > 140) { inside++; sum += tone[i]; squares += tone[i] ** 2 }
      }
    }
    if (!inside) return
    const mean = sum / inside, spread = Math.sqrt(Math.max(0, squares / inside - mean ** 2))
    if (size > SMALLEST && (spread > DETAIL || inside < all * 0.92)) {
      const half = size / 2
      for (const [dx, dy] of [[0, 0], [half, 0], [0, half], [half, half]]) split(x + dx, y + dy, half)
      return
    }
    if (inside < all * 0.5) return
    // The gap is a darker shade of the block, so the page never shows through the face.
    const shade = Math.round(18 + mean ** 1.05 * 224), gap = Math.round(shade * 0.86), side = size - (size < 14 ? 0.7 : 1.4)
    rects.push(`<rect x="${x}" y="${y}" width="${size}" height="${size}" shape-rendering="crispEdges" fill="rgb(${gap},${gap},${gap})"/><rect x="${x}" y="${y}" width="${side}" height="${side}" fill="rgb(${shade},${shade},${shade})"/>`)
  }
  for (let y = 0; y < SIZE; y += LARGEST) for (let x = 0; x < SIZE; x += LARGEST) split(x, y, LARGEST)
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">${rects.join('')}</svg>`)
}

for (const [name, widths] of [['head', [480, 800, 1200, 1900]], ['tee', [800, 1200, 1900]]]) {
  const picture = await sharp(draw(await read(`assets/originals/yusuf-${name}.webp`)), { unlimited: true }).png().toBuffer()
  for (const width of widths) {
    const sized = () => sharp(picture).resize(width)
    await sized().avif({ quality: 62 }).toFile(`${OUT}yusuf-blocks-${name}-${width}.avif`)
    await sized().webp({ quality: 86 }).toFile(`${OUT}yusuf-blocks-${name}-${width}.webp`)
  }
}
