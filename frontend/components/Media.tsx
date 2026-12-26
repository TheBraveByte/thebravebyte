import type { WorkMedia } from '@/data/work'

// Files come from assets/originals via ImageMagick: public/img/work/<name>-<w>.{avif,webp}.
interface MediaProps {
  name: string
  alt: string
  width: number
  height: number
  widths?: number[]
  sizes?: string
  eager?: boolean
  position?: string
  className?: string
}

export function Media({ name, alt, width, height, widths = [800, 1400], sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, position = 'object-top', className }: MediaProps) {
  const srcSet = (ext: string) => widths.map(w => `/img/work/${name}-${w}.${ext} ${w}w`).join(', ')
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        sizes={sizes}
        srcSet={srcSet('webp')}
        src={`/img/work/${name}-${widths.at(-1)}.webp`}
        alt={alt}
        width={width}
        height={height}
        className={`block h-full w-full object-cover ${position}`}
      />
    </picture>
  )
}

export interface Themed { light: WorkMedia, dark: WorkMedia }

// Two versions of a screenshot; the theme decides which one shows.
export function ThemedMedia({ light, dark, sizes }: Themed & { sizes: string }) {
  return (
    <>
      <span className="shot-light"><Media {...light} sizes={sizes} /></span>
      <span className="shot-dark"><Media {...dark} sizes={sizes} /></span>
    </>
  )
}
