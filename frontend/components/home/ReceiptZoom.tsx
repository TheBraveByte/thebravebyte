'use client'
import { useState } from 'react'
import { ThemedMedia } from '@/components/Media'
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui'
import css from './ReceiptZoom.module.css'

// Each picture has a dark twin with the same name and -dark.
const themed = (shot: { name: string, alt: string, width: number, height: number, widths: number[] }) => ({ light: shot, dark: { ...shot, name: `${shot.name}-dark` } })
const action = themed({ name: 'babit-action', alt: 'The action section of a receipt: the action type, surface, session, sequence, grant, time and recording reference', width: 1226, height: 712, widths: [800, 1226] })
const id = themed({ name: 'babit-id', alt: 'The top of a receipt: its number, BAL-894972, and the action, browser.navigate', width: 640, height: 226, widths: [640] })
const full = themed({ name: 'babit-console', alt: 'The same receipt in the babit console', width: 2000, height: 1100, widths: [1440, 2000] })

// Part of a babit receipt, enlarged on press. Esc, the button or a press anywhere closes it. Narrow
// screens scroll it sideways rather than shrink it back down.
export function ReceiptZoom() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={css.shot}>
        <span className="sr-only">Enlarge the babit receipt. </span>
        {/* The rows would be too small to read on a phone, so it gets the top of the receipt. */}
        <span className={css.wide}><ThemedMedia {...action} sizes="(min-width: 1060px) 742px, 90vw" /></span>
        <span className={css.phone}><ThemedMedia {...id} sizes="90vw" /></span>
      </DialogTrigger>
      <DialogContent placement="centered" className={css.zoom} onClick={() => setOpen(false)}>
        <DialogTitle className="sr-only">The babit console, enlarged</DialogTitle>
        <DialogClose className="zoom-close font-mono text-[13px]">Close</DialogClose>
        <div className="zoom-frame" tabIndex={0} role="region" aria-label="The enlarged receipt"><ThemedMedia {...full} sizes="(min-width: 1500px) 1440px, 96vw" /></div>
      </DialogContent>
    </Dialog>
  )
}
