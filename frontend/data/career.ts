import type { WorkLink } from './work'

// Every role, one source for the home page, the About page, the project pages and the structured data. The
// months come from commits and documents. An entry says what the company is, what I was there and what I did,
// and leaves out what can't be shown, so a role can be a single line.
export interface Role {
  org: string
  what?: string // the company or the product, in a few words
  title: string
  terms?: string // the kind of engagement, where it was something else than a job
  from: number
  to: number | null
  /** The months, as [first, last], for the timeline. Without them only the years are known, and the bar is hollow. */
  spans?: [start: string, end: string | null][]
  about?: string // the dates in words, where the months are only about right
  work?: string // what I worked on, in one line
  result?: string // what the work changed, in one sentence that the code or a public page can show
  did?: string[] // one or two sentences, and only what I did myself
  link?: WorkLink // where to see it, for a role without a project page
}

export const roles: Role[] = [
  {
    org: 'Busha', what: 'A Nigerian exchange for digital assets', title: 'Backend engineer',
    from: 2026, to: null, spans: [['2026-06', null]],
    work: 'Business verification and staff tools',
    result: 'A verified business can replace a document and stay verified.',
    did: ['I built the document history behind that. The notice about each review is saved with the decision, so if the email fails it is tried again.'],
  },
  {
    org: 'Rixl', what: 'A video and media platform that other products build on', title: 'Software engineer, backend', terms: 'contract',
    from: 2025, to: null, spans: [['2025-05', null]],
    work: 'Video encoding, billing, analytics and SDKs',
    result: 'A crash costs one short range of a video, not the whole encode.',
    did: [
      'I built the step that cuts a video into ranges. In a test, a film of 2 hours 35 minutes kept all 222,877 frames. I also wrote most of the billing and the analytics service, and started all 8 SDKs.',
      'With a teammate I moved the core services to gRPC, and made the first gRPC commits in all 6.',
    ],
  },
  {
    org: 'foldlab', what: 'My own studio for products, brands and websites', title: 'Founder',
    from: 2026, to: null, spans: [['2026-09', null]],
    work: 'Product design, brands and websites',
    did: ['I design products there and write the code.'],
    link: { label: 'foldlabs.pro', href: 'https://foldlabs.pro' },
  },
  {
    org: 'Eazyfit', what: 'A marketplace in Nigeria for outfits made to order', title: 'Co-founder and principal backend engineer',
    from: 2025, to: 2026, spans: [['2025-06', '2026-08']],
    work: 'Payments, payouts and body measurements',
    result: 'Stylists get 70 percent up front to make each outfit, through a payout system I wrote.',
    did: [
      'The rest follows when the order is completed. I also wrote most of the backend around it: requests, offers, orders, chat and payments.',
      'Most of the engine that estimates body measurements from photos is mine too.',
    ],
  },
  {
    org: 'Paymax', what: 'Many daily services in one app, from transport and health to payments', title: 'Backend engineer', terms: 'part-time',
    from: 2025, to: 2026, spans: [['2025-01', '2026-04'], ['2026-10', '2026-10']],
    work: 'Transport, health, voting and payments',
    result: 'Delivery moved into the main application, with 3 fewer systems to run.',
    did: [
      'I carried out that move, and built most of the transport, medical, elections, groups and restaurant parts of the first app.',
      'In October 2026 I came back for a month to work on payments in its new app.',
    ],
  },
  {
    org: 'Volomn', what: 'A software studio. In 2024 its product, Wayg, sold gift cards', title: 'Backend engineer', terms: 'contract',
    from: 2024, to: 2024, spans: [['2024-08', '2024-10']], about: 'About 3 months in 2024',
    work: 'The backend of Wayg, in Go',
    did: ['I worked on the backend of Wayg, in Go. People bought a gift card and sent it to someone, who redeemed it at the shop.'],
  },
  {
    org: 'NHIA complaints app', what: 'A phone app for complaints about health insurance. NHIA is Nigeria’s National Health Insurance Authority', title: 'Software engineer', terms: 'contract',
    from: 2023, to: 2024, spans: [['2023-10', '2024-06']],
    work: 'The server behind the app',
    result: 'I built the whole server, in Go.',
    did: [
      'It has sign-in, complaints with a reference number, status updates, and statistics for each state.',
      '2 colleagues built the phone app.',
    ],
  },
  {
    org: 'SQE.io', what: 'A small security company in the United States', title: 'Python developer', terms: 'part-time',
    from: 2023, to: 2024, spans: [['2023-09', '2024-12']],
    work: 'Neural network experiments, blockchain data',
    did: [
      'I trained small experimental PyTorch networks to compare signals and turn text into vectors, and wrote most of a module that reads blockchain test networks.',
    ],
  },
  {
    org: 'Earthly', what: 'A build tool for developers, with a blog of tutorials', title: 'Contributing writer',
    from: 2023, to: 2023, spans: [['2023-06', '2023-08']],
    work: 'A tutorial on concurrency in Go',
    did: ['I wrote a tutorial on sending email concurrently in Go. Earthly’s editors reviewed it and published it in August 2023.'],
    link: { label: 'Read the tutorial', href: 'https://earthly.dev/blog/mail-server-API-goroutines-gmail/' },
  },
  {
    org: '1go Technologies', what: 'A bus service for students at the University of Ilorin', title: 'Founding software engineer',
    from: 2022, to: 2024, spans: [['2022-11', '2023-09'], ['2024-11', '2024-11']],
    work: 'Bookings, seats and payments for buses',
    result: 'A booking waits for a saved payment.',
    did: [
      'I wrote the API behind its booking site, in Go, and moved payment tracking from memory into the database.',
      'Before that I wrote most of the server code for Travas, a marketplace for tours. In November 2024 I came back for a day to repair the seat count.',
    ],
  },
  { org: 'Fiverr', title: 'Python freelancer', from: 2019, to: 2021 },
]

/** Contract work that isn't backend engineering, so it stands beside the roles and not among them. It says
 *  contract, and leaves out clients, projects, tasks, tools and rates. */
export const training = [
  {
    org: 'Mercor', title: 'AI trainer', terms: 'contract', when: 'Since August 2026',
    did: 'I rate AI answers against written criteria and write training material. One contract was on backend engineering.',
  },
  {
    org: 'Turing', title: 'Software engineer', terms: 'contract', when: 'September to October 2026',
    did: 'I built backend tasks in Python that test AI models.',
  },
]

export const praise = { words: 'You’ve been doing great work.', from: 'A colleague at Rixl, in a message in May 2026' }

export const talk = { event: 'The Connected Enterprise 2027', host: 'Fernwood Systems', when: '17 December 2026', href: 'https://ai-business-2027.vercel.app' }

/** "2025 to 2026", for a list. */
export const when = (r: Role) =>
  r.to === null ? `${r.from} to now` : r.from === r.to ? `${r.from}` : `${r.from} to ${r.to}`

const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const month = (m: string) => names[Number(m.slice(5)) - 1]!
const full = (m: string) => `${month(m)}\u00a0${m.slice(0, 4)}` // never on two lines

/** "June 2025 to August 2026", or as much as is known. */
export const dates = (r: Role) => r.about ?? r.spans?.map(([a, b]) =>
  b === null ? `Since ${full(a)}` : a === b ? full(a) : `${a.slice(0, 4) === b.slice(0, 4) ? month(a) : full(a)} to ${full(b)}`,
).join(', then ') ?? when(r)

export const roleAt = (org: string) => roles.find(r => r.org === org)
