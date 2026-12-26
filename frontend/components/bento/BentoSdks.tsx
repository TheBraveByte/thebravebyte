import type { CSSProperties } from 'react'
import s from './BentoSdks.module.css'

// github.com/rixlhq: rixl-go, rixl-js, rixl-python, rixl-php, rixl-ruby, rixl-java, rixl-csharp, rixl-rust.
const sdks = ['Go', 'TypeScript', 'Python', 'PHP', 'Ruby', 'Java', 'C#', 'Rust']

// One line leaves the spec and splits to a stop for each SDK.
export const BentoSdks = () => (
  <div className={s.sdks} role="img" aria-label={`One API spec generates 8 SDKs: ${sdks.join(', ')}`}>
    <div className={s.spec}><span>one API spec</span><i /></div>
    <ul className={s.list}>{sdks.map((sdk, i) => <li key={sdk} style={{ '--n': i } as CSSProperties}><i />{sdk}</li>)}</ul>
  </div>
)
