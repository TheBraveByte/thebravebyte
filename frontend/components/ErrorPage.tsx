import Link from 'next/link'
import { Dot } from './Dot'
import { Track } from './Track'

export function ErrorPage({ code, title }: { code: number, title: string }) {
  return (
    <div className="page">
      <header className="page-head">
        <p className="label">{code}</p>
        <h1 className="page-title">{title.replace(/\.$/, '')}<Dot /></h1>
        <p className="intro">
          Try the <Link href="/" className="quiet-link">home</Link>, <Link href="/work" className="quiet-link">work</Link> or{' '}
          <Link href="/writing" className="quiet-link">writing</Link> pages.
        </p>
        {code === 404 && (
          <div className="mt-8 max-w-[40rem]" data-reveal>
            <Track path={['your link', 'look it up', 'the page']} way="nothing at this address" end="stop" name="looking up this page" />
          </div>
        )}
      </header>
    </div>
  )
}
