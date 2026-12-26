import Link from 'next/link'

export function ErrorPage({ code, title }: { code: number, title: string }) {
  return (
    <div className="page pt-12 md:pt-16">
      <p className="font-mono text-[14px] text-text-muted">{code}</p>
      <h1 className="page-title mt-2">{title}</h1>
      <p className="lead mt-4">
        Try the <Link href="/" className="quiet-link">home</Link>, <Link href="/work" className="quiet-link">work</Link> or{' '}
        <Link href="/writing" className="quiet-link">writing</Link> pages.
      </p>
    </div>
  )
}
