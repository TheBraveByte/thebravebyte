'use client'
import { buttonVariants } from '@rixl/ui/button'
import { address } from '@/data/site'

const looks = {
  solid: `${buttonVariants({ variant: 'primary' })} btn btn-solid h-11 px-5 text-[0.9375rem]`,
  line: `${buttonVariants({ variant: 'outline' })} btn btn-line h-11 px-5 text-[0.9375rem]`,
  act: 'act',
}

// Raw HTML, like the Email link in the header: Cloudflare rewrites email links it can see, and it
// skips anything inside email_off comments.
export function WorkWithMeEmail({ label, subject, look = 'solid' }: { label: string, subject?: string, look?: keyof typeof looks }) {
  const href = `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
  return <span className="inline-flex" dangerouslySetInnerHTML={{ __html: `<!--email_off--><a href="${href}" class="${looks[look]}">${label}</a><!--/email_off-->` }} />
}
