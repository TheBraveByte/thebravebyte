// Articles live on Hashnode; the site lists them and links out. Hashnode's GraphQL API
// needs a paid plan since May 2026, so the list comes from the blog's public RSS feed.

export const HASHNODE_BLOG = 'https://ayaacodes.hashnode.dev'

export interface Article { title: string, date: string, href: string }

const decode = (s: string) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, '\'')
  .replace(/&amp;/g, '&')
  .trim()

const tag = (item: string, name: string) => decode(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? '')

// Hashnode sends straight quotes; the rest of the site has typographic ones.
const curl = (s: string) => s
  .replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”')
  .replace(/(^|[\s(])'/g, '$1‘').replace(/'/g, '’')

// An item with an unreadable date is skipped; it must not take the whole list down.
const isoDate = (s: string) => Number.isNaN(Date.parse(s)) ? '' : new Date(s).toISOString()

export function parseFeed(xml: string): Article[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item = '']) => ({
    title: curl(tag(item, 'title')),
    date: isoDate(tag(item, 'pubDate')),
    href: tag(item, 'link'),
  })).filter(a => a.title && a.date && a.href.startsWith(HASHNODE_BLOG))
}
