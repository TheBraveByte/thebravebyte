// The site shows one design, Editorial. The other three are finished, and commented out here, in
// app/globals.css and in app/fonts.ts. Every page is built once, and a mode is a stylesheet
// (app/designs/<id>.css) that fills the same tokens and lays out the same parts. The words, the pages and
// the links are the same in all of them.
//
// With more than one, the opening screen and the switch in the header come back by themselves (docs/DESIGN.md).
export type Design = 'mono' | 'minimal' | 'product' | 'editorial'

export const designs: readonly { id: Design, label: string, about: string }[] = [
  // { id: 'mono', label: 'Mono', about: 'Black, white and hairlines' },
  // { id: 'minimal', label: 'Minimalistic', about: 'One thing at a time' },
  // { id: 'product', label: 'Product', about: 'Cards and company colors' },
  { id: 'editorial', label: 'Editorial', about: 'Set like a magazine' },
]

// Product when it is shown, and otherwise the first one that is.
export const DEFAULT_DESIGN: Design = designs.find(d => d.id === 'product')?.id ?? designs[0]!.id

export const MANY = designs.length > 1

// Editorial opens with a film that ends in the years of every role. The others open with the headline and the demo,
// and have Experience further down. Only what a shown mode needs is in the page.
export const FILM = designs.some(d => d.id === 'editorial')
export const OTHERS = designs.some(d => d.id !== 'editorial')
