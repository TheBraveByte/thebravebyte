import { useSyncExternalStore } from 'react'
import { DEFAULT_DESIGN, designs, type Design } from '@/data/designs'

// Which design is on lives in one place: <html data-design>. The boot script sets it before the first
// paint, the stylesheets read it, and this file changes it. React only follows.

export const root = () => document.documentElement
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const listeners = new Set<() => void>()

export const currentDesign = () => (root().dataset.design ?? DEFAULT_DESIGN) as Design
export function onDesignChange(fn: () => void) {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}
export const useDesign = () => useSyncExternalStore(onDesignChange, currentDesign, () => DEFAULT_DESIGN)

// Makes a change of colours all at once. Without this, every link's hover fade would trail behind.
export function atOnce(change: () => void) {
  root().classList.add('is-still')
  change()
  void document.body.offsetHeight // settles the new styles while transitions are off
  root().classList.remove('is-still')
}

// The browser's own bars take the page's colour.
export function matchBrowserBars() {
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
  metas.forEach(m => { m.media = ''; m.content = getComputedStyle(document.body).backgroundColor })
}

// Remembers what is being read, so a design that sets the page longer or shorter keeps it in place: the
// words nearest a third of the way down the window. Drawings don't count, because some designs put them
// beside the words and some below. Nor does a title that stays put while its section scrolls, nor what a
// closed role holds. Words that the next design doesn't show give way to the nearest ones it does.
export function holdPlace() {
  if (scrollY < 80) return () => {}
  const eye = innerHeight / 3
  const still = (el: Element) => el.checkVisibility?.() !== false && el.getClientRects().length > 0 && getComputedStyle(el).position !== 'sticky'
  const marks = [...document.querySelectorAll('main :is(h1, h2, h3, p, li, dd)')]
    .map(el => ({ el, top: el.getBoundingClientRect().top }))
    .filter(({ el, top }) => Math.abs(top - eye) < innerHeight && !el.closest('figure, .demos-panel') && still(el))
    .sort((a, b) => Math.abs(a.top - eye) - Math.abs(b.top - eye))
  return () => {
    const mark = marks.find(({ el }) => still(el))
    if (mark) scrollBy({ top: mark.el.getBoundingClientRect().top - mark.top, behavior: 'instant' })
  }
}

// The choice, kept for the next visit. Also when it is the design already on: a default that was
// accepted is remembered like any other.
export function remember(design: Design) {
  try { localStorage.setItem('design', design) } catch { /* storage is blocked: the choice lasts for this page */ }
}
export function remembered() {
  try { return designs.find(d => d.id === localStorage.getItem('design'))?.id } catch { return undefined }
}

// Puts a design on the whole page.
export function wear(next: Design) {
  // The page has been seen, so its entrance doesn't play again.
  root().classList.add('is-nav')
  atOnce(() => { root().dataset.design = next })
  listeners.forEach(fn => fn())
  matchBrowserBars()
}

export function setDesign(next: Design) {
  remember(next)
  if (next === currentDesign()) return
  const settle = holdPlace()
  wear(next)
  settle()
  // The page fades in under a header that is already there. Not a view transition: those ignore the
  // pointer while they run, and quick presses on the switcher would be lost.
  if (!calm()) document.getElementById('main')?.animate({ opacity: [0.2, 1] }, { duration: 180, easing: 'ease-out' })
}

// Fetches the other designs' typefaces when someone reaches for the switcher, so the first switch to
// each one doesn't change type twice. Everyone else downloads only Product's and those of the design they see.
export function warmFonts() {
  const faces = getComputedStyle(root()).getPropertyValue('--all-faces').split('|').map(f => f.trim()).filter(Boolean)
  faces.forEach(face => { document.fonts.load(face).catch(() => {}) })
}
