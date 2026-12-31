import { writeFileSync } from 'node:fs'
import { moved } from '../data/moved.ts'

// Runs after the build for Cloudflare Pages, which reads redirects and headers from these two files.
const rules = moved.map(([from, to]) => `${from.replace(':path*', '*')} ${to.replace(':path*', ':splat')} 301`)
writeFileSync('out/_redirects', rules.join('\n') + '\n')
// These file names change with their content, so a browser can keep them.
writeFileSync('out/_headers', '/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n')
// functions/_middleware.js forwards the other addresses. Code and pictures don't need to pass through it.
writeFileSync('out/_routes.json', JSON.stringify({ version: 1, include: ['/*'], exclude: ['/_next/*', '/img/*'] }) + '\n')
