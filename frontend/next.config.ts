import type { NextConfig } from 'next'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const HASHNODE = 'https://ayaacodes.hashnode.dev'

// Old URLs from the previous site. The first match wins, so /article/:path* stays last.
const moved: [from: string, to: string][] = [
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

export default {
  // No generated agent files in the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
  outputFileTracingRoot: root,
  turbopack: { root },
  // In development the package resolves to its TypeScript source.
  transpilePackages: ['@rixl/ui'],
  outputFileTracingIncludes: { '/writing': ['../stories/*.md'] },
  redirects: async () => moved.map(([source, destination]) => ({ source, destination, statusCode: 301 })),
} satisfies NextConfig
