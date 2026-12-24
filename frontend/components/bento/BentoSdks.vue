<template>
  <svg viewBox="0 0 360 260" role="img" aria-label="Service definitions generate one API spec, and the spec generates eight SDKs" class="sdks">
    <g fill="none" stroke="var(--color-border)" stroke-width="1.5">
      <path d="M107 130H130" />
      <path v-for="y in rows" :key="y" :d="`M214 130 C241 130 241 ${y} 268 ${y}`" />
    </g>
    <g class="flow" fill="none" stroke="var(--tile)" stroke-width="2" stroke-linecap="round">
      <path d="M107 130H130" pathLength="100" />
      <path v-for="(y, i) in rows" :key="y" :d="`M214 130 C241 130 241 ${y} 268 ${y}`" pathLength="100" :style="{ animationDelay: `${0.5 + i * 0.07}s` }" />
    </g>
    <g font-family="var(--font-mono)" font-size="14" text-anchor="middle" fill="var(--color-text)">
      <rect x="1" y="98" width="106" height="64" rx="12" fill="var(--color-surface)" stroke="var(--color-border)" />
      <text x="54" y="126" font-size="13">service</text><text x="54" y="145" font-size="13">definitions</text>
      <rect x="130" y="98" width="84" height="64" rx="12" fill="color-mix(in srgb, var(--tile) 14%, var(--color-surface))" stroke="var(--tile)" />
      <text x="172" y="135">one spec</text>
      <g v-for="(y, i) in rows" :key="y">
        <rect x="268" :y="y - 11" width="90" height="22" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
        <text x="313" :y="y + 4.5" font-size="13" fill="var(--color-text-secondary)">SDK {{ i + 1 }}</text>
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
const rows = Array.from({ length: 8 }, (_, i) => 18 + i * 32)
</script>

<style scoped>
.sdks { display: block; width: 100%; height: auto; }
.flow path { stroke-dasharray: 18 200; stroke-dashoffset: 24; }
@media (prefers-reduced-motion: no-preference) {
  /* Three passes once the tile is on screen, then still. */
  [data-in] .flow path { animation: run 3.6s var(--ease-out) 3; }
}
@keyframes run { 0% { stroke-dashoffset: 24; } 45%, 100% { stroke-dashoffset: -110; } }
</style>
