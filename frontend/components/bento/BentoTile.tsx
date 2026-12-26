import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui'
import { BentoCell } from './BentoGrid'
import s from './BentoTile.module.css'

export type BentoTileProps = {
  area?: string
  kicker: string
  title: string
  text?: string
  to?: string
  kinds?: string[]
  accent?: 'busha' | 'rixl' | 'venture' | 'client' | 'independent' | 'studio' | 'writing' | 'ai'
  /** stack: copy above the visual. rise: visual above the copy. split: side by side when wide. */
  layout?: 'stack' | 'rise' | 'split'
  id?: string
  headingLevel?: 2 | 3 | 4
  children?: ReactNode
}

export function BentoTile({ area, kicker, title, text, to, kinds = [], accent = 'independent', layout = 'stack', id, headingLevel = 3, children }: BentoTileProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <BentoCell kinds={kinds} id={id} area={area}>
      <Card
        variant="outline" role="article" data-layout={layout} data-link={to ? '' : undefined}
        className={s.tile} style={{ '--tile': `var(--accent-${accent})` } as CSSProperties}
      >
        <div className={s.copy}>
          <p className={s.kicker}>{kicker}</p>
          <Heading className={s.title}>{to ? <Link href={to} className={s.cover}>{title}</Link> : title}</Heading>
          {text && <p className={s.text}>{text}</p>}
        </div>
        {children && <div className={s.visual}>{children}</div>}
        {to && <ArrowRight className={s.go} aria-hidden="true" />}
      </Card>
    </BentoCell>
  )
}
