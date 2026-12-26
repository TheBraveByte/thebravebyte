<template>
  <div>
    <div class="pick" role="group" aria-label="Paymax delivery service, before and after">
      <button type="button" :aria-pressed="!after" @click="after = false">Before</button>
      <button type="button" :aria-pressed="after" @click="after = true">After</button>
    </div>
    <div class="map" :data-after="after">
      <div class="app"><b>Main application</b><span>other domains</span><span v-if="after" class="in">delivery</span></div>
      <div v-if="!after" class="side"><b>Delivery service</b><span v-for="d in ['Kafka', 'OPA', 'Elasticsearch']" :key="d">{{ d }}</span></div>
    </div>
    <p class="says" aria-live="polite">{{ after ? 'One process to deploy. Delivery keeps its boundary in the code.' : 'Two services, and three more systems to keep running.' }}</p>
  </div>
</template>

<script setup lang="ts">
const after = ref(false)
</script>

<style scoped>
.pick { display: inline-flex; padding: 0.2rem; border-radius: 999px; background: var(--color-bg-secondary); }
.pick button { min-height: 44px; padding: 0 1rem; border-radius: 999px; font-size: 15px; color: var(--color-text-secondary); }
.pick button[aria-pressed='true'] { background: var(--color-text); color: var(--color-bg); }
.map { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-top: 0.9rem; min-height: 9.5rem; }
.map[data-after='true'] { grid-template-columns: 1fr; }
.app, .side { display: flex; flex-direction: column; gap: 0.35rem; padding: 0.8rem; border: 1px solid color-mix(in srgb, var(--tile) 45%, var(--color-border)); border-radius: var(--radius-inner); background: color-mix(in srgb, var(--tile) 9%, var(--color-surface)); }
.side { border-style: dashed; }
b { font-size: 14px; font-weight: 600; line-height: 1.3; }
.map span { width: fit-content; padding: 0.15rem 0.5rem; border-radius: 0.35rem; background: var(--color-surface); font-family: var(--font-mono); font-size: 13px; color: var(--color-text-secondary); }
.in { margin-top: auto; box-shadow: 0 0 0 1px var(--tile); }
.says { min-height: 3em; margin-top: 0.75rem; font-size: 15px; line-height: 1.5; color: var(--color-text-secondary); }
@media (prefers-reduced-motion: no-preference) {
  .in { animation: land 500ms var(--ease-out); }
}
@keyframes land { from { opacity: 0; transform: translateX(6rem); } }
</style>
