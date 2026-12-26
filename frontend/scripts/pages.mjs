import { writeFileSync } from 'node:fs'
import { moved } from '../data/moved.ts'

// Runs after the build for Cloudflare Pages, which reads redirects and headers from these two files.
const rules = moved.map(([from, to]) => `${from.replace(':path*', '*')} ${to.replace(':path*', ':splat')} 301`)
writeFileSync('out/_redirects', rules.join('\n') + '\n')
// These file names change with their content, so a browser can keep them.
writeFileSync('out/_headers', '/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n')
