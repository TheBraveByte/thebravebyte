// True when the visitor asks for less motion. False during SSR, then kept in sync.
export function useReducedMotion() {
  const reduced = ref(false)
  let query: MediaQueryList | undefined
  const sync = () => { reduced.value = !!query?.matches }
  onMounted(() => {
    query = matchMedia('(prefers-reduced-motion: reduce)')
    sync()
    query.addEventListener('change', sync)
  })
  onBeforeUnmount(() => query?.removeEventListener('change', sync))
  return reduced
}
