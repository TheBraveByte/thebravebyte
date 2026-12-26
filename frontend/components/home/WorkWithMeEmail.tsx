'use client'
import { buttonVariants } from '@rixl/ui/button'
import { address } from '@/data/site'

// Raw HTML, like the Email link in the header: Cloudflare rewrites email links it can see, and it
// skips anything inside email_off comments.
export function WorkWithMeEmail({ label, subject, quiet = false }: { label: string, subject?: string, quiet?: boolean }) {
  const href = `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
  const look = quiet ? 'act font-medium' : `${buttonVariants({ variant: 'primary' })} h-11 px-5 text-[15px]`
  return <span className="inline-flex" dangerouslySetInnerHTML={{ __html: `<!--email_off--><a href="${href}" class="${look}">${label}</a><!--/email_off-->` }} />
}
