<template>
  <div class="escrow">
    <p class="total"><span>{{ paid }}%</span> released to the stylist</p>
    <div class="track" aria-hidden="true">
      <i style="flex: 70" :data-on="stage > 0" /><i style="flex: 30" :data-on="stage > 1" />
    </div>
    <div class="marks" aria-hidden="true"><span style="flex: 70">acceptance</span><span style="flex: 30">delivery</span></div>
    <p class="says" aria-live="polite">{{ says }}</p>
    <button type="button" class="pill" @click="next">{{ action }}</button>
  </div>
</template>

<script setup lang="ts">
// Eazyfit's two-stage escrow, and the guard against a payout event that arrives twice.
const stage = ref<0 | 1 | 2>(0)
const replayed = ref(false)
const paid = computed(() => [0, 70, 100][stage.value])
const action = computed(() => stage.value === 0 ? 'Accept the order' : stage.value === 1 ? 'Confirm delivery' : replayed.value ? 'Start again' : 'Send that event twice')
const says = computed(() => replayed.value
  ? 'Ignored. That order and stage already has a payout.'
  : ['The customer has paid. The money is held.', 'First stage recorded.', 'Second stage recorded.'][stage.value])
function next() {
  if (stage.value === 0) stage.value = 1
  else if (stage.value === 1) stage.value = 2
  else if (!replayed.value) replayed.value = true
  else { stage.value = 0; replayed.value = false }
}
</script>

<style scoped>
.escrow { display: flex; flex-direction: column; justify-content: flex-end; height: 100%; }
.total { font-size: 15px; color: var(--color-text-secondary); }
.total span { display: block; font-size: 3.5rem; font-weight: 500; line-height: 1; letter-spacing: -0.05em; color: var(--color-text); }
.track { display: flex; gap: 4px; margin-top: 1rem; }
.track i { position: relative; height: 14px; overflow: hidden; border-radius: 4px; background: color-mix(in srgb, var(--tile) 16%, transparent); }
.track i::after { content: ''; position: absolute; inset: 0; background: var(--tile); transform: scaleX(0); transform-origin: 0 50%; transition: transform 600ms var(--ease-out); }
.track i[data-on='true']::after { transform: none; }
.marks { display: flex; gap: 4px; margin-top: 0.4rem; font-family: var(--font-mono); font-size: 12px; line-height: 1.35; color: var(--color-text-muted); }
.says { min-height: 3em; margin: 0.9rem 0; font-size: 15px; line-height: 1.5; }
.pill { min-height: 44px; padding: 0 1rem; border-radius: 999px; background: var(--color-text); color: var(--color-bg); font-size: 14px; font-weight: 600; transition: transform 120ms var(--ease-out); }
.pill:active { transform: scale(0.97); }
.pill { align-self: flex-start; }
@media (prefers-reduced-motion: reduce) { .track i::after, .pill { transition: none; } }
</style>
