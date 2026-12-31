import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { buttonVariants } from '@rixl/ui/button'
import { NewTab } from '@/components/OutLink'
import { CALL, CALL_OPEN } from '@/data/site'

/** The way to a call: a button where it is the main thing to do, and a link beside an email button. */
export function BookCall({ button, label = 'Book a call' }: { button?: boolean, label?: string }) {
  if (!CALL_OPEN) return null
  return button
    ? <a href={CALL} target="_blank" rel="noopener" className={`${buttonVariants({ variant: 'outline' })} btn btn-line h-11 gap-2 px-5 text-[0.9375rem]`}><CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" /><span>{label}<NewTab /></span></a>
    : <a href={CALL} target="_blank" rel="noopener" className="act"><span>{label}<NewTab /></span> <ArrowUpRight className="arrow-ur h-4 w-4" aria-hidden="true" /></a>
}
