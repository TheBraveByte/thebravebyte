'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { DEFAULT_DESIGN, designs, type Design } from '@/data/designs'
import { matchBrowserBars, setDesign, useDesign, warmFonts } from '@/lib/design'
import { askIntro } from '@/lib/intro'

// A strip above the header that changes the design of the whole site. It keeps its place and size in
// every design, so the pointer, or the arrow keys, can go from one to the next. The active option is
// styled from <html data-design>, so it is right before this code runs.
export function DesignSwitch() {
  const current = useDesign()
  const path = usePathname()
  useEffect(matchBrowserBars, [path])
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)')
    system.addEventListener('change', matchBrowserBars)
    // An option pressed before React started: the browser has checked it, but nobody heard. The page
    // arrives with the default checked, so anything else was pressed.
    const early = document.querySelector<HTMLInputElement>('.switch input:checked')?.value as Design | undefined
    if (early && early !== DEFAULT_DESIGN) setDesign(early)
    return () => system.removeEventListener('change', matchBrowserBars)
  }, [])
  return (
    <div className="strip">
      {/* Four sheets: the opening screen, with this page as one of them. A link, so it also works on its own. */}
      <a href="/?choose" rel="nofollow" className="strip-open" onPointerEnter={warmFonts} onClick={e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); askIntro() }}>
        <svg viewBox="0 0 19 12" width="19" height="12" fill="none" stroke="currentColor" aria-hidden="true"><path d="M.5.5h3v11h-3zM5.5.5h3v11h-3zM10.5.5h3v11h-3zM15.5.5h3v11h-3z" /></svg>
        <span id="design-label">Design</span><span className="sr-only">: see all four</span>
      </a>
      <div role="radiogroup" aria-labelledby="design-label" className="switch" onPointerEnter={warmFonts} onFocus={warmFonts}>
        {designs.map(d => (
          <label key={d.id} data-for={d.id}>
            <input type="radio" name="design" autoComplete="off" value={d.id} checked={d.id === current} onChange={() => setDesign(d.id)} />
            <span>{d.label}</span>
          </label>
        ))}
      </div>
      <p className="strip-about">{designs.map(d => <span key={d.id} data-for={d.id}>{d.about}</span>)}</p>
    </div>
  )
}
