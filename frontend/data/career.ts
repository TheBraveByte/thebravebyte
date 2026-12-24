// Roles and dates as the owner lists them. Used by the About page and the home timeline.
export interface Role { from: number, to: number | null, title: string, org: string }

export const roles: Role[] = [
  { from: 2026, to: null, title: 'Backend engineer', org: 'Busha' },
  { from: 2025, to: null, title: 'Software engineer, backend (contract)', org: 'Rixl' },
  { from: 2026, to: null, title: 'Founder', org: 'FoldLabs' },
  { from: 2025, to: 2026, title: 'Principal backend engineer', org: 'Eazyfit' },
  { from: 2025, to: 2026, title: 'Backend engineer (part-time)', org: 'Paymax' },
  { from: 2024, to: 2024, title: 'Backend engineer (contract)', org: 'Volomn' },
  { from: 2023, to: 2024, title: 'Senior software engineer (contract)', org: 'NHIA' },
  { from: 2023, to: 2024, title: 'Applied ML researcher (part-time)', org: 'SQE.io' },
  { from: 2023, to: 2024, title: 'Technical writer', org: 'Earthly' },
  { from: 2022, to: 2024, title: 'Founding software engineer', org: '1go Technologies' },
  { from: 2019, to: 2021, title: 'Python freelancer', org: 'Fiverr' },
]

export const when = (r: Role) =>
  r.to === null ? `${r.from} to now` : r.from === r.to ? `${r.from}` : `${r.from} to ${r.to}`
