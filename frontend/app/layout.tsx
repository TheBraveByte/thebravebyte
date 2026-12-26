import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { IBM_Plex_Mono, Schibsted_Grotesk } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Reveal } from '@/components/Reveal'
import { SITE } from '@/lib/seo'
import './globals.css'

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Yusuf Akinleye',
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/favicon.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
}
export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f8f8f9' }, { media: '(prefers-color-scheme: dark)', color: '#121214' }],
}

// Before first paint: set the theme, and opt in to scroll reveals unless the visitor asked for
// less motion. If the app has not started within 1.5s, show everything. The theme follows the
// system, live, until the visitor picks one. Paper is always light.
const boot = `(function(d,m){function stored(){try{return localStorage.getItem('theme')}catch(e){}}function apply(){var t=stored();d.classList.toggle('dark',t?t==='dark':m.matches)}apply();m.addEventListener('change',apply);addEventListener('beforeprint',function(){d.classList.remove('dark')});addEventListener('afterprint',apply);if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;d.classList.add('js-reveal');setTimeout(function(){if(!window.__reveal)d.classList.remove('js-reveal')},1500)})(document.documentElement,matchMedia('(prefers-color-scheme: dark)'))`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="alternate" type="application/rss+xml" title="Yusuf Akinleye on Hashnode" href="https://ayaacodes.hashnode.dev/rss.xml" />
      </head>
      <body>
        <div className="flex min-h-[100dvh] flex-col">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-bg focus:px-3 focus:py-2 focus:text-sm">Skip to content</a>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </div>
        <Reveal />
      </body>
    </html>
  )
}
