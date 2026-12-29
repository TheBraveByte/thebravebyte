// One place for the navigation, profile links and identity. The header, footer, contact links
// and structured data all read from here.
export const nav = [
  { to: '/work', label: 'Work' },
  { to: '/writing', label: 'Writing' },
  { to: '/about', label: 'About' },
]

export const profiles = [
  { label: 'GitHub', href: 'https://github.com/TheBraveByte' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yusuf-akinleye-bb35981b4/' },
  { label: 'Hashnode', href: 'https://ayaacodes.hashnode.dev' },
]

export const address = 'ayaaakinleye@gmail.com'

export const SITE = 'https://yusuf.foldlabs.pro'

export const FOLDLABS = 'https://foldlabs.pro'
export const SKILLS = 'https://github.com/TheBraveByte/skills'

/** The résumé I send, set in LaTeX, without the phone number. Its source isn't in this repository. */
export const CV = '/yusuf-akinleye-cv.pdf'

// Search results, share cards and structured data. It opens with the home page's headline.
export const summary = 'Yusuf Akinleye builds backends that know what to do when things go wrong: business verification at Busha, video encoding and billing at Rixl, mostly in Go.'
