import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
// Switched off with the other modes (data/designs.ts).
// import { Intro } from '@/components/intro/Intro'
import { Reveal } from '@/components/Reveal'
import { DEFAULT_DESIGN } from '@/data/designs'
import { boot } from '@/lib/boot'
import { SITE } from '@/lib/seo'
import { fontVariables } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Yusuf Akinleye',
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/favicon.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
}
export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f2f3f6' }, { media: '(prefers-color-scheme: dark)', color: '#0b0d12' }],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-design={DEFAULT_DESIGN} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="alternate" type="application/rss+xml" title="Yusuf Akinleye on Hashnode" href="https://ayaacodes.hashnode.dev/rss.xml" />
      </head>
      <body>
        <div className="shell">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-50 focus:rounded-md focus:bg-bg focus:px-3 focus:py-2 focus:text-sm">Skip to content</a>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
        {/* The opening screen, switched off: <Intro /> */}
        <Reveal />
      </body>
    </html>
  )
}