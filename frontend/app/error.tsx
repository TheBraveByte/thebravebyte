'use client'
import { ErrorPage } from '@/components/ErrorPage'

export default function ErrorBoundary() {
  return (
    <>
      <title>Something went wrong | Yusuf Akinleye</title>
      <meta name="robots" content="noindex" />
      <ErrorPage code={500} title="Something went wrong." />
    </>
  )
}
