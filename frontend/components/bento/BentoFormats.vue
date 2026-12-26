<template>
  <div class="formats" aria-hidden="true">
    <span v-for="(f, i) in ['image', 'pdf', 'xlsx', 'text']" :key="f" class="in" :style="{ '--n': i }">{{ f }}</span>
    <div class="doc"><b>Document</b><i /><i /><i /></div>
  </div>
</template>

<style scoped>
/* Four kinds of file sit behind one document, and gather into it on hover. */
.formats { position: relative; height: 100%; min-height: 13.5rem; }
.in {
  position: absolute; left: calc(var(--n) * 22%); top: calc(4% + var(--n) * 5%); width: 5rem; height: 6.6rem; padding: 0.5rem 0.6rem;
  border: 1px solid color-mix(in srgb, var(--tile) 45%, var(--color-border)); border-radius: var(--radius-inner); background: var(--color-surface);
  font-family: var(--font-mono); font-size: 13px; color: var(--tile);
  transform: rotate(calc((var(--n) - 1.5) * 5deg)); transition: transform 500ms var(--ease-out);
}
.doc { position: absolute; right: 0; bottom: 0; width: 8.5rem; padding: 0.8rem 0.9rem 1rem; border-radius: var(--radius-inner); background: var(--tile); color: var(--color-bg); box-shadow: 0 0 0 5px var(--color-surface); }
.doc b { display: block; font-size: 15px; font-weight: 600; }
.doc i { display: block; height: 3px; margin-top: 0.55rem; border-radius: 2px; background: currentColor; opacity: 0.45; }
.doc i:last-child { width: 60%; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .tile:hover .in { transform: translate(calc((3 - var(--n)) * 14px), 10px) rotate(0deg); }
}
@media (prefers-reduced-motion: reduce) { .in { transition: none; } }
</style>
