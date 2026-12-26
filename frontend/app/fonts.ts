import { Commissioner, IBM_Plex_Mono, Instrument_Sans, Libre_Franklin, Piazzolla, Schibsted_Grotesk } from 'next/font/google'

// Each mode has its own typefaces. Only the default mode's are preloaded. A browser fetches the
// rest when a mode first uses them, or a moment earlier, when someone reaches for the switcher
// (warmFonts in lib/design.ts).

// Mono
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap' })
// Minimalistic
const commissioner = Commissioner({ subsets: ['latin'], axes: ['FLAR', 'VOLM'], variable: '--font-commissioner', display: 'swap', preload: false })
// Product
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap', preload: false })
// Editorial. Its stand-in while loading is cut to size by hand (app/designs/editorial.css).
const piazzolla = Piazzolla({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-piazzolla', display: 'swap', preload: false, adjustFontFallback: false })
const franklin = Libre_Franklin({ subsets: ['latin'], variable: '--font-franklin', display: 'swap', preload: false })

export const fontVariables = [schibsted, plexMono, commissioner, instrument, piazzolla, franklin].map(f => f.variable).join(' ')
