import { /* Commissioner, IBM_Plex_Mono, Schibsted_Grotesk, */ Google_Sans_Flex, Libre_Franklin, Newsreader } from 'next/font/google'

// Each mode has its own typefaces. Only the font of the mode the site opens in is preloaded, so any other
// mode's needs `preload: false`. A browser fetches those when the mode first uses them, or a moment
// earlier, when someone reaches for the switch in the header (warmFonts in lib/design.ts).

// Product. The typeface of antigravity.google, which Google publishes under the SIL Open Font License. Only
// its weight axis: the optical sizes are another 84 KB, and at these sizes nobody could tell (docs/DESIGN.md).
const flex = Google_Sans_Flex({ subsets: ['latin'], variable: '--font-flex', display: 'swap', preload: false })
// Mono
// const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap', preload: false })
// const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap', preload: false })
// Minimalistic
// const commissioner = Commissioner({ subsets: ['latin'], axes: ['FLAR', 'VOLM'], variable: '--font-commissioner', display: 'swap', preload: false })
// Editorial. With its optical sizes: a headline is cut fine, and small text is cut sturdy.
const newsreader = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-newsreader', display: 'swap' })
const franklin = Libre_Franklin({ subsets: ['latin'], variable: '--font-franklin', display: 'swap' })

export const fontVariables = [/* schibsted, plexMono, commissioner, */ flex, newsreader, franklin].map(f => f.variable).join(' ')
