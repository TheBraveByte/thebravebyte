'use client'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

declare global {
  interface Window { __reveal?: boolean }
}

// The part of a page that a link led to is marked with data-led, and a contribution then shows the dot
// (parts.css). :target would do, but a navigation without a page load doesn't set it.
function markTarget() {
  document.querySelector('[data-led]')?.removeAttribute('data-led')
  document.getElementById(location.hash.slice(1))?.setAttribute('data-led', '')
}

// The link that was used to leave each page: its address, and which of the links to that address it was. Back
// gives it the focus, so a keyboard goes on from there and not from the top.
const left = new Map<string, [href: string, nth: number]>()
const linksTo = (href: string) => [...document.querySelectorAll<HTMLElement>(`a[href="${CSS.escape(href)}"]`)]

// A drawing that moves waits until it is seen. The parts of a page with one are marked [data-reveal], and get
// data-in when they come into view (styles/motion.css). React doesn't render data-in, so re-renders leave it
// alone.
//
// The entrance plays on the first page of a visit only. After a client-side navigation, a drawing that is
// already on screen shows at once (data-instant skips the transition), so moving between pages, and back,
// is immediate.
export function Reveal() {
  const path = usePathname()
  const lastPath = useRef(path)
  const navigated = useRef(false)
  const scanPage = useRef<() => void>(undefined)
  const back = useRef(false)

  // Runs before the MutationObserver below sees the new page, and before it is painted.
  useLayoutEffect(() => {
    if (path === lastPath.current) return
    lastPath.current = path
    navigated.current = true
    document.documentElement.classList.add('is-nav')
    markTarget()
    // How long a new page takes to fade in is up to the design. 0 is a plain cut.
    const fade = Number(getComputedStyle(document.documentElement).getPropertyValue('--page-fade'))
    if (fade && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.getElementById('main')?.animate({ opacity: [0, 1] }, { duration: fade, easing: 'ease' })
    }
    // Scroll restoration on back and forward can land after the new page renders.
    const frame = requestAnimationFrame(() => {
      scanPage.current?.()
      const [href, nth] = (back.current && left.get(path)) || []
      const link = href === undefined ? undefined : linksTo(href)[nth!]
      ;(link ?? document.getElementById('main'))?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [path])

  // A plain #link adds a history entry the Next router doesn't know, and Back to it would leave
  // the wrong page on screen. Replacing the entry through Next's patched history hands it over.
  useEffect(() => {
    const adopt = () => {
      if (!history.state?.__NA) history.replaceState(null, '', location.href)
      markTarget()
    }
    const leave = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="/"]')
      if (!link || link.pathname === location.pathname || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
      const href = link.getAttribute('href')!
      left.set(location.pathname, [href, linksTo(href).indexOf(link)])
      back.current = false
      // A glide that is still under way would carry on in the next page.
      scrollTo({ top: scrollY, behavior: 'instant' })
      // Back to an address with a #part goes to that part, and not to where the page was left.
      if (location.hash) history.replaceState(null, '', location.pathname + location.search)
    }
    const travel = () => { back.current = true }
    markTarget()
    addEventListener('hashchange', adopt)
    addEventListener('popstate', travel)
    addEventListener('click', leave, true)
    return () => {
      removeEventListener('hashchange', adopt)
      removeEventListener('popstate', travel)
      removeEventListener('click', leave, true)
    }
  }, [])

  useEffect(() => {
    if (!document.documentElement.classList.contains('js-reveal')) return
    window.__reveal = true

    const io = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.setAttribute('data-in', '')
        io.unobserve(target)
      }
    }, { rootMargin: '0px 0px -7% 0px' }) // Not a share of the element: a long one on a phone would never reach it.

    const inView = (el: Element) => {
      const { top, bottom } = el.getBoundingClientRect()
      return top < innerHeight && bottom > 0
    }
    const track = (el: Element) => {
      if (el.hasAttribute('data-in')) return
      if (navigated.current && inView(el)) {
        el.setAttribute('data-instant', '')
        el.setAttribute('data-in', '')
      } else io.observe(el)
    }
    const scan = (root: Element) => {
      if (root.hasAttribute('data-reveal')) track(root)
      root.querySelectorAll('[data-reveal]').forEach(track)
    }

    // Catch every [data-reveal] element as it is added, whatever rendered it.
    const mo = new MutationObserver((records) => {
      for (const { addedNodes } of records) addedNodes.forEach(n => n instanceof Element && scan(n))
    })
    scanPage.current = () => scan(document.body)
    scanPage.current()
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])

  return null
}
