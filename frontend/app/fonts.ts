import { Commissioner, Google_Sans_Flex, IBM_Plex_Mono, Libre_Franklin, Piazzolla, Schibsted_Grotesk } from 'next/font/google'

// Each mode has its own typefaces. Only the font of the mode the site opens in is preloaded, so any other
// mode's needs `preload: false`. A browser fetches those when the mode first uses them, or a moment
// earlier, when someone reaches for the switch in the header (warmFonts in lib/design.ts).

// Product. The typeface of antigravity.google, which Google publishes under the SIL Open Font License. Only
// its weight axis: the optical sizes are another 84 KB, and at these sizes nobody could tell (docs/DESIGN.md).
const flex = Google_Sans_Flex({ subsets: ['latin'], variable: '--font-flex', display: 'swap' })
// Mono
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap', preload: false })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap', preload: false })
// Minimalistic
const commissioner = Commissioner({ subsets: ['latin'], axes: ['FLAR', 'VOLM'], variable: '--font-commissioner', display: 'swap', preload: false })
// Editorial. Its stand-in while loading is cut to size by hand (app/designs/editorial.css).
const piazzolla = Piazzolla({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-piazzolla', display: 'swap', preload: false, adjustFontFallback: false })
const franklin = Libre_Franklin({ subsets: ['latin'], variable: '--font-franklin', display: 'swap', preload: false })

export const fontVariables = [flex, schibsted, plexMono, commissioner, piazzolla, franklin].map(f => f.variable).join(' ')
