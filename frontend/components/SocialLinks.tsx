import { Fragment } from 'react'
import { Mail } from 'lucide-react'
import { address, profiles, SITE } from '@/data/site'
import { OutLink } from './OutLink'

// Cloudflare's email obfuscation rewrites addresses in the HTML, which breaks hydration and the
// link without JS. It skips anything inside email_off comments; JSX can't output comments, so
// the link goes in as raw HTML.
const email = `<!--email_off--><a href="mailto:${address}" class="inline-flex min-h-11 items-center print:min-h-0 wrap-anywhere text-text underline decoration-text-muted underline-offset-[5px] hover:decoration-current">${address}</a><!--/email_off-->`

// The same details on one line, for the top of a printed page.
const bare = (href: string) => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
export function PrintContact() {
  return (
    <p className="hidden text-text print:block">
      <span dangerouslySetInnerHTML={{ __html: email }} />
      {[SITE, ...profiles.slice(0, 2).map(p => p.href)].map(href => <Fragment key={href}> · <a href={href} className="whitespace-nowrap">{bare(href)}</a></Fragment>)}
      {' '}· <span className="whitespace-nowrap">Available for remote roles</span>
    </p>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 ${className}`}>
      <li className="inline-flex min-h-11 items-center gap-1.5">
        <Mail className="h-3.5 w-3.5" aria-hidden />
        <span dangerouslySetInnerHTML={{ __html: email }} />
      </li>
      {profiles.map(p => (
        <li key={p.href} className="inline-flex min-h-11 items-center"><OutLink {...p} className="min-h-11 hover:text-text" /></li>
      ))}
    </ul>
  )
}
