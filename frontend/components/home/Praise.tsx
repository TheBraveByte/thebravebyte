import { praise } from '@/data/career'

/** What a colleague wrote, in their words, before the ways to reach me. */
export function Praise() {
  return (
    <figure className="sec praise">
      <blockquote><p>“{praise.words}”</p></blockquote>
      <figcaption className="label">{praise.from}</figcaption>
    </figure>
  )
}
