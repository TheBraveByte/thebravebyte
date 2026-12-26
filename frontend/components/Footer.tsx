'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { nav } from '@/data/site'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const path = usePathname()
  return (
    <footer className="foot">
      <div className="page foot-in">
        <nav aria-label="Footer">
          <ul>
            {[{ to: '/', label: 'Home' }, ...nav].map(item => (
              <li key={item.to}><Link href={item.to} aria-current={path === item.to ? 'page' : undefined}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        {/* Home and About end with the same contact links, so there the footer keeps only the menu. */}
        {path !== '/' && path !== '/about' && <SocialLinks />}
      </div>
    </footer>
  )
}
