import type { ReactNode } from 'react'
import { BentoEscrow } from '@/components/bento/BentoEscrow'
import { BentoMerge } from '@/components/bento/BentoMerge'
import { BentoVersions } from '@/components/bento/BentoVersions'
import { ReceiptZoom } from '@/components/home/ReceiptZoom'
import { PayoutStandalone, VideoStandalone } from '@/components/home/StandaloneDemos'
import { PipelineDiagram } from '@/components/PipelineDiagram'

/** Without a title, the picture brings its own frame, heading and note. */
interface Exhibit { title?: string, caption?: string, show: ReactNode }

// The one picture or demo that opens a project page, by slug. The caption says what it shows,
// and says so when it is a simulation.
export const exhibits: Record<string, Exhibit | undefined> = {
  busha: {
    title: 'Replacing a verified document',
    caption: 'The business stays verified while the new version is reviewed. This is an example, not a Busha screen.',
    show: <BentoVersions />,
  },
  rixl: { show: <VideoStandalone /> },
  eazyfit: {
    title: 'Escrow in 2 stages',
    caption: 'Confirm the delivery, then send the same event twice. This is a simulation, so no money moves.',
    show: <BentoEscrow />,
  },
  paymax: {
    title: 'Moving delivery into the main application',
    caption: 'What there was to run before the move, and after it. A sketch, not the full system.',
    show: <BentoMerge />,
  },
  babit: {
    title: 'A receipt for one action',
    caption: 'Part of a receipt in the babit console. Press the picture to see the rest of the screen.',
    show: <ReceiptZoom />,
  },
  'bloom-parser': {
    title: 'One path for every file',
    caption: 'Each kind of file has its own adapter, and every adapter produces the same document. OCR is optional.',
    show: <PipelineDiagram className="mx-auto max-w-[23rem]" />,
  },
  'remittance-ledger': { show: <PayoutStandalone /> },
}
