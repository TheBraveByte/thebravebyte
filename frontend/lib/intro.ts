import { calm, currentDesign, holdPlace, remember, root, wear } from './design'
import type { Design } from '@/data/designs'

// The opening screen takes the place of the page. <html data-intro> says that it is on: 'first' for a first
// visit to the home page (lib/boot.ts sets it before the first paint) and 'asked' when someone opens it
// from the header. While one turns into the other, data-moving shows both.

declare global {
  interface Window { __intro?: boolean }
}

let ask = () => {}
/** The opening screen says how to open it; the button in the header asks. */
export const onIntroAsked = (fn: () => void) => { ask = fn; return () => { ask = () => {} } }
export const askIntro = () => ask()

const shell = () => document.querySelector<HTMLElement>('.shell')!

// Where the page was when the opening screen covered it, and in which design.
const atTop: { top: number, design?: Design, settle: () => void } = { top: 0, settle: () => {} }
let place = atTop

/** Grows the page out of a sheet until it fills the window, or shrinks it back into one. The sheet moves
 *  with it, so the miniature and the page it stands for stay in line while one gives way to the other. */
async function zoom(sheet: HTMLElement, back = false) {
  const page = shell()
  const { left, top, width, height } = sheet.getBoundingClientRect()
  const { m42: raised } = new DOMMatrix(getComputedStyle(sheet).transform)
  const k = width / root().clientWidth
  const y = scrollY
  const clip = (tall: number, round: number) => `inset(${y}px 0 ${Math.max(0, page.offsetHeight - y - tall)}px round ${round}px)`
  const how = { duration: back ? 480 : 640, easing: 'cubic-bezier(0.6, 0, 0.1, 1)', fill: 'both', direction: back ? 'reverse' : 'normal' } as const
  page.style.transformOrigin = `0 ${y}px`
  sheet.parentElement!.dataset.chosen = ''
  const moves = [
    page.animate({
      transform: [`translate(${left}px, ${top}px) scale(${k})`, 'translate(0, 0) scale(1)'],
      clipPath: [clip(height / k, parseFloat(getComputedStyle(sheet).borderTopLeftRadius) / k), clip(innerHeight, 0)],
    }, how),
    page.animate({ opacity: [0, 1, 1], offset: [0, 0.35, 1] }, { ...how, easing: 'linear' }),
    sheet.animate({ transform: [`translate(0, ${raised}px) scale(1)`, `translate(${-left}px, ${raised - top}px) scale(${1 / k})`] }, how),
  ]
  // Anyone who carries on is not made to wait for it.
  const carryOn = () => moves.forEach(m => m.finish())
  const signs = ['wheel', 'touchmove', 'pointerdown', 'keydown', 'popstate'] as const
  signs.forEach(s => addEventListener(s, carryOn, { passive: true, once: true }))
  await Promise.all(moves.map(m => m.finished)).catch(() => {})
  signs.forEach(s => removeEventListener(s, carryOn))
  return () => { moves.forEach(m => m.cancel()); page.style.transformOrigin = ''; delete sheet.parentElement!.dataset.chosen }
}

/** Shows the page in the chosen design. */
export async function leaveIntro(design: Design, sheet: HTMLElement | undefined) {
  const html = root()
  if (!html.dataset.intro || html.dataset.moving) return
  remember(design)
  html.dataset.moving = 'in'
  wear(design)
  scrollTo({ top: place.top, behavior: 'instant' })
  if (design !== place.design) place.settle() // in the same design everything is still where it was
  let done = () => {}
  if (sheet && !calm()) {
    // Nothing the zoom passes over may still be waiting to be scrolled to.
    const reach = innerHeight * innerWidth / sheet.offsetWidth
    for (const el of shell().querySelectorAll('[data-reveal]:not([data-in])')) {
      if (el.getBoundingClientRect().top < reach) { el.setAttribute('data-instant', ''); el.setAttribute('data-in', '') }
    }
    done = await zoom(sheet)
  }
  delete html.dataset.intro
  delete html.dataset.moving
  done()
  place = atTop
}

/** Puts the page back among the sheets. */
export async function enterIntro(sheet: () => HTMLElement | undefined) {
  const html = root()
  if (html.dataset.intro) return
  place = { top: scrollY, design: currentDesign(), settle: holdPlace() }
  html.dataset.moving = 'back'
  html.dataset.intro = 'asked'
  const mine = sheet()
  const done = mine && !calm() ? await zoom(mine, true) : () => {}
  delete html.dataset.moving
  done()
  scrollTo({ top: 0, behavior: 'instant' })
}