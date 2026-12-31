// The only source for work entries: the home page, /work, each project page, the sitemap and
// structured data all read it. The statements were checked against merged code, commits and documents.
// Add nothing that can't be shown the same way. See docs/voice.md.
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
  status?: string
  problem: string[] // what made the engineering hard
  contributions: Contribution[] // most important first
  also?: string[] // smaller pieces, one line each
  decisions?: Decision[]
  risks: Risk[] // when this goes wrong, what the system does. A track only where there is a recovery to draw
  stack: string
  links: WorkLink[]
  /** What to know before opening a link. */
  linkNote?: string
  note?: string
  otherNote?: string // a second note about it, which its page doesn’t show
}

// Private client work. Named by what it does, never by client or product name, and never
// given a project page.
export interface ClientWork { what: string, text: string, role: string, years: string }
export const clientWork: ClientWork[] = [
  { what: 'Multi-tenant attendance and access-card platform', text: 'I wrote most of the backend. Each organization manages its own people, access cards and attendance.', role: 'Lead backend engineer', years: '2025 to 2026' },
  { what: 'WhatsApp commerce assistant', text: 'I built it for small vendors who sell on WhatsApp. It matches customers’ messages, photos and voice notes to products.', role: 'Lead engineer', years: '2026' },
  { what: 'Crypto arbitrage platform', text: 'I built the backend. It compares prices across exchanges, takes off fees and slippage, then alerts the user or places the trade.', role: 'Backend engineer', years: '2025 to 2026' },
  { what: 'Anti-money-laundering and compliance platform', text: 'I built its transaction monitoring, sanctions screening and case management.', role: 'Backend engineer', years: '2025 to 2026' },
  { what: 'Accounts payable platform', text: 'I added receipts for purchase orders, linked orders to their invoices, and set who may see them.', role: 'Contributor', years: '2026' },
  { what: 'Parcel delivery platform', text: 'I’m building the backend for a local parcel service.', role: 'Backend engineer', years: '2026 to now' },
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
    problem: [
      'A business has to prove what it is and who owns it before it can use the platform. Those documents expire and get replaced, and the business has to keep working while they do.',
      'Staff make the decisions, sometimes while the business is still editing the same record. They need to see what was sent, who decided what, and what each customer holds.',
    ],
    contributions: [
      { title: 'Document history', kind: 'Compliance', text: 'A verified business can replace a document and stay verified. Each version keeps its own status, so staff can see which one was approved.' },
      { title: 'Two people saving at once', kind: 'Concurrency', text: 'A business can send a document while staff review one. I made each save and each decision take its turn and check for changes first, so one can’t overwrite the other.' },
      { title: 'Decisions and their notices', kind: 'Reliability', text: 'Staff approve or reject 1 document at a time, and the status of the business stays as it is. A notice that fails is tried again later, and the same one is never sent twice at once.' },
      { title: 'IDs that expire', kind: 'Compliance', text: 'An owner’s ID is saved with its type and expiration date, and I built a daily job that finds the ones about to expire. Documents stay with the right owner when owners are reordered or removed.' },
      { title: 'Converting old records', kind: 'Data migration', text: 'I moved the existing documents into the new history while the platform was in use.' },
      { title: 'Notes and history', kind: 'Staff tools', text: 'Reviewers can tag a teammate in a note, and the teammate gets an email. I built the list where staff see who did what on a business, and when.' },
      { title: 'Customer stock holdings', kind: 'Staff tools', text: 'Staff can see a customer’s stocks, transactions and return for the day, and search by name or symbol.' },
      { title: 'Registration progress', kind: 'Staff tools', text: 'Staff can see how far along a business is with its registration, and create an identity check link for a customer.' },
    ],
    also: [
      'Proof of address as a utility bill or a bank statement.',
      'A request for a document that reaches every admin of the business.',
      'Search that finds a business by the name of its owner.',
    ],
    decisions: [
      { chose: 'A new version instead of an overwrite', why: 'The business stays verified while the new document is reviewed, and the approved one is kept. The price is that everything that saves a document has to save its version too.' },
      { chose: 'The notice is saved with the decision', why: 'Sending the email at once would be simpler. But if it failed, nothing would be left to send again.' },
    ],
    risks: [
      { when: 'the email about a review decision fails to send', then: 'it is tried again, because the notice was saved with the decision.', track: { path: ['notice saved', 'send email', 'delivered'], way: 'try again', end: 'retry' } },
      { when: 'someone sends a document after the record has changed', then: 'the save is refused and they are asked to refresh first, so the newer work is kept.' },
      { when: 'a record is edited while the old ones are being converted', then: 'the conversion leaves it alone, and it can be run again safely.' },
    ],
    stack: 'Go, PostgreSQL',
    links: [{ label: 'busha.io', href: 'https://busha.io' }],
    linkNote: 'The site may not open in some countries.',
  },
  {
    slug: 'rixl',
    name: 'Rixl',
    kind: 'company',
    field: 'Media infrastructure',
    headline: 'Video encoding, billing and analytics',
    what: 'A video and media platform that other products build on.',
    lead: 'I wrote most of the distributed encoding, the billing and the analytics service. I’m the main author of the core API, and I started all 8 SDKs.',
    myRole: 'I work across its backend. I’m the main author of the core API and the analytics service, and I share sign-in and the gateway with a teammate.',
    role: 'Software engineer, backend',
    context: 'Contract',
    years: '2025 to now',
    problem: [
      'A long video takes a long time to encode, and the machine doing it can crash at any point. The work has to survive that without starting again.',
      'Around the encoder is a whole platform. Customers sign in, services call each other, and every upload, encode and gigabyte has to be counted.',
    ],
    contributions: [
      { title: 'Distributed encoding', kind: 'Media processing', text: 'A video is cut into short ranges, encoded at each size by many workers, then joined and packaged for streaming. In a test, a film of 2 hours 35 minutes kept all 222,877 frames. I wrote nearly all of the splitting and packaging. Most of the encoder settings are a teammate’s.' },
      { title: 'The queue behind it', kind: 'Distributed systems', text: 'Workers claim ranges from Postgres with queries I wrote, so two can never take the same one. When a worker goes quiet, its range goes back in the queue.' },
      { title: 'Payment events', kind: 'Reliability', text: 'I built the part that takes in events from Stripe. Each one is saved together with the job it starts, before Stripe gets an answer. If that fails, Stripe sends it again. One that arrives twice is handled once.' },
      { title: 'Usage and billing', kind: 'Payments', text: 'I wrote most of the checkout, the subscriptions and the plan limits, on Stripe. Uploads, encoding minutes, storage and bandwidth are measured, and limits are checked when an upload starts.' },
      { title: 'Analytics with limits', kind: 'Data', text: 'I moved viewing events into a service of their own, on ClickHouse. Every dashboard chart query has a size limit and a deadline.' },
      { title: 'gRPC behind one gateway', kind: 'Services and APIs', text: 'The core services moved to gRPC, behind a single REST gateway. I did it with a teammate, and made the first gRPC commits in all 6 services.' },
      { title: '8 SDKs from one spec', kind: 'Developer tools', text: 'I started all 8, generated from the same API spec. In the Go SDK I wrote the client side of resumable uploads: after a dropped connection it asks the server how much arrived, then carries on. The server side isn’t live yet.' },
      { title: 'Sign-in and permissions', kind: 'Identity and access', text: 'A teammate leads this service. I added passkeys and backup codes, replaced fixed roles with policies, and wrote the first version of the identity check the services share. Signing out blocks that token from the next request.' },
    ],
    also: [
      'A read-only, rate-limited server (MCP) that lets AI agents search and use the API.',
      'A history of who changed what in an account. When Rixl’s own staff step in, the customer sees why.',
      'Signed webhooks for image events, retried for about a day.',
      'Most of the first version of the public guides: API keys, uploads, video status, teams and billing.',
      'For the image worker, the parts that strip private metadata and reject unsafe SVGs.',
      'Moving a project to another organization in one step.',
      'The metrics, traces and logs that every Go service gets when it starts.',
    ],
    decisions: [
      { chose: 'Short ranges instead of whole videos', why: 'Many workers can share one video, and a crash costs little. The price is a join at the end, which can fail on its own.' },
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
      { label: 'Documentation', href: 'https://developers.rixl.com' },
      { label: 'Go SDK', href: 'https://github.com/rixlhq/rixl-go' },
    ],
    note: 'one-range-one-retry',
    otherNote: 'spec-before-the-code',
  },
  {
    slug: 'eazyfit',
    name: 'Eazyfit',
    kind: 'company',
    field: 'Fashion marketplace',
    headline: 'Payments, payouts and measurements from photos',
    what: 'A marketplace where people in Nigeria order custom outfits from approved stylists.',
    myRole: 'I wrote most of the main API, with its payment code, a second backend for staff, and most of an engine that estimates body measurements from photos.',
    role: 'Co-founder and principal backend engineer',
    years: '2025 to 2026',
    status: 'On Google Play',
    problem: [
      'An outfit made to order has to fit someone the stylist has never met.',
      'The buyer pays before the outfit exists, and the stylist needs money to make it. Eazyfit takes the payment, and has to pay it out at the right moments.',
    ],
    contributions: [
      { title: 'Measurements from photos', kind: 'Computer vision', text: 'An engine that estimates tailoring measurements from a front photo. Side and back photos are optional.' },
      { title: 'Payouts in 2 parts', kind: 'Payments', text: 'The customer pays in full. 70 percent goes to the stylist at the start, to make the outfit, and 30 percent when the order is completed.' },
      { title: 'Requests and offers', kind: 'Marketplace', text: 'Customers describe what they want made, and approved stylists answer with offers.' },
      { title: 'Live chat', kind: 'Real time', text: 'Messages between customers and stylists, with typing indicators and read receipts.' },
      { title: 'A backend for staff', kind: 'Staff tools', text: 'Where staff approve stylists, look up what happened on an account, and choose what the home page shows.' },
      { title: 'Reviewing a colleague’s work', kind: 'Code review', text: 'I reviewed and merged the storefront for ready-made clothes and guest checkout, and fixed problems before they went in.' },
      { title: 'An activity log', kind: 'Reliability', text: 'Important actions are saved in the background, in batches, so a request never waits for the log.' },
      { title: 'Signing in', kind: 'Identity and access', text: 'The checks behind signing in with Apple and Google.' },
    ],
    decisions: [
      { chose: 'Measurements are copied onto the order', why: 'Someone can change their profile later, and an order already being made keeps the sizes it was placed with.' },
      { chose: 'The payment and the order change together', why: 'For custom orders, confirming the payment and moving the order forward is one database transaction.' },
    ],
    risks: [
      { when: 'the measurement engine crashes or runs too long', then: 'it is stopped at a time limit and tried again, up to 3 times. Nobody else is affected, because each run is its own process.' },
      { when: 'a payout event arrives again', then: 'it is skipped, because that payout is already on record.' },
    ],
    stack: 'Go, Python, MongoDB, Paystack, WebSockets',
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.anonymous.eazyfit' },
    ],
    linkNote: 'The app is an early launch.',
  },
  {
    slug: 'paymax',
    name: 'Paymax',
    kind: 'company',
    field: 'Many services in one app',
    headline: 'Transport, health, delivery, voting and payments',
    what: 'One platform for delivery, transport, voting, group management and health insurance, built by a team.',
    myRole: 'I worked part-time on its first app, and was the largest contributor by commits. In October 2026 I came back for a month to work on payments in the new app.',
    role: 'Backend engineer',
    context: 'Part-time',
    years: '2025 to 2026',
    problem: [
      'Many different products share one codebase and one team. Each has its own rules, and a change to one must not break another.',
      'The new app is built to move money. A request can arrive twice, people can act at the same moment, and a process can stop between taking money and recording it.',
    ],
    contributions: [
      { title: '8 modules of one application', kind: 'Product areas, first app', text: 'Transport, medical, groups, elections, restaurants, delivery and health insurance are all or nearly all my work. Voting contests I shared with teammates.' },
      { title: 'Rides, buses and cargo', kind: 'Transport, first app', text: 'I built the transport module, with rides, rentals, buses and cargo, its pricing rules and an admin side.' },
      { title: 'Doctors and prescriptions', kind: 'Health, first app', text: 'I built the medical module, with hospitals, doctors, appointments and prescriptions.' },
      { title: 'Groups and elections', kind: 'Voting, first app', text: 'I built both. Groups have members, meetings, polls and payments. Elections have candidates, voter lists, results and complaints.' },
      { title: 'Moving delivery into the main application', kind: 'Architecture, first app', text: 'Delivery was a separate service, with Kafka, OPA and Elasticsearch beside it. I moved it into the main application, where it needs none of them.' },
      { title: 'Rules around a transfer', kind: 'Payments, new app', text: 'Teammates wrote the first version. I worked on what protects it: the PIN, the balance, the daily limit, and requests that arrive twice.' },
      { title: 'Held money after a crash', kind: 'Reliability, new app', text: 'If the process stops while money is being held, released or refunded, the next try finishes the job instead of getting stuck. Tests stop it between the steps.' },
      { title: 'Payouts that need a second person', kind: 'Payments, new app', text: 'An event organizer asks for a payout, and someone else has to approve it. If 2 people approve at once, it is paid once.' },
      { title: 'Payments whose confirmation never came', kind: 'Payments, new app', text: 'A check that asks the payment provider about them and completes the ones that were paid. It is built to run on a schedule.' },
    ],
    also: [
      'A stand-in for the payment provider, so a whole purchase in the new app can be tested on one machine.',
      'Boarding, refunds, prescriptions, refills and door check-in for the new app, in areas my teammates started.',
    ],
    decisions: [
      { chose: 'One application with clear boundaries', why: 'The team chose one thing to deploy and less to keep running, and I carried out the move. The boundaries stay in the code, so delivery could be split out again.' },
      { chose: 'The balance check and the transfer in one transaction', why: 'In the new app, two transfers at the same moment can’t both spend the same money.' },
    ],
    risks: [
      { when: 'the new app stops while it is holding a buyer’s money', then: 'the next try finds the payment and finishes the job. The buyer isn’t charged again.' },
      { when: 'a transfer arrives with a missing or wrong PIN', then: 'it stops before any money moves.' },
      { when: 'several people approve the same payout at once', then: 'it is paid once, and the others see the same payout.' },
    ],
    stack: 'Go, Gin, MongoDB, PostgreSQL, Redis',
    links: [],
    note: 'collapsing-early-microservices',
  },
  {
    slug: 'babit',
    name: 'babit',
    kind: 'independent',
    field: 'AI agents and audit',
    headline: 'An audit trail for AI agents',
    what: 'Records what an AI agent did and the signed permission that allowed it.',
    myRole: 'I designed it and built it with coding agents. I approve the plans, read the diffs and decide what ships.',
    role: 'Author',
    context: 'Personal project, source available',
    years: '2026',
    status: 'Early project',
    problem: [
      'An AI agent can act for someone, and afterwards nobody can prove what it did or who allowed it. A log on my server isn’t proof, because I could change it.',
    ],
    contributions: [
      { title: 'Permission that can be passed on', kind: 'Identity and access', text: 'Every permission is signed. An agent can pass its permission to a second agent, and the second one’s list is checked against the first one’s.' },
      { title: 'A ledger that only grows', kind: 'Records', text: 'Each event carries the hash of the one before it, and a database trigger rejects any update or delete. The ledger isn’t published in a public log yet.' },
      { title: 'Receipts', kind: 'Records', text: 'A receipt holds one action, its signature and the permissions behind it. One command checks it offline. The check itself takes about 0.06 milliseconds on an Apple M4.' },
      { title: 'Services and a console', kind: 'Services and APIs', text: 'gRPC services with a REST gateway, and a React console. The browsers and their recordings are Solari’s, and babit began as an answer to a challenge from that team.' },
    ],
    risks: [
      { when: 'someone edits a receipt', then: 'the content no longer matches its signature, so the check fails. Tests cover this.' },
      { when: 'a receipt is shared outside the company', then: 'its identifiers are random, so one receipt can’t be used to guess others.' },
    ],
    stack: 'Go, gRPC, PostgreSQL, React, TypeScript',
    links: [
      { label: 'Project site', href: 'https://babit-inky.vercel.app' },
      { label: 'View source', href: 'https://github.com/TheBraveByte/babit' },
      { label: 'My post about it', href: 'https://x.com/thebravebyte/status/2095816418528739652' },
    ],
    linkNote: 'An early project, not a commercial service.',
  },
  {
    slug: 'bloom-parser',
    name: 'bloom-parser',
    kind: 'independent',
    field: 'Document processing',
    headline: 'One document model for 11 file formats',
    what: 'Turns images, PDFs and spreadsheets into one structured document, over gRPC or REST.',
    myRole: 'I designed it, built it with coding agents, and published it under the MIT license.',
    role: 'Author',
    context: 'Personal project, open source',
    years: '2026',
    status: 'Open source',
    problem: [
      'Invoices and reports arrive as scans, PDFs and spreadsheets. The code that reads them shouldn’t care which.',
    ],
    contributions: [
      { title: '4 adapters, 1 document', kind: 'Document processing', text: '4 adapters turn 11 input formats into the same document, so everything after them is written once. On an Apple M4, a CSV of 10,000 rows takes about 11 milliseconds, and the same rows in XLSX about 50.' },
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
    linkNote: 'The demo can take up to a minute to start.',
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
      { title: 'Money held first', kind: 'Payments', text: 'A transfer starts by holding the sender’s money. The hold becomes a payment, or is released if the payment fails, is canceled or expires.' },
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
export const projectOf = (note: string) => work.find(w => w.note === note || w.otherNote === note)
/** The company a project belongs to. My own projects have none. */
export const companyOf = (project?: WorkItem) => project?.kind === 'company' ? project.slug : undefined
/** The project page of a company in data/career.ts, where it has one. */
export const pageOf = (org: string) => work.find(w => w.name === org)?.slug

/** The anchor of a contribution on its project page, from its title. */
export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
