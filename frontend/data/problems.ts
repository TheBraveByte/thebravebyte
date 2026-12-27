import { anchor, findWork } from './work'

// The breadth of the work, as questions. Each one opens the contribution that answers it, so nothing is
// claimed here that isn't claimed there.
interface Problem { ask: string, did: string, slug: string, part: string }
interface ProblemGroup { id: string, kind: string, items: Problem[] }

const groups: ProblemGroup[] = [
  {
    id: 'money',
    kind: 'Money',
    items: [
      { ask: 'Did that payout happen or not?', did: 'An unclear answer is its own state, and nothing is sent again until it is known.', slug: 'remittance-ledger', part: 'Unclear payout answers' },
      { ask: 'When should the seller be paid?', did: '70 percent at the start, to make the outfit, and 30 percent when the order is completed.', slug: 'eazyfit', part: 'Payouts in 2 parts' },
      { ask: 'What if the same transfer arrives twice?', did: 'The second gets the first one’s result, and no more money moves.', slug: 'paymax', part: 'Rules around a transfer' },
      { ask: 'What if a payment event is lost halfway?', did: 'It is saved together with the job it starts, or not at all, and Stripe sends it again.', slug: 'rixl', part: 'Payment events' },
    ],
  },
  {
    id: 'trust',
    kind: 'Trust and records',
    items: [
      { ask: 'Is this business what it says it is?', did: 'Documents that keep their history, and IDs with an expiration date.', slug: 'busha', part: 'Document history' },
      { ask: 'What if two people change the same record?', did: 'Each save takes its turn, and checks for changes first.', slug: 'busha', part: 'Two people saving at once' },
      { ask: 'Who is calling, and what may they do?', did: 'Passkeys for people, policies for access, and identity between services.', slug: 'rixl', part: 'Sign-in and permissions' },
      { ask: 'Who allowed the agent to do that?', did: 'Signed permissions, and a receipt for each action that can be checked offline.', slug: 'babit', part: 'Permission that can be passed on' },
    ],
  },
  {
    id: 'media',
    kind: 'Media and files',
    items: [
      { ask: 'How do you encode a long video when machines crash?', did: 'Short ranges across many workers, so a crash costs one range.', slug: 'rixl', part: 'Distributed encoding' },
      { ask: 'How do you measure someone without a tape?', did: 'An engine estimates the measurements from photos. Only the front one is required.', slug: 'eazyfit', part: 'Measurements from photos' },
      { ask: 'How do 11 file formats become one?', did: '4 adapters that all produce the same document.', slug: 'bloom-parser', part: '4 adapters, 1 document' },
    ],
  },
  {
    id: 'running',
    kind: 'Running the product',
    items: [
      { ask: 'What do staff need to see?', did: 'What a business sent, who did what and when, and what each customer holds.', slug: 'busha', part: 'Notes and history' },
      { ask: 'When should a service stop being a service?', did: 'Delivery moved into the main application, with 3 fewer systems to run.', slug: 'paymax', part: 'Moving delivery into the main application' },
      { ask: 'How do 8 SDKs stay the same?', did: 'All of them are generated from one API spec.', slug: 'rixl', part: '8 SDKs from one spec' },
    ],
  },
]

// A renamed contribution stops the build here, instead of leaving a link that goes nowhere.
export const problems = groups.map(g => ({
  ...g,
  items: g.items.map(({ part, ...p }) => {
    const item = findWork(p.slug)
    if (!item?.contributions.some(c => c.title === part)) throw new Error(`data/problems.ts: ${p.slug} has no contribution called “${part}”`)
    return { ...p, where: item.name, to: `/work/${p.slug}#${anchor(part)}` }
  }),
}))
