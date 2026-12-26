<template>
  <div>
    <div ref="bar" class="filters hide-scrollbar" role="group" aria-label="Highlight work by kind">
      <button v-for="f in filters" :key="f" type="button" :aria-pressed="active === f" @click="pick(f)">{{ f }}</button>
    </div>
    <p class="sr-only" aria-live="polite">{{ active === 'Everything' ? 'Showing everything' : `Highlighting ${active}` }}</p>
    <ul class="bento"><slot /></ul>
  </div>
</template>

<script setup lang="ts">
import { bentoFilter } from '~/utils/bento'
// Filtering dims what doesn't match instead of removing it, so the composition holds. On a
// phone, where the grid is one column, tiles that don't match are hidden.
defineProps<{ filters: string[] }>()
const active = defineModel<string>({ default: 'Everything' })
provide(bentoFilter, active)

// The bar stays in view while the grid scrolls. On a phone, picking a filter shortens the page,
// so go back to where the matching tiles start.
const bar = ref<HTMLElement>()
async function pick(f: string) {
  active.value = f
  const top = bar.value?.parentElement?.getBoundingClientRect().top ?? 0
  if (top >= 0 || !matchMedia('(max-width: 699px)').matches) return
  await nextTick()
  window.scrollTo({ top: scrollY + top, behavior: 'instant' })
}
</script>

<style scoped>
.filters { position: sticky; top: 0; z-index: 20; display: flex; gap: 0.35rem; overflow-x: auto; margin: 0 -1.25rem 0.75rem; padding: 0.6rem 1.25rem; background: color-mix(in srgb, var(--color-bg) 92%, transparent); backdrop-filter: blur(14px); }
.filters button { flex: none; min-height: 44px; padding: 0 1rem; border: 1px solid transparent; border-radius: 999px; font-size: 15px; color: var(--color-text-secondary); transition: background-color 180ms ease, color 180ms ease; }
.filters button[aria-pressed='true'] { background: var(--color-bg-secondary); border-color: var(--color-border); color: var(--color-text); }
@media (hover: hover) { .filters button:hover { color: var(--color-text); } }

.bento { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.75rem; }
@media (min-width: 700px) {
  .bento {
    gap: 1rem;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      'busha rixl'
      'babit babit'
      'eazyfit paymax'
      'formats writing'
      'ai ai'
      'about about'
      'clients clients';
  }
}
/* Wide: current employers first as equal halves, then 2/3 + 1/3, halves, then two rows
   beside a tall column. No two neighbouring rows share a split. */
@media (min-width: 1060px) {
  .bento {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    grid-template-areas:
      'busha busha busha rixl rixl rixl'
      'babit babit babit babit eazyfit eazyfit'
      'paymax paymax paymax formats formats formats'
      'writing writing ai ai ai ai'
      'writing writing about about about about'
      'clients clients clients clients clients clients';
  }
}
</style>
