import type { ReactNode } from 'react'
import { BentoMerge } from '@/components/bento/BentoMerge'
import { BentoPayouts } from '@/components/bento/BentoPayouts'
import { BentoSdks } from '@/components/bento/BentoSdks'
import { BentoVersions } from '@/components/bento/BentoVersions'
import { Chain } from '@/components/figures/Chain'
import { Flow } from '@/components/figures/Flow'
import { History } from '@/components/figures/History'
import { Ladder } from '@/components/figures/Ladder'
import { Measure } from '@/components/figures/Measure'
import { Modules } from '@/components/figures/Modules'
import { Passing } from '@/components/figures/Passing'
import { Statement } from '@/components/figures/Statement'
import { Turns } from '@/components/figures/Turns'
import { ReceiptZoom } from '@/components/home/ReceiptZoom'
import { PayoutStandalone, VideoStandalone } from '@/components/home/StandaloneDemos'
import { PipelineDiagram } from '@/components/PipelineDiagram'

interface Exhibit { title?: string, caption?: string, show: ReactNode }
/** `of` is the contribution it shows, which links back up to it. A demo brings its own frame, heading and
    note. A screenshot stays out of the inverted panel. */
interface Opening extends Exhibit { of: string, as: 'drawing' | 'demo' | 'screenshot' }

// The drawing or demo that opens a project page, by slug. The caption says what it shows, and says so
// when it is a simulation.
export const exhibits: Record<string, Opening | undefined> = {
  busha: {
    of: 'Document history',
    as: 'drawing',
    title: 'Replacing a verified document',
    caption: 'The business stays verified while the new version is reviewed. This is an example, not a Busha screen.',
    show: <BentoVersions />,
  },
  rixl: { of: 'Distributed encoding', as: 'demo', show: <VideoStandalone /> },
  eazyfit: {
    of: 'Measurements from photos',
    as: 'drawing',
    title: 'From a photo to measurements',
    caption: 'The 3 photos, and some of the measurements estimated from them. Only the front one is required.',
    show: <Measure />,
  },
  paymax: {
    of: 'Moving delivery into the main application',
    as: 'drawing',
    title: 'Moving delivery into the main application',
    caption: 'The main parts of the first app in February 2025, before and after the move. A sketch, not the full system.',
    show: <BentoMerge />,
  },
  babit: {
    of: 'Receipts',
    as: 'screenshot',
    title: 'A receipt for one action',
    caption: 'From an early babit console. Press the picture to see the rest of the screen.',
    show: <ReceiptZoom />,
  },
  'bloom-parser': {
    of: '4 adapters, 1 document',
    as: 'drawing',
    title: 'One path for every file',
    caption: 'Each kind of file has its own adapter, and every adapter produces the same document. OCR is optional.',
    show: <PipelineDiagram className="mx-(--fig-margin) max-w-[23rem]" />,
  },
  'remittance-ledger': { of: 'Unclear payout answers', as: 'demo', show: <PayoutStandalone /> },
}

// Drawings that belong to one contribution, by project and by the contribution's title in data/work.ts.
// Each kind of work gets its own kind of drawing, and only where one explains more than the text.
export const figures: Record<string, Record<string, Exhibit> | undefined> = {
  busha: {
    'Two people saving at once': { show: <Turns />, caption: 'Time runs down, and each number is a version of the record. The document is refused because the record has changed since it was opened. This is an example.' },
    'Notes and history': { show: <History />, caption: 'An example of a history, not a Busha screen.' },
  },
  rixl: {
    'Distributed encoding': { show: <Ladder />, caption: '10 ranges at 4 sizes are 40 small pieces of work. Losing one costs one. The sizes and the number of ranges are examples.' },
    'Usage and billing': {
      caption: 'What happens around one upload.',
      show: <Flow steps={[
        { step: 'An upload starts', exit: ['refused', 'if the plan’s limit is reached'] },
        { step: 'Measured: the upload, its encoding, storage and bandwidth' },
        { step: 'An email warns the customer before a limit is reached' },
      ]} />,
    },
    '8 SDKs from one spec': { show: <BentoSdks />, caption: 'One spec, 8 languages.' },
  },
  eazyfit: {
    'Payouts in 2 parts': { show: <BentoPayouts />, caption: 'A simulated order. Complete it, then send the same event again. No money moves.' },
  },
  paymax: {
    '8 modules of one application': { show: <Modules />, caption: 'My share of the commits in each module of the first app. The last 3 were mostly my teammates’ work.' },
    'Rules around a transfer': { show: <Statement />, caption: 'Example amounts. B and C arrive at the same moment, and only one of them can be paid for.' },
  },
  babit: {
    'Permission that can be passed on': { show: <Passing />, caption: 'An example. The second agent asks to pay, which isn’t on the first one’s list, so it is refused.' },
    'A ledger that only grows': { show: <Chain />, caption: 'If event 42 is edited its hash changes, and event 43 still holds the old one. Example hashes, cut to 4 characters.' },
  },
  'remittance-ledger': {
    'Money held first': {
      caption: 'The path of one transfer. Under each step is what happens when it goes wrong.',
      show: <Flow steps={[
        { step: 'The money is held', exit: ['released', 'if the payment fails, is canceled or expires'] },
        { step: 'The payment goes through' },
        { step: 'Risk checks', exit: ['no payout', 'if they don’t pass'] },
        { step: 'The payout is sent', exit: ['not sent again', 'on an unclear answer, until the provider has been asked'] },
        { step: 'Delivered' },
      ]} />,
    },
  },
}
