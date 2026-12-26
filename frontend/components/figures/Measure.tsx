import type { CSSProperties } from 'react'
import s from './Measure.module.css'

// The 3 photos the engine takes, and 6 of the measurements it estimates from them. Only the front one
// is required, so the other two frames are dashed.
const body = 'M5 24C6.8 26.3 3.8 34.3 5.5 38C7.2 41.7 11.8 44 15 46C18.3 48 22.3 48.2 25 50C27.7 51.8 29.3 52.7 31 57C32.7 61.3 33.5 69.3 35 76C36.5 82.7 38.1 89.7 40 97C41.9 104.3 44.8 114.2 46.5 120C48.2 125.8 49.7 128.7 50 132C50.3 135.3 49.3 139.2 48.5 140C47.7 140.8 46 139.7 45 137C44 134.3 44 129.8 42.5 124C41 118.2 38.2 109.3 36 102C33.8 94.7 31.3 86 29.5 80C27.7 74 26 65.7 25 66C24 66.3 24.3 76.3 23.5 82C22.8 87.7 20.7 94.3 20.5 100C20.3 105.7 21.6 110.3 22.5 116C23.4 121.7 25.5 127.7 26 134C26.5 140.3 26.3 145.3 25.5 154C24.8 162.7 22.3 177.7 21.5 186C20.8 194.3 21.8 196.5 21 204C20.2 211.5 16.9 225.2 16.5 231C16.1 236.8 18.9 237.1 18.5 239C18.1 240.9 15.9 242 14 242.5C12.1 243 8 243.9 7 242C6 240.1 8.1 237 8 231C7.9 225 6.8 213.5 6.5 206C6.3 198.5 7 194 6.5 186C6 178 4.6 164.5 3.5 158C2.4 151.5 1.2 147 0 147C-1.2 147 -2.4 151.5 -3.5 158C-4.6 164.5 -6 178 -6.5 186C-7 194 -6.3 198.5 -6.5 206C-6.8 213.5 -7.9 225 -8 231C-8.1 237 -6 240.1 -7 242C-8 243.9 -12.1 243 -14 242.5C-15.9 242 -18.1 240.9 -18.5 239C-18.9 237.1 -16.1 236.8 -16.5 231C-16.9 225.2 -20.2 211.5 -21 204C-21.8 196.5 -20.8 194.3 -21.5 186C-22.3 177.7 -24.8 162.7 -25.5 154C-26.3 145.3 -26.5 140.3 -26 134C-25.5 127.7 -23.4 121.7 -22.5 116C-21.6 110.3 -20.3 105.7 -20.5 100C-20.7 94.3 -22.8 87.7 -23.5 82C-24.3 76.3 -24 66.3 -25 66C-26 65.7 -27.7 74 -29.5 80C-31.3 86 -33.8 94.7 -36 102C-38.2 109.3 -41 118.2 -42.5 124C-44 129.8 -44 134.3 -45 137C-46 139.7 -47.7 140.8 -48.5 140C-49.3 139.2 -50.3 135.3 -50 132C-49.7 128.7 -48.2 125.8 -46.5 120C-44.8 114.2 -41.9 104.3 -40 97C-38.1 89.7 -36.5 82.7 -35 76C-33.5 69.3 -32.7 61.3 -31 57C-29.3 52.7 -27.7 51.8 -25 50C-22.3 48.2 -18.3 48 -15 46C-11.8 44 -7.2 41.7 -5.5 38C-3.8 34.3 -6.8 26.3 -5 24C-3.3 21.7 3.3 21.7 5 24Z'
const profile = 'M4 24C5.7 26.8 3.7 36 5 41C6.3 46 10.3 49.7 12 54C13.8 58.3 15.3 61.8 15.5 67C15.7 72.2 13.7 79.5 13 85C12.3 90.5 11.4 95.2 11.5 100C11.6 104.8 13.3 109 13.5 114C13.7 119 12.8 123.7 12.5 130C12.3 136.3 12.7 143 12 152C11.3 161 9.1 175.7 8.5 184C7.9 192.3 9.2 194.3 8.5 202C7.8 209.7 3.4 224 4.5 230C5.6 236 13.1 235.9 15 238C16.9 240.1 19.5 241.8 16 242.5C12.5 243.3 -2.1 243.4 -6 242.5C-9.9 241.6 -7.8 239.3 -7.5 237C-7.3 234.8 -4.2 234.2 -4.5 229C-4.8 223.8 -9.3 213 -9.5 206C-9.7 199 -5.4 194.7 -5.5 187C-5.6 179.3 -8.3 168 -10 160C-11.7 152 -15 145.3 -15.5 139C-16 132.7 -14.4 128 -13 122C-11.6 116 -7.5 109.3 -7 103C-6.5 96.7 -8.9 90.5 -10 84C-11.1 77.5 -13.6 70.2 -13.5 64C-13.4 57.8 -10.9 51.3 -9.5 47C-8.1 42.7 -5.8 41.8 -5 38C-4.3 34.2 -6.5 26.3 -5 24C-3.5 21.7 2.3 21.2 4 24Z'
const arm = 'M-4 53C-4.3 57.2 -6 70.3 -6 78C-6 85.7 -5.2 91.7 -4 99C-2.8 106.3 -0.3 115.8 1 122C2.3 128.2 2.8 133.8 4 136C5.3 138.2 8 137.5 8.5 135C9 132.5 7.9 127.2 7 121C6.1 114.8 3.8 105.2 3 98C2.3 90.8 2.3 85 2.5 78C2.7 71 3.8 59.7 4 56'

/** A name, how far down the photo it sits, and where its leader starts. */
const parts = [['shoulders', 50, 25], ['chest', 70, 24], ['waist', 98, 20.5], ['sleeve', 117, 44], ['hips', 136, 26], ['inside leg', 195, 0]] as const
const HEIGHT = 252

const Frame = ({ children, optional = false }: { children: React.ReactNode, optional?: boolean }) => (
  <svg viewBox={`-61 -1 122 ${HEIGHT}`} fill="none" aria-hidden="true">
    <rect x="-60" y="0" width="120" height={HEIGHT - 2} className={s.photo} data-optional={optional || undefined} />
    {children}
  </svg>
)

export function Measure() {
  return (
    <div className={s.wrap}>
      <div className={s.measure} role="img" aria-label="3 photos of a person: front, side and back. Only the front one is required. Lines on it mark 6 measurements: shoulders, chest, waist, hips, sleeve and inside leg.">
        <div className={s.front}>
          <Frame>
            <g className={s.body}><path d={body} /><ellipse cx="0" cy="17" rx="10.5" ry="13.5" /></g>
            <path className={s.leader} d={parts.map(([, y, x]) => `M${x} ${y}H60`).join('')} />
            <path className={s.line} d="M-25 50H25M-24 70H24M-20.5 98H20.5M-26 136H26M28 55 32.3 77 38 99 44.3 121M0 150V241" />
          </Frame>
          <span className={s.names}>{parts.map(([name, y]) => <span key={name} style={{ '--y': (y + 1) / HEIGHT } as CSSProperties}>{name}</span>)}</span>
          <span className={s.title}>front</span>
        </div>
        <div><Frame optional><g className={s.body}><path d={profile} /><ellipse cx="1" cy="17" rx="11.5" ry="13.5" /><path d={arm} /></g></Frame><span className={s.title}>side, optional</span></div>
        <div><Frame optional><g className={s.body}><path d={body} /><ellipse cx="0" cy="17" rx="10.5" ry="13.5" /></g></Frame><span className={s.title}>back, optional</span></div>
      </div>
    </div>
  )
}
