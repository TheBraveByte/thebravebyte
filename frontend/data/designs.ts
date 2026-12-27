// The four modes a visitor can choose from. Every page is built once, and a mode is a stylesheet
// (app/designs/<id>.css) that fills the same tokens and lays out the same parts. The words, the pages and
// the links are the same in all of them.
//
// To show fewer, comment out a line here and its lines in app/globals.css and app/fonts.ts. With one left,
// the opening screen and the switch in the header go away by themselves (docs/DESIGN.md).
export type Design = 'mono' | 'minimal' | 'product' | 'editorial'

export const designs: readonly { id: Design, label: string, about: string }[] = [
  { id: 'mono', label: 'Mono', about: 'Black, white and hairlines' },
  { id: 'minimal', label: 'Minimalistic', about: 'One thing at a time' },
  { id: 'product', label: 'Product', about: 'Cards and company colors' },
  { id: 'editorial', label: 'Editorial', about: 'Set like a newspaper' },
]

// Product tells the most at a glance: each company has its colour, and each piece of work its drawing.
export const DEFAULT_DESIGN: Design = designs.find(d => d.id === 'product')?.id ?? designs[0]!.id

export const MANY = designs.length > 1
