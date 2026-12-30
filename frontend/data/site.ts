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

export const SITE = 'https://thebravebyte.pages.dev'

export const FOLDLABS = 'https://foldlabs.pro'
const SKILLS = 'https://github.com/TheBraveByte/skills/blob/main'
/** One skill to read, and the page that shows how they follow each other. The repository's front page explains less. */
export const PLAN_FIRST = `${SKILLS}/planning/plan-first/SKILL.md`
export const SKILLS_FLOW = `${SKILLS}/docs/workflow.md`

/** The résumé I send, set in LaTeX, without the phone number. Its source isn't in this repository. */
export const CV = '/yusuf-akinleye-cv.pdf'

// Search results, share cards and structured data. It opens with the home page's headline.
export const summary = 'Yusuf Akinleye builds backends that know what to do when things go wrong: business verification at Busha, video encoding and billing at Rixl, mostly in Go.'
