'use client'
import { useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { buttonVariants } from '@rixl/ui/button'
import { Moon, Sun } from 'lucide-react'
import { MANY } from '@/data/designs'
import { address, nav } from '@/data/site'
import { atOnce, matchBrowserBars } from '@/lib/design'
import { DesignSwitch } from './DesignSwitch'
import { LogoMark } from './LogoMark'
import { Action } from './ui'

// Raw HTML for the same reason as in SocialLinks: Cloudflare rewrites email links it can see.
// So this is a link with Rixl's button classes rather than an Action.
const email = (look: string) => `<!--email_off--><a href="mailto:${address}" class="${look} btn header-email" aria-label="Email Yusuf"><span>Email</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></a><!--/email_off-->`

const solid = { __html: email(`${buttonVariants({ variant: 'primary' })} btn-solid`) }
// On the home page, where the hero has its own "Email me", so only one button there is solid.
const outlined = { __html: email(`${buttonVariants({ variant: 'outline' })} btn-line`) }

function toggleTheme() {
  let dark = false
  atOnce(() => { dark = document.documentElement.classList.toggle('dark') })
  // Back to what the system has is no choice at all: from then on the page follows the system again.
  const system = matchMedia('(prefers-color-scheme: dark)').matches
  try {
    if (dark === system) localStorage.removeItem('theme')
    else localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch { /* storage is blocked: the choice lasts for this page */ }
  matchBrowserBars()
}

export function Header() {
  const path = usePathname()
  const current = (to: string) => path === to ? 'page' : path.startsWith(`${to}/`) ? 'true' : undefined
  useEffect(matchBrowserBars, [path])
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)')
    system.addEventListener('change', matchBrowserBars)
    return () => system.removeEventListener('change', matchBrowserBars)
  }, [])
  return (
    <header className="top">
      <div className="bar">
        <div className="bar-in">
          <Link href="/" className="brand" aria-label="Yusuf Akinleye, home"><LogoMark /><span className="brand-name">Yusuf Akinleye</span></Link>
          <nav aria-label="Main" className="site-nav">
            {nav.map(item => <Link key={item.to} href={item.to} aria-current={current(item.to)}><span>{item.label}</span></Link>)}
          </nav>
          {MANY && <DesignSwitch />}
          {/* Both states are in the page and CSS shows one, so the label is right before the app starts. */}
          <Action variant="ghost" className="theme" onClick={toggleTheme}>
            <span className="when-dark"><Sun aria-hidden /><span className="sr-only">Switch to light theme</span></span>
            <span className="when-light"><Moon aria-hidden /><span className="sr-only">Switch to dark theme</span></span>
          </Action>
          <span className="email-slot" dangerouslySetInnerHTML={path === '/' ? outlined : solid} />
        </div>
      </div>
    </header>
  )
}
