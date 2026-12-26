import type { WorkMedia } from '@/data/work'

interface MediaProps extends WorkMedia { sizes: string, eager?: boolean }

// Files come from assets/originals via ImageMagick: public/img/work/<name>-<w>.{avif,webp}.
export function Media({ name, alt, width, height, widths, sizes, eager = false }: MediaProps) {
  const srcSet = (ext: string) => widths.map(w => `/img/work/${name}-${w}.${ext} ${w}w`).join(', ')
  return (
    <picture>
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
        className="block h-full w-full object-cover object-top"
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
