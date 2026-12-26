// The site is shown in one mode: Product. Every page is built once, and a mode is a stylesheet
// (app/designs/<id>.css) that fills the same tokens and lays out the same parts.
//
// The other three are switched off, not deleted. docs/DESIGN.md lists the lines to uncomment to bring
// one back, or to bring back the opening screen and the switcher that let a visitor choose.
export type Design = 'mono' | 'minimal' | 'product' | 'editorial'

export const designs: readonly { id: Design, label: string, about: string }[] = [
  // { id: 'mono', label: 'Mono', about: 'Black, white and hairlines' },
  // { id: 'minimal', label: 'Minimalistic', about: 'One thing at a time' },
  { id: 'product', label: 'Product', about: 'Cards and project colours' },
  // { id: 'editorial', label: 'Editorial', about: 'Set like a newspaper' },
]

export const DEFAULT_DESIGN: Design = 'product'
