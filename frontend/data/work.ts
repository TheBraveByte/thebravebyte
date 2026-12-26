// The only source for work entries: the home page, /work, each project page, the sitemap and
// structured data all read it. Every statement was checked against merged code
// (docs/portfolio-audit.md). Add nothing that can't be shown the same way. See docs/voice.md.

export interface WorkLink { label: string, href: string }
export interface WorkMedia { name: string, alt: string, width: number, height: number, widths: number[] }
/** The failure as a line of three stops. It goes wrong at the second; `way` is what happens then, and `ends` means it goes no further. */
export interface Track { path: [string, string, string], way: string, ends?: boolean }
export interface Risk { when: string, then: string, track?: Track }

export interface WorkItem {
  slug: string
  name: string
  kind: 'company' | 'independent'
  accent: 'busha' | 'rixl' | 'venture' | 'independent' | 'ai'
  headline: string // what I worked on, in a few words: tile text and page title
  what: string // one sentence: what it is
  myRole: string // one or two sentences: my part in it
  role: string
  context: string
  years: string
  duration?: string
  status?: string
  did: string[] // one piece of work per line, most important first
  risks: Risk[] // when this goes wrong, what the system does
  stack: string
  links: WorkLink[]
  note?: string
  media?: WorkMedia
  diagram?: 'pipeline'
  shot?: WorkMedia // a real screen for the home page, with a dark twin and an enlarged version
  shotDark?: WorkMedia
  shotFull?: WorkMedia
  shotFullDark?: WorkMedia
}

// Private client work. Named by what it does, never by client or product name, and never
// given a project page.
export interface ClientWork { what: string, text: string, role: string, years: string }
export const clientWork: ClientWork[] = [
  { what: 'Multi-tenant attendance and access-card platform', text: 'Each organization manages its own people, access cards and check-ins.', role: 'Lead backend engineer', years: '2025 to 2026' },
  { what: 'WhatsApp commerce assistant', text: 'Helps small vendors sell on WhatsApp by matching customers\' messages, photos and voice notes to products.', role: 'Lead engineer', years: '2026' },
  { what: 'Crypto arbitrage platform', text: 'Compares prices across exchanges, takes off fees and slippage, then alerts the user or places the trade.', role: 'Backend engineer', years: '2025 to 2026' },
  { what: 'Anti-money-laundering and compliance platform', text: 'Transaction monitoring, sanctions screening and case management.', role: 'Backend engineer', years: '2025 to 2026' },
  { what: 'Parcel delivery platform', text: 'The backend for a local parcel service.', role: 'Backend engineer', years: '2026 to now' },
]

export const work: WorkItem[] = [
  {
    slug: 'busha',
    name: 'Busha',
    kind: 'company',
    accent: 'busha',
    headline: 'Business verification, stocks and staff tools',
    what: 'A Nigerian exchange for digital assets, with stocks, savings and payments in the same app.',
    myRole: 'I work on the systems behind it: business verification, stocks, and the tools staff use for both.',
    role: 'Backend engineer',
    context: 'Employer',
    years: '2026 to now',
    did: [
      'Document review for business verification. A verified business can replace a document, and each version keeps its own status.',
      'ID checks for business owners, with an email to the business when an ID is about to expire.',
      'Stocks in the staff platform: the catalogue, customer holdings and transactions.',
      'Staff audit logs for each business, behind their own permission.',
      'Review notes where staff can tag and notify each other.',
    ],
    risks: [
      { when: 'the email about a review decision fails to send', then: 'it is tried again, because the notice was saved with the decision.', track: { path: ['decision saved', 'send email', 'delivered'], way: 'try again' } },
      { when: 'old records have to be converted while people are still using them', then: 'the conversion can run again safely, and leaves alone anything a person has changed since.', track: { path: ['read a record', 'convert it', 'next record'], way: 'changed by a person: leave it' } },
    ],
    stack: 'Go, PostgreSQL',
    links: [{ label: 'busha.io', href: 'https://busha.io' }],
  },
  {
    slug: 'rixl',
    name: 'Rixl',
    kind: 'company',
    accent: 'rixl',
    headline: 'Video encoding, billing and authentication',
    what: 'A video and media platform that other products build on.',
    myRole: 'I work across its backend and am the largest contributor to the core API, auth, gateway and analytics services.',
    role: 'Software engineer, backend',
    context: 'Contract',
    years: '2025 to now',
    did: [
      'Distributed video encoding: split a video into short ranges, encode them on many workers, and join the result.',
      'The Postgres queue behind it, which hands a crashed worker\'s range to another worker.',
      'Billing: checkout, subscriptions, usage meters, invoices and plan quotas.',
      'Passkey sign-in, authorization policies, and the authentication services use to call each other.',
      'The move of the core services to gRPC, and the first version of all eight SDKs.',
      'Resumable uploads in the Go SDK.',
    ],
    risks: [
      { when: 'a worker dies while encoding', then: 'only its short range is encoded again, by another worker.', track: { path: ['split', 'encode', 'join'], way: 'another worker' } },
      { when: 'the process stops while handling a Stripe event', then: 'the event and its job were saved in one transaction, so neither exists without the other.', track: { path: ['event arrives', 'save event and job', 'run job'], way: 'neither is saved', ends: true } },
      { when: 'one dashboard query gets expensive', then: 'it hits a work limit and a deadline, in a service separate from the core API.', track: { path: ['query', 'run it', 'result'], way: 'stopped at its limit', ends: true } },
    ],
    stack: 'Go, gRPC, PostgreSQL, River, ClickHouse, FFmpeg',
    links: [
      { label: 'Go SDK', href: 'https://github.com/rixlhq/rixl-go' },
      { label: 'API docs', href: 'https://developers.rixl.com/home' },
    ],
    media: { name: 'rixl', alt: 'The Rixl documentation home page', width: 2000, height: 1344, widths: [800, 1400, 2000] },
    note: 'one-range-one-retry',
  },
  {
    slug: 'eazyfit',
    name: 'Eazyfit',
    kind: 'company',
    accent: 'venture',
    headline: 'Escrow payouts and body measurement from photos',
    what: 'A marketplace where people in Nigeria order custom outfits from verified stylists.',
    myRole: 'I wrote most of the main API, almost all of the payment code, and the measurement engine.',
    role: 'Principal backend engineer',
    context: 'Startup',
    years: '2025 to 2026',
    duration: '14 months',
    status: 'On Google Play',
    did: [
      'Escrow payouts in two stages: 70 percent to the stylist on acceptance, 30 percent on delivery.',
      'The service that releases those payouts, with its tests and deploy workflow.',
      'A measurement engine that takes front, side and back photos in place of a tape measure.',
    ],
    risks: [
      { when: 'a payout event arrives twice', then: 'a check for an earlier payout and a unique index stop a second one being recorded.', track: { path: ['same event', 'check', 'second payout'], way: 'already recorded', ends: true } },
      { when: 'the measurement engine crashes', then: 'the API returns an error and keeps running, because each measurement is a separate process with a timeout.', track: { path: ['photos', 'measure', 'sizes'], way: 'error returned, API still up', ends: true } },
    ],
    stack: 'Go, Python, MongoDB, Paystack, WebSockets',
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.anonymous.eazyfit' },
    ],
  },
  {
    slug: 'paymax',
    name: 'Paymax',
    kind: 'company',
    accent: 'venture',
    headline: 'Delivery, transport, voting and health insurance',
    what: 'One platform for delivery, transport, voting, group management and health insurance, built by about 20 engineers.',
    myRole: 'I worked on it part-time and was its largest contributor. In September 2026 I came back to help get its successor, a payments app, ready to launch.',
    role: 'Backend engineer',
    context: 'Part-time',
    years: '2025 to 2026',
    duration: '14 months, then a return in September 2026',
    did: [
      'The transport and medical modules, and one for running groups, with members, meetings, polls and payments.',
      'Nearly all of delivery and elections, and about half of voting contests.',
      'The move of delivery from its own service into the main application, without Kafka, OPA or Elasticsearch.',
      'On the payments app: PIN checks on transfers, protection against repeated payouts, and a record of each payout decision.',
    ],
    risks: [
      { when: 'the same transfer request arrives twice', then: 'the second gets the first one\'s result, and no more money moves.', track: { path: ['same request', 'check', 'move money'], way: 'first result again', ends: true } },
      { when: 'a transfer arrives with a missing or wrong PIN', then: 'it stops before any money moves.', track: { path: ['transfer', 'check PIN', 'move money'], way: 'stopped', ends: true } },
    ],
    stack: 'Go, Gin, MongoDB, PostgreSQL, Redis',
    links: [],
    note: 'collapsing-early-microservices',
  },
  {
    slug: 'babit',
    name: 'babit',
    kind: 'independent',
    accent: 'ai',
    headline: 'An audit trail for AI agents',
    what: 'Records what an AI agent did and the signed permission that allowed it.',
    myRole: 'I designed and built all of it. Anyone can check a receipt offline, without my server.',
    role: 'Sole author',
    context: 'Personal project, source available',
    years: '2026',
    duration: 'About a month',
    status: 'Live demo',
    did: [
      'Signed permissions that can be passed on, but only with the same access or less.',
      'An append-only ledger. A database trigger rejects any update or delete.',
      'gRPC services with a REST gateway, and a React console.',
      'An end-to-end test that tampers with a receipt and expects verification to fail.',
    ],
    risks: [
      { when: 'someone changes a receipt', then: 'verification fails.', track: { path: ['edited receipt', 'verify', 'accepted'], way: 'fails', ends: true } },
      { when: 'a receipt is shared outside the company', then: 'its identifiers are random, so one receipt can\'t be used to guess others.' },
    ],
    stack: 'Go, gRPC, PostgreSQL, React, TypeScript',
    links: [
      { label: 'Try the demo', href: 'https://babit-inky.vercel.app' },
      { label: 'View source', href: 'https://github.com/TheBraveByte/babit' },
    ],
    shot: { name: 'babit-receipt', alt: 'A sealed receipt in the babit console: the action an agent took, its session and grant, and the chain of grants that authorized it', width: 1600, height: 969, widths: [800, 1200, 1600] },
    shotDark: { name: 'babit-receipt-dark', alt: 'A sealed receipt in the babit console: the action an agent took, its session and grant, and the chain of grants that authorized it', width: 1600, height: 969, widths: [800, 1200, 1600] },
    shotFull: { name: 'babit-console', alt: 'The same receipt in the full babit console', width: 2000, height: 1100, widths: [1440, 2000] },
    shotFullDark: { name: 'babit-console-dark', alt: 'The same receipt in the full babit console', width: 2000, height: 1100, widths: [1440, 2000] },
  },
  {
    slug: 'bloom-parser',
    name: 'bloom-parser',
    kind: 'independent',
    accent: 'independent',
    headline: 'One document model for 11 file formats',
    what: 'Turns images, PDFs and spreadsheets into one structured document, over gRPC or REST.',
    myRole: 'I built it and published it under the MIT license.',
    role: 'Sole author',
    context: 'Personal project, open source',
    years: '2026',
    status: 'Open source',
    did: [
      'Four adapters that turn 11 input formats into the same document.',
      'Exports to CSV, XLSX and Power BI.',
      'Table extraction, backed by a Python pipeline.',
    ],
    risks: [
      { when: 'the OCR engine isn\'t installed', then: 'OCR requests get a clear error for each page, and everything else keeps working.', track: { path: ['page', 'OCR', 'text'], way: 'clear error', ends: true } },
    ],
    stack: 'Go, gRPC, Python, Tesseract, Vue',
    links: [
      { label: 'Try the demo', href: 'https://bloom-parser.onrender.com' },
      { label: 'View source', href: 'https://github.com/TheBraveByte/bloom-parser' },
    ],
    diagram: 'pipeline',
  },
  {
    slug: 'remittance-ledger',
    name: 'Remittance ledger',
    kind: 'independent',
    accent: 'independent',
    headline: 'Cross-border transfers and payouts',
    what: 'A double-entry ledger for cross-border transfers, with a payout system on top.',
    myRole: 'An independent project, and I am its only engineer. The code is private and it has not launched.',
    role: 'Sole engineer',
    context: 'Independent, private',
    years: '2026',
    status: 'In development',
    did: [
      'The ledger, where every movement of money is a double entry.',
      'Transfers that hold the money first, then take or release it when the outcome is known.',
      'Tests for the failures: a rejected entry, a failed copy, and a replay that fails too.',
    ],
    risks: [
      { when: 'the reporting copy of the ledger fails to update', then: 'the entry still stands and a replay is queued. Replaying it twice changes nothing.', track: { path: ['entry', 'copy it', 'up to date'], way: 'replay' } },
      { when: 'a payout vendor gives an answer the system can\'t read', then: 'the payout is marked unsure, and never resent until its real state is known.', track: { path: ['send payout', 'read answer', 'send again'], way: 'marked unsure', ends: true } },
    ],
    stack: 'Go, gRPC, PostgreSQL',
    links: [],
    note: 'unsure-is-not-failed',
  },
]

export const findWork = (slug: string) => work.find(w => w.slug === slug)
