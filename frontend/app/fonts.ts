import { Instrument_Sans } from 'next/font/google'
// Switched off with their modes (data/designs.ts).
// import { Commissioner, IBM_Plex_Mono, Libre_Franklin, Piazzolla, Schibsted_Grotesk } from 'next/font/google'

// Each mode has its own typefaces. Only the fonts of the mode the site opens in are preloaded; any
// other mode's needs `preload: false`. A browser fetches those when the mode first uses them, or a
// moment earlier, when someone reaches for the switcher (warmFonts in lib/design.ts).

// Product
const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' })
// Mono
// const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap' })
// const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap' })
// Minimalistic
// const commissioner = Commissioner({ subsets: ['latin'], axes: ['FLAR', 'VOLM'], variable: '--font-commissioner', display: 'swap', preload: false })
// Editorial. Its stand-in while loading is cut to size by hand (app/designs/editorial.css).
// const piazzolla = Piazzolla({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-piazzolla', display: 'swap', preload: false, adjustFontFallback: false })
// const franklin = Libre_Franklin({ subsets: ['latin'], variable: '--font-franklin', display: 'swap', preload: false })

export const fontVariables = instrument.variable
// export const fontVariables = [instrument, schibsted, plexMono, commissioner, piazzolla, franklin].map(f => f.variable).join(' ')
