// The only source for work entries: the home page, /work, each project page, the sitemap and
// structured data all read it. Every statement was checked against merged code
// (docs/portfolio-audit.md). Add nothing that can't be shown the same way. See docs/voice.md.
//
// An entry keeps two things apart: what the company or product is (`what`), and what I did
// (`headline`, `myRole`, `contributions`, `decisions`).

export interface WorkLink { label: string, href: string }
export interface WorkMedia { name: string, alt: string, width: number, height: number, widths: number[] }
/** A recovery drawn as a line of three stops. It goes wrong at the second, and `way` is what happens then:
 *  it goes round, or back to the start to try again. `stop` is only for the 404 page. */
export interface Track { path: [string, string, string], way: string, end: 'round' | 'retry' | 'stop' }
export interface Risk { when: string, then: string, track?: Track }
/** One piece of engineering: its name, the kind of engineering it is, and what I did. */
export interface Contribution { title: string, kind: string, text: string }
/** Something chosen over an alternative, and the reason, with what it costs where that is known. */
export interface Decision { chose: string, why: string }

export interface WorkItem {
  slug: string
  name: string
  kind: 'company' | 'independent'
  field: string // the industry or area
  headline: string // what I worked on, in a few words
  what: string // one sentence: what it is
  lead?: string // home page: the part of my work to show first. Without it, `myRole`
  myRole: string // one or two sentences: my part in it
  role: string
  context?: string // the kind of work it was, where that is settled
  years: string
  duration?: string
  status?: string
  problem: string[] // what made the engineering hard
  contributions: Contribution[] // most important first
  also?: string[] // smaller pieces, one line each
  decisions?: Decision[]
  risks: Risk[] // when this goes wrong, what the system does. A track only where there is a recovery to draw
  stack: string
  links: WorkLink[]
  note?: string
}

// Private client work. Named by what it does, never by client or product name, and never
// given a project page.
export interface ClientWork { what: string, text: string, role: string, years: string }
export const clientWork: ClientWork[] = [
  { what: 'Multi-tenant attendance and access-card platform', text: 'Each organization manages its own people, access cards and check-ins.', role: 'Lead backend engineer', years: '2025 to 2026' },
  { what: 'WhatsApp commerce assistant', text: 'Helps small vendors sell on WhatsApp by matching customers’ messages, photos and voice notes to products.', role: 'Lead engineer', years: '2026' },
  { what: 'Crypto arbitrage platform', text: 'Compares prices across exchanges, takes off fees and slippage, then alerts the user or places the trade.', role: 'Backend engineer', years: '2025 to 2026' },
  { what: 'Anti-money-laundering and compliance platform', text: 'Transaction monitoring, sanctions screening and case management.', role: 'Backend engineer', years: '2025 to 2026' },
  { what: 'Parcel delivery platform', text: 'The backend for a local parcel service.', role: 'Backend engineer', years: '2026 to now' },
]

export const work: WorkItem[] = [
  {
    slug: 'busha',
    name: 'Busha',
    kind: 'company',
    field: 'Digital assets and payments',
    headline: 'Business verification and staff tools',
    what: 'A Nigerian exchange for digital assets, with stocks, savings and payments in the same app.',
    lead: 'I work on how a business proves what it is, and on the tools staff use to check it. I built the document history that lets a verified business replace a document and stay verified.',
    myRole: 'I’m a backend engineer on an established team. I built the document history behind business verification, and I work on the tools staff use to review it.',
    role: 'Backend engineer',
    years: '2026 to now',
    duration: 'Since June 2026',
    problem: [
      'A business has to prove what it is and who owns it before it can use the platform. Those documents expire and get replaced, and the business has to keep working while they do.',
      'Staff make the decisions, sometimes while the business is still editing the same record. They need to see what was sent, who decided what, and what each customer holds.',
    ],
    contributions: [
      { title: 'Document history', kind: 'Compliance', text: 'A verified business can replace a document without losing its status. Each version keeps its own status, so staff can see which one was approved.' },
      { title: 'Two people saving at once', kind: 'Concurrency', text: 'A business can edit its details while staff review them. I made each save take its turn and check for changes first, so one can’t overwrite the other.' },
      { title: 'Checks on business owners', kind: 'Compliance', text: 'ID checks for the people who own a business, and an email to the business before an ID expires. Documents stay with the right owner when owners are reordered or removed.' },
      { title: 'Converting old records', kind: 'Data migration', text: 'I moved the existing documents into the new history while the platform was in use.' },
      { title: 'Notes and history', kind: 'Staff tools', text: 'Reviewers can tag a teammate in a note, and the teammate gets an email. I built most of the history that shows who did what on a business, and when.' },
      { title: 'Customer stock holdings', kind: 'Staff tools', text: 'Staff can see a customer’s stocks, transactions and return for the day, and search by name or symbol.' },
      { title: 'Registration progress', kind: 'Staff tools', text: 'Staff can see how far a business has got with its registration, and create an identity check link for a customer.' },
    ],
    also: [
      'Proof of address as a utility bill or a bank statement.',
      'A request for a document that reaches every admin of the business.',
      'Staff searches that read from a copy of the database, and use the main one if the copy fails.',
    ],
    decisions: [
      { chose: 'A new version instead of an overwrite', why: 'The approved document stays in force while the new one is reviewed. The price is that everything that saves a document has to save its version too.' },
      { chose: 'The notice is saved with the decision', why: 'When staff approve or reject a document, the decision and its notice are saved together. If the email fails, there is still a notice to send.' },
    ],
    risks: [
      { when: 'the email about a review decision fails to send', then: 'it is tried again, because the notice was saved with the decision.', track: { path: ['notice saved', 'send email', 'delivered'], way: 'try again', end: 'retry' } },
      { when: 'someone saves a form they opened before the record changed', then: 'the save is refused and they are asked to refresh first, so the newer work is kept.' },
      { when: 'a record is edited while the old ones are being converted', then: 'the conversion leaves it alone, and it can be run again safely.' },
    ],
    stack: 'Go, PostgreSQL',
    links: [{ label: 'busha.io', href: 'https://busha.io' }],
  },
  {
    slug: 'rixl',
    name: 'Rixl',
    kind: 'company',
    field: 'Media infrastructure',
    headline: 'Video encoding, billing and authentication',
    what: 'A video and media platform that other products build on.',
    lead: 'I wrote most of the distributed encoding and most of the billing. I also started all 8 SDKs, and I’m the largest contributor to the core API by commits.',
    myRole: 'I work across its backend, and I’m the largest contributor by commits to the core API, auth, gateway and analytics services.',
    role: 'Software engineer, backend',
    context: 'Contract',
    years: '2025 to now',
    duration: 'Since May 2025',
    problem: [
      'A long video takes a long time to encode, and the machine doing it can crash at any point. The work has to survive that without starting again.',
      'Around the encoder is a whole platform. Customers sign in, services call each other, and every upload, encode and gigabyte has to be counted.',
    ],
    contributions: [
      { title: 'Distributed encoding', kind: 'Media processing', text: 'A video is cut into short ranges, encoded at each size by many workers, then joined and packaged for streaming. I wrote nearly all of the splitting and packaging. Most of the encoder settings are a teammate’s.' },
      { title: 'The queue behind it', kind: 'Distributed systems', text: 'Workers claim ranges from Postgres, and two can never take the same one. When a worker goes quiet, its range goes back in the queue.' },
      { title: 'Usage and billing', kind: 'Payments', text: 'Checkout, subscriptions and plan limits. Customers are billed through Stripe for the uploads, encoding minutes, storage and bandwidth they use, and limits are checked when an upload starts.' },
      { title: 'Sign-in and permissions', kind: 'Identity and access', text: 'Passkey sign-in, authorization policies, and how services prove who they are to each other. Signing out blocks that token from the next request.' },
      { title: 'gRPC behind one gateway', kind: 'Services and APIs', text: 'The core services moved to gRPC, behind a single REST gateway. I made the first gRPC commits in all 6 of them.' },
      { title: '8 SDKs from one spec', kind: 'Developer tools', text: 'I started all 8, generated from the same API spec. In the Go SDK I added resumable uploads: after a dropped connection it asks the server how much arrived, then carries on. The server side isn’t live yet.' },
      { title: 'Analytics with limits', kind: 'Data', text: 'Viewing events are kept in ClickHouse, in a service of their own. Every dashboard chart query has a size limit and a deadline.' },
    ],
    also: [
      'A read-only, rate-limited server (MCP) that lets AI agents search and use the API.',
      'A history of who changed what in an account. When Rixl’s own staff step in, the customer sees why.',
      'Signed webhooks for image events, retried for about a day.',
      'A worker that converts images to AVIF, strips their metadata and rejects unsafe SVGs.',
      'The metrics, traces and logs that every Go service gets when it starts.',
    ],
    decisions: [
      { chose: 'Short ranges instead of whole videos', why: 'A crash costs one range, not the whole encode. The price is a join at the end, which can fail on its own.' },
      { chose: 'Postgres as the queue, not a message broker', why: 'All the state sits in one database, where it can be queried and repaired. In return, a range can wait a few seconds before it starts.' },
    ],
    risks: [
      { when: 'a worker crashes while encoding', then: 'only its short range is encoded again, by another worker.', track: { path: ['split', 'encode', 'join'], way: 'another worker', end: 'round' } },
      { when: 'the process stops while it is taking in a Stripe event', then: 'Stripe sends the event again. The event and its job are saved together or not at all, so nothing is half done.', track: { path: ['event arrives', 'save it with its job', 'run the job'], way: 'Stripe sends it again', end: 'retry' } },
      { when: 'one dashboard query gets expensive', then: 'it stops at its size limit or its deadline, in a service separate from the core API.' },
    ],
    stack: 'Go, gRPC, PostgreSQL, River, ClickHouse, FFmpeg',
    links: [
      { label: 'rixl.com', href: 'https://rixl.com' },
      { label: 'Go SDK', href: 'https://github.com/rixlhq/rixl-go' },
    ],
    note: 'one-range-one-retry',
  },
  {
    slug: 'eazyfit',
    name: 'Eazyfit',
    kind: 'company',
    field: 'Fashion marketplace',
    headline: 'Body measurements from photos, and escrow payouts',
    what: 'A marketplace where people in Nigeria order custom outfits from approved stylists.',
    myRole: 'I wrote most of the main API, almost all of the payment code, and most of an engine that estimates body measurements from photos.',
    role: 'Principal backend engineer',
    years: '2025 to 2026',
    duration: 'June 2025 to August 2026',
    status: 'On Google Play',
    problem: [
      'An outfit made to order has to fit someone the stylist has never met.',
      'The buyer pays before the outfit exists, and the stylist needs money to make it. Eazyfit holds the payment in between, and has to release it at the right moments.',
    ],
    contributions: [
      { title: 'Measurements from photos', kind: 'Computer vision', text: 'An engine that estimates tailoring measurements from a front photo. Side and back photos are optional.' },
      { title: 'Escrow in 2 stages', kind: 'Payments', text: 'Eazyfit holds the customer’s payment. When the stylist accepts the order, 70 percent is paid out, and the other 30 percent when the order is completed.' },
      { title: 'Requests and offers', kind: 'Marketplace', text: 'Customers describe what they want made, and approved stylists answer with offers.' },
      { title: 'Live chat', kind: 'Real time', text: 'Messages between customers and stylists, with typing and read receipts.' },
      { title: 'Buying without an account', kind: 'Checkout', text: 'Guest checkout, with the order tracked from a private link.' },
      { title: 'Signing in', kind: 'Identity and access', text: 'The checks behind signing in with Apple and Google.' },
    ],
    decisions: [
      { chose: 'Measurements are copied onto the order', why: 'Someone can change their profile later, and an order already being made keeps the sizes it was placed with.' },
      { chose: 'The payment and the order change together', why: 'For custom orders, confirming the payment and moving the order forward is one database transaction. There is never one without the other.' },
    ],
    risks: [
      { when: 'the measurement engine crashes or runs too long', then: 'the API returns an error and keeps serving everyone else, because each measurement is a separate process with a deadline.' },
      { when: 'a payout event arrives again', then: 'it is ignored, because that stage of the order already has a payout.' },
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
    field: 'Many services in one app',
    headline: 'Delivery, transport, voting, health and payments',
    what: 'One platform for delivery, transport, voting, group management and health insurance, built by a team.',
    myRole: 'I worked on it part-time and was its largest contributor by commits. In September and October 2026 I came back to work on its successor, a new payments app, where almost a third of the merged pull requests are mine.',
    role: 'Backend engineer',
    context: 'Part-time',
    years: '2025 to 2026',
    duration: 'January 2025 to April 2026, then September and October 2026',
    problem: [
      'Many different products share one codebase and one team. Each has its own rules, and a change to one must not break another.',
      'The new app moves money. A request can arrive twice, people can act at the same moment, and a process can stop between taking money and recording it.',
    ],
    contributions: [
      { title: '7 modules of one application', kind: 'Product areas, first app', text: 'Transport, medical, groups, elections, delivery and health insurance are all or nearly all my work. Voting contests I shared with teammates.' },
      { title: 'Moving delivery into the main application', kind: 'Architecture, first app', text: 'Delivery used to be a service of its own, with Kafka, OPA and Elasticsearch beside it. I moved it into the main application, where it needs none of them.' },
      { title: 'Transfers that are safe to repeat', kind: 'Payments, new app', text: 'A request sent twice moves money once. A PIN is checked before anything is written.' },
      { title: 'Held money after a crash', kind: 'Reliability, new app', text: 'If the process stops while money is being held, released or refunded, the next try finishes the job instead of getting stuck.' },
      { title: 'Payments whose confirmation never came', kind: 'Payments, new app', text: 'A check that asks the payment provider about them and completes the ones that were paid. It is built to run on a schedule.' },
      { title: 'Buses, telemedicine, pharmacy and events', kind: 'Product areas, new app', text: 'Tickets and boarding, appointments and refunds, prescriptions and refills, and the tools staff use to run them.' },
    ],
    decisions: [
      { chose: 'One application with clear boundaries', why: 'The team chose one thing to deploy and less to keep running, and I carried out the move. The boundaries stay in the code, so delivery could be split out again.' },
      { chose: 'The balance check and the transfer in one transaction', why: 'In the new app, two transfers at the same moment can’t both spend the same money.' },
    ],
    risks: [
      { when: 'the same transfer request arrives twice', then: 'the second gets the first one’s result, and no more money moves.' },
      { when: 'a transfer arrives with a missing or wrong PIN', then: 'it stops before any money moves.' },
      { when: 'several people approve the same payout at once', then: 'it is paid once. The others find it already running.' },
    ],
    stack: 'Go, Gin, MongoDB, PostgreSQL, Redis',
    links: [
      { label: 'paymax.ng', href: 'https://paymax.ng' },
    ],
    note: 'collapsing-early-microservices',
  },
  {
    slug: 'babit',
    name: 'babit',
    kind: 'independent',
    field: 'AI agents and audit',
    headline: 'An audit trail for AI agents',
    what: 'Records what an AI agent did and the signed permission that allowed it.',
    myRole: 'I designed and built all of it. A receipt can be checked offline with one command.',
    role: 'Sole author',
    context: 'Personal project, source available',
    years: '2026',
    status: 'Live site',
    problem: [
      'An AI agent can act for someone, and afterwards nobody can prove what it did or who allowed it. A log on my server isn’t proof, because I could change it.',
    ],
    contributions: [
      { title: 'Permission that can be passed on', kind: 'Identity and access', text: 'Every permission is signed. An agent can pass its permission to a second agent, and the second one’s list is checked against the first one’s.' },
      { title: 'A ledger that only grows', kind: 'Records', text: 'Each event carries the hash of the one before it, and a database trigger rejects any update or delete.' },
      { title: 'Receipts', kind: 'Records', text: 'A receipt holds one action, its signature and the permissions behind it. One command checks it offline.' },
      { title: 'Services and a console', kind: 'Services and APIs', text: 'gRPC services with a REST gateway, and a React console.' },
    ],
    risks: [
      { when: 'someone edits a receipt', then: 'the content no longer matches its signature, so the check fails. Tests cover this.' },
      { when: 'a receipt is shared outside the company', then: 'its identifiers are random, so one receipt can’t be used to guess others.' },
    ],
    stack: 'Go, gRPC, PostgreSQL, React, TypeScript',
    links: [
      { label: 'Project site', href: 'https://babit-inky.vercel.app' },
      { label: 'View source', href: 'https://github.com/TheBraveByte/babit' },
    ],
  },
  {
    slug: 'bloom-parser',
    name: 'bloom-parser',
    kind: 'independent',
    field: 'Document processing',
    headline: 'One document model for 11 file formats',
    what: 'Turns images, PDFs and spreadsheets into one structured document, over gRPC or REST.',
    myRole: 'I built it and published it under the MIT license.',
    role: 'Sole author',
    context: 'Personal project, open source',
    years: '2026',
    status: 'Open source',
    problem: [
      'Invoices and reports arrive as scans, PDFs and spreadsheets. The code that reads them shouldn’t care which.',
    ],
    contributions: [
      { title: '4 adapters, 1 document', kind: 'Document processing', text: '4 adapters turn 11 input formats into the same document, so everything after them is written once.' },
      { title: 'Tables', kind: 'Document processing', text: 'Table extraction, backed by a Python pipeline.' },
      { title: 'Exports', kind: 'Integrations', text: 'The document can be exported to CSV, XLSX and Power BI.' },
    ],
    risks: [
      { when: 'the OCR engine isn’t installed', then: 'OCR requests get a clear error for each page, and everything else keeps working.' },
    ],
    stack: 'Go, gRPC, Python, Tesseract, Vue',
    links: [
      { label: 'Try the demo', href: 'https://bloom-parser.onrender.com' },
      { label: 'View source', href: 'https://github.com/TheBraveByte/bloom-parser' },
    ],
  },
  {
    slug: 'remittance-ledger',
    name: 'Remittance ledger',
    kind: 'independent',
    field: 'Cross-border payments',
    headline: 'Cross-border transfers and payouts',
    what: 'A double-entry ledger and a payout system for cross-border transfers.',
    myRole: 'An independent project, and I am its only engineer. The code is private and it has not launched.',
    role: 'Sole engineer',
    context: 'Independent, private',
    years: '2026',
    status: 'In development',
    problem: [
      'A payout to a wallet can’t be undone, and the provider that sends it sometimes gives an answer nobody recognizes. Guessing wrong pays someone twice, or not at all.',
    ],
    contributions: [
      { title: 'Unclear payout answers', kind: 'Payments', text: 'When the system can’t read a provider’s answer, the payout is marked unsure. It isn’t sent again, by any route, until the provider says what happened.' },
      { title: 'Money held first', kind: 'Payments', text: 'A transfer starts by holding the sender’s money. The hold becomes a payment, or is released if the payment fails, is cancelled or expires.' },
      { title: 'The ledger', kind: 'Accounting', text: 'Each payment in is a double entry, so what came in and what the customer is owed always match. Payouts aren’t in it yet, and refunds aren’t built.' },
      { title: 'Checks before a payout', kind: 'Risk', text: 'Every transfer goes through risk checks, and no payout is sent before it passes them.' },
      { title: 'An audit record with each payout', kind: 'Records', text: 'For payouts and identity decisions, the audit record is saved in the same transaction as the change.' },
      { title: 'Tests for the failures', kind: 'Reliability', text: 'They cover a rejected entry, a failed copy, and a replay that fails too.' },
    ],
    decisions: [
      { chose: '“Unsure” is its own state', why: 'Calling an unclear answer “failed” invites a second payment, and calling it “paid” may leave someone with nothing. A third state costs more code and avoids both.' },
      { chose: 'Ask before sending again', why: 'Every provider has to be able to say whether a payout already happened. Only then can it be sent again.' },
    ],
    risks: [
      { when: 'the reporting copy of the ledger fails to update', then: 'the entry still stands and a replay is queued. Replaying it twice changes nothing.', track: { path: ['entry', 'copy it', 'up to date'], way: 'replay', end: 'retry' } },
    ],
    stack: 'Go, gRPC, PostgreSQL',
    links: [],
    note: 'unsure-is-not-failed',
  },
]

export const findWork = (slug: string) => work.find(w => w.slug === slug)
/** The project a note is about, where it has one. */
export const projectOf = (note: string) => work.find(w => w.note === note)
/** The company a project belongs to. My own projects have none. */
export const companyOf = (project?: WorkItem) => project?.kind === 'company' ? project.slug : undefined
/** The project page of a company in data/career.ts, where it has one. */
export const pageOf = (org: string) => work.find(w => w.name === org)?.slug

/** The anchor of a contribution on its project page, from its title. */
export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
