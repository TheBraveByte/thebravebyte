
// The site opens in Editorial, and the switch in the header offers Product. The other two are finished, and commented
// out here, in app/globals.css and in app/fonts.ts. Every page is built once, and a mode is a stylesheet
// (app/designs/<id>.css) that fills the same tokens and lays out the same parts. The words, the pages and
// the links are the same in all of them.
export type Design = 'mono' | 'minimal' | 'product' | 'editorial'

export const designs: readonly { id: Design, label: string, about: string }[] = [
  { id: 'editorial', label: 'Editorial', about: 'Set like a magazine' },
  { id: 'product', label: 'Product', about: 'Cards and company colors' },
  // { id: 'mono', label: 'Mono', about: 'Black, white and hairlines' },
  // { id: 'minimal', label: 'Minimalistic', about: 'One thing at a time' },
]

// The first one is what a visitor gets who hasn't chosen.
export const DEFAULT_DESIGN: Design = designs[0]!.id

export const MANY = designs.length > 1
// From 3 on, the opening screen (components/intro) asks a first visitor to choose. With 2, the switch is enough.
export const ASK = designs.length > 2

// Editorial opens with a film that ends in the years of every role, and Product with a T-shirt that wears the work.
// The others open with the headline and the demo. Only what a shown mode needs is in the page.
const shows = (...ids: Design[]) => designs.some(d => ids.includes(d.id))
export const FILM = shows('editorial')
export const SHIRT = shows('product')
export const OPENING = shows('mono', 'minimal')
export const OTHERS = SHIRT || OPENING
