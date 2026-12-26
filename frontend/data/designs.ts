// The four presentation modes, in the order the opening screen and the switcher show them. Every page is
// built once; a mode is a stylesheet (app/designs/<id>.css) that fills the same tokens and lays out the
// same parts. See docs/DESIGN.md for how to add or remove one.
export const designs = [
  { id: 'mono', label: 'Mono', about: 'Black, white and hairlines' },
  { id: 'minimal', label: 'Minimalistic', about: 'One thing at a time' },
  { id: 'product', label: 'Product', about: 'Cards and project colours' },
  { id: 'editorial', label: 'Editorial', about: 'Set like a newspaper' },
] as const

export type Design = (typeof designs)[number]['id']

/** The mode that did best in the evaluation (docs/DESIGN.md). Its fonts are the ones preloaded in app/fonts.ts. */
export const DEFAULT_DESIGN: Design = 'mono'
