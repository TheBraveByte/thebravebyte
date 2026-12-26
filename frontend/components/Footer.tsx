'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { nav } from '@/data/site'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const path = usePathname()
  return (
    <footer className="page mt-24">
      <div className="flex flex-wrap items-center justify-between gap-x-10 border-t border-border py-6 text-[15px] text-text-secondary">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {[{ to: '/', label: 'Home' }, ...nav].map(item => (
              <li key={item.to}>
                <Link href={item.to} aria-current={path === item.to ? 'page' : undefined} className="inline-flex min-h-11 items-center hover:text-text">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* The home page ends with the same contact links, so its footer keeps only the menu. */}
        {path !== '/' && <SocialLinks />}
      </div>
    </footer>
  )
}
