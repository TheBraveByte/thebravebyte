import type { NextConfig } from 'next'
import { join } from 'node:path'
import { moved } from './data/moved'

const root = join(import.meta.dirname, '..')
// npm run build:pages writes the site to out/ as plain files, for Cloudflare Pages, which has no Next.js server.
const asFiles = process.env.SITE_OUTPUT === 'files'

export default {
  // No generated agent files in the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
  outputFileTracingRoot: root,
  turbopack: { root },
  // In development the package resolves to its TypeScript source.
  transpilePackages: ['@rixl/ui'],
  outputFileTracingIncludes: { '/writing': ['../stories/*.md'] },
  ...(asFiles
    ? { output: 'export' }
    // The site moved off the studio's domain. Its old address only forwards, so links and CVs already sent still work.
    : { redirects: async () => [
        { source: '/:path*', has: [{ type: 'host' as const, value: 'yusuf.foldlabs.pro' }], destination: 'https://thebravebyte.pages.dev/:path*', permanent: false },
        ...moved.map(([source, destination]) => ({ source, destination, statusCode: 301 })),
      ] }),
} satisfies NextConfig
