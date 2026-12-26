<template>
  <li class="cell" :class="{ 'is-dim': dim }" :style="{ '--area': area }" data-reveal>
    <article class="tile" :class="[`tile-${layout}`, { 'is-link': to }]" :style="{ '--tile': `var(--accent-${accent})` }">
      <div class="copy">
        <p class="kicker">{{ kicker }}</p>
        <h3>
          <NuxtLink v-if="to" :to="to" class="cover">{{ title }}</NuxtLink>
          <template v-else>{{ title }}</template>
        </h3>
        <p v-if="text" class="text">{{ text }}</p>
        <slot name="more" />
      </div>
      <div v-if="$slots.default" class="visual"><slot /></div>
      <Icon v-if="to" name="lucide:arrow-up-right" class="go" aria-hidden="true" />
    </article>
  </li>
</template>

<script setup lang="ts">
import { bentoFilter } from '~/utils/bento'

const props = withDefaults(defineProps<{
  area?: string
  kicker: string
  title: string
  text?: string
  to?: string
  kinds?: string[]
  accent?: 'busha' | 'rixl' | 'venture' | 'client' | 'independent' | 'studio' | 'writing' | 'ai'
  // stack: copy above the artefact. rise: artefact above the copy. split: side by side when wide.
  layout?: 'stack' | 'rise' | 'split'
}>(), { layout: 'stack', accent: 'independent', kinds: () => [] })

const filter = inject(bentoFilter, ref('Everything'))
const dim = computed(() => filter.value !== 'Everything' && !props.kinds.includes(filter.value))
</script>

<style scoped>
.cell { min-width: 0; }
.tile {
  position: relative; display: flex; flex-direction: column; height: 100%; overflow: hidden;
  border: 1px solid var(--color-border); border-radius: var(--radius-panel);
  background: linear-gradient(180deg, color-mix(in srgb, var(--tile) 7%, var(--color-surface)), var(--color-surface) 65%);
  transition: opacity 300ms ease, border-color 200ms ease;
}
.is-dim .tile { opacity: 0.3; }
.copy { padding: 1.35rem 1.35rem 0; }
.kicker { font-family: var(--font-mono); font-size: 13px; line-height: 1.4; color: var(--tile); }
.is-link .kicker { padding-right: 2rem; }
h3 { margin-top: 0.45rem; font-size: 1.35rem; font-weight: 600; line-height: 1.2; letter-spacing: -0.015em; text-wrap: balance; }
.text { margin-top: 0.55rem; font-size: 16px; line-height: 1.5; color: var(--color-text-secondary); max-width: 46ch; }
.visual { position: relative; flex: 1; min-width: 0; padding: 1.25rem 1.35rem 1.35rem; }
/* The whole tile is the link's target, except a visual with controls: there a near miss
   on a button must not open another page. */
.visual:has(button) { z-index: 2; }
.cover::after { content: ''; position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
.cover:focus-visible { outline: none; }
.tile:has(.cover:focus-visible) { outline: 2px solid var(--tile); outline-offset: 3px; }
.tile :deep(button) { position: relative; z-index: 2; }
.go { position: absolute; top: 1.3rem; right: 1.25rem; width: 1.1rem; height: 1.1rem; color: var(--color-text-muted); transition: transform 220ms var(--ease-out), color 200ms ease; }
@media (hover: hover) and (pointer: fine) {
  .is-link:hover { border-color: color-mix(in srgb, var(--tile) 55%, var(--color-border)); }
  .is-link:hover .go { transform: translate(2px, -2px); color: var(--tile); }
}
.tile-rise .visual { order: -1; padding-bottom: 0; }
.tile-rise .copy { padding-bottom: 1.35rem; }
.tile-rise .go { top: auto; bottom: 1.3rem; }
@media (min-width: 700px) {
  .cell { grid-area: var(--area); }
  .tile-split { flex-direction: row; }
  .tile-split .copy { flex: 0 0 44%; padding-bottom: 1.35rem; }
  .tile-split .visual { display: flex; flex-direction: column; justify-content: center; padding: 1.6rem 1.35rem 1.35rem 0.5rem; }
  h3 { font-size: 1.5rem; }
}
@media (max-width: 699px) { .is-dim { display: none; } }
@media (prefers-reduced-motion: reduce) { .tile, .go { transition: none; } }
</style>
