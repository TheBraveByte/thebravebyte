// Roles and dates as the owner lists them. Used by the About page and the home timeline.
// spans: exact stretches as [start, end] in months, "2025-06", for the timeline. Without them a bar covers whole years.
// note: one line for the About page, for a role that has no project page.
export interface Role { from: number, to: number | null, title: string, org: string, note?: string, spans?: [start: string, end: string | null][] }

export const roles: Role[] = [
  { from: 2026, to: null, title: 'Backend engineer', org: 'Busha', spans: [['2026-06', null]] },
  { from: 2025, to: null, title: 'Software engineer, backend (contract)', org: 'Rixl', spans: [['2025-05', null]] },
  { from: 2026, to: null, title: 'Founder', org: 'FoldLabs' },
  { from: 2025, to: 2026, title: 'Principal backend engineer', org: 'Eazyfit', spans: [['2025-06', '2026-08']] },
  { from: 2025, to: 2026, title: 'Backend engineer (part-time)', org: 'Paymax', spans: [['2025-01', '2026-04'], ['2026-09', '2026-10']] },
  { from: 2024, to: 2024, title: 'Backend engineer (contract)', org: 'Volomn' },
  { from: 2023, to: 2024, title: 'Senior software engineer (contract)', org: 'NHIA', note: 'The National Health Insurance Authority.' },
  { from: 2023, to: 2024, title: 'Applied ML researcher (part-time)', org: 'SQE.io' },
  { from: 2023, to: 2024, title: 'Technical writer', org: 'Earthly' },
  { from: 2022, to: 2024, title: 'Founding software engineer', org: '1go Technologies', note: 'I wrote its API for booking campus rides, in Go, with Paystack payments.' },
  { from: 2019, to: 2021, title: 'Python freelancer', org: 'Fiverr' },
]

export const when = (r: Role) =>
  r.to === null ? `${r.from} to now` : r.from === r.to ? `${r.from}` : `${r.from} to ${r.to}`
