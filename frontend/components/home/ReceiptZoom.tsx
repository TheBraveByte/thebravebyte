'use client'
import { useState } from 'react'
import { ThemedMedia, type Themed } from '@/components/Media'
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui'
import css from './ReceiptZoom.module.css'

// The babit receipt, enlarged on press. Esc, the button or a press anywhere closes it. Narrow
// screens scroll it sideways rather than shrink it back down.
export function ReceiptZoom({ shot, full }: { shot: Themed, full: Themed }) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={css.shot} aria-label="Enlarge the babit receipt">
        <ThemedMedia {...shot} sizes="(min-width: 1060px) 700px, 92vw" />
      </DialogTrigger>
      <DialogContent placement="centered" className={css.zoom} onClick={() => setOpen(false)}>
        <DialogTitle className="sr-only">The babit console, enlarged</DialogTitle>
        <DialogClose className="zoom-close font-mono text-[14px]">Close</DialogClose>
        <div className="zoom-frame"><ThemedMedia {...full} sizes="(min-width: 1500px) 1440px, 96vw" /></div>
      </DialogContent>
    </Dialog>
  )
}
