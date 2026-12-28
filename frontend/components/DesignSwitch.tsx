'use client'
import { useRef, useState, type UIEvent } from 'react'
import { flushSync } from 'react-dom'
import { ASK, designs, type Design } from '@/data/designs'
import { root, setDesign, useDesign, warmFonts } from '@/lib/design'
import { askIntro } from '@/lib/intro'
import { Action, dropdownMenu } from './ui'

// The opening screen in small, as a phone lays it out. The sheet of the mode that is on is filled.
const Sheets = ({ on }: { on?: number }) => (
  <svg className="sheets" viewBox="0 0 14 16" aria-hidden="true">
    {designs.map((d, i) => <rect key={d.id} x={i % 2 * 8 + 0.625} y={(ASK ? (i >> 1) * 9 : 4.5) + 0.625} width="4.75" height="5.75" data-on={i === on ? '' : undefined} />)}
  </svg>
)

// The button in the header that says which mode is on, and its menu.
export function DesignSwitch() {
  const design = useDesign()
  const [ui, setUi] = useState<Awaited<ReturnType<typeof dropdownMenu>>>()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const waiting = useRef(false)

  // The code of the menu and the other modes' typefaces come when somebody reaches for the button.
  const reach = () => { warmFonts(); dropdownMenu().catch(() => {}) }

  // The first press swaps the plain button for the menu's own. If the code is still on its way, the press waits for it.
  const press = async (e: UIEvent) => {
    const byKey = !e.detail
    if (waiting.current) return
    waiting.current = true
    const parts = await dropdownMenu().catch(() => undefined)
    waiting.current = false
    // Without the menu, the opening screen offers the same choice, and where there is none the other mode comes on.
    if (!parts) return ASK ? askIntro() : setDesign(designs.find(d => d.id !== design)!.id)
    if (![button.current, document.body].includes(document.activeElement as HTMLElement)) return // gone on to something else
    flushSync(() => setUi(parts))
    if (byKey) button.current?.click() // so the first row is ready for the arrow keys
    else setOpen(true)
  }

  const look = {
    ref: button, variant: 'ghost', className: 'mode', onPointerEnter: reach, onFocus: reach,
    children: <>
      <span className="sr-only">Design: </span>
      {/* Every name is in the page and CSS shows one, so it is right before the app starts. */}
      <span className="mode-names">{designs.map((d, i) => <span key={d.id} data-for={d.id}><Sheets on={i} /><span>{d.label}</span></span>)}</span>
    </>,
  } as const

  if (!ui) return <Action {...look} aria-haspopup="menu" aria-expanded={false} onClick={press} onKeyDown={e => { if (/^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); press(e) } }} />

  // The menu stays where it opened in the window. Most headers scroll away, and every mode has the button in another
  // place, so a menu that followed it would jump from under the pointer.
  const hold = () => {
    const box = menu.current?.parentElement
    if (!box || 'held' in box.dataset) return
    const { top, right } = box.getBoundingClientRect()
    box.style.setProperty('--first', `${top + parseFloat(getComputedStyle(menu.current!).paddingTop)}px`)
    box.style.setProperty('--right', `${root().clientWidth - right}px`)
    box.dataset.held = ''
  }
  const choose = (next: Design) => {
    hold()
    setDesign(next)
    if (matchMedia('(hover: none)').matches) setOpen(false) // on a phone it covers the page that was chosen
  }
  // The opening screen gives the focus back to what had it.
  const all = () => { button.current?.focus({ preventScroll: true }); askIntro() }

  const { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger } = ui
  return (
    <DropdownMenu
      modal={false} open={open}
      onOpenChangeComplete={opened => {
        if (opened) hold()
        // A press on the page itself would leave the focus there, where nothing can be done with it.
        else if (document.activeElement?.matches('body, main, [role=tabpanel]')) button.current?.focus({ preventScroll: true })
      }}
      onOpenChange={(next, details) => {
        // A finger that scrolls the page is not a press outside.
        if (details.event.type.startsWith('touch')) details.cancel()
        else setOpen(next)
      }}
    >
      <DropdownMenuTrigger render={<Action {...look} />} />
      <DropdownMenuContent ref={menu} align="end" sideOffset={() => parseFloat(getComputedStyle(button.current!).getPropertyValue('--drop'))} className="mode-menu">
        <DropdownMenuRadioGroup value={design} onValueChange={choose} aria-label="Design">
          {designs.map(d => (
            <DropdownMenuRadioItem key={d.id} value={d.id} className="mode-row" aria-label={d.label} aria-describedby={`about-${d.id}`}>
              <span className="mode-sample" data-design={d.id} aria-hidden="true"><i data-project="busha" /><i data-project="rixl" /></span>
              <span className="mode-words"><b>{d.label}</b><span id={`about-${d.id}`}>{d.about}</span></span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        {ASK && <DropdownMenuSeparator className="mode-line" />}
        {ASK && <DropdownMenuItem className="mode-row mode-all" onClick={all}><Sheets />{`See all ${designs.length} side by side`}</DropdownMenuItem>}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
