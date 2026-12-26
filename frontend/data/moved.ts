const HASHNODE = 'https://ayaacodes.hashnode.dev'

// Old URLs from the previous site. The first match wins, so /article/:path* stays last.
// next.config.ts gives this list to Vercel, scripts/pages.mjs writes it out for Cloudflare Pages.
export const moved: [from: string, to: string][] = [
  ['/blog', '/writing'],
  ['/cv', '/about'],
  ['/process', '/work'],
  // Companies live under /work, one page each.
  ['/company', '/work'],
  ['/company/:path*', '/work/:path*'],
  ['/article/river-postgres-video-pipeline', `${HASHNODE}/river-postgres-video-pipeline`],
  ['/writing/river-postgres-video-pipeline', `${HASHNODE}/river-postgres-video-pipeline`],
  ['/article/simple-telegram-bot', `${HASHNODE}/simple-telegram-bot`],
  ['/writing/simple-telegram-bot', `${HASHNODE}/simple-telegram-bot`],
  // Replaced: it described a queue design that never merged.
  ['/writing/explicit-work-not-polling', '/writing/one-range-one-retry'],
  ['/article/:path*', '/writing'],
]
