import type { ReactNode } from 'react'

// Every drawing and demo sits in one of these, so each design can frame, number and caption them all
// the same way. The caption says what the drawing is, and says so when it is a simulation.
// `first` marks the one drawing a page leads with.
export function Figure({ children, caption, className = '', first = false }: { children: ReactNode, caption?: ReactNode, className?: string, first?: boolean }) {
  return (
    <figure className={`fig ${className}`}>
      <div className={first ? 'fig-body opposite' : 'fig-body'}>{children}</div>
      {caption && <figcaption className="fig-cap">{caption}</figcaption>}
    </figure>
  )
}
