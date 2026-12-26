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

// Scroll reveals. [data-reveal] elements start hidden (only when html.js-reveal is set by the
// boot script in the layout) and get data-in when they scroll into view. React doesn't render
// data-in, so re-renders leave it alone.
//
// The entrance plays on the first page of a visit only. After a client-side navigation, anything
// already on screen shows at once (data-instant skips the transition), so moving between pages,
// and back, is immediate; content further down still reveals on scroll.
export function Reveal() {
  const path = usePathname()
  const lastPath = useRef(path)
  const navigated = useRef(false)
  const scanPage = useRef<() => void>(undefined)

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
    const frame = requestAnimationFrame(() => scanPage.current?.())
    return () => cancelAnimationFrame(frame)
  }, [path])

  // A plain #link adds a history entry the Next router doesn't know, and Back to it would leave
  // the wrong page on screen. Replacing the entry through Next's patched history hands it over.
  useEffect(() => {
    const adopt = () => {
      if (!history.state?.__NA) history.replaceState(null, '', location.href)
      markTarget()
    }
    markTarget()
    addEventListener('hashchange', adopt)
    return () => removeEventListener('hashchange', adopt)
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
