import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce), print'

function subscribe(onChange: () => void) {
  const list = matchMedia(query)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}

// True when the visitor asks for less motion, and on paper. False during SSR, then kept in sync.
export const useReducedMotion = () => useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false)
