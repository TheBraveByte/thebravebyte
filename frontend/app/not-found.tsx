import type { Metadata } from 'next'
import { ErrorPage } from '@/components/ErrorPage'

// Next adds the noindex tag to every 404 itself.
export const metadata: Metadata = { title: 'Not found | Yusuf Akinleye' }

export default function NotFound() {
  return <ErrorPage code={404} title="This page isn’t here." />
}
