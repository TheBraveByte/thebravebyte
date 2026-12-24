<template>
  <div class="browser" :data-human="human">
    <div class="chrome"><i /><i /><i /><span aria-live="polite">{{ human ? 'You have control' : 'Agent is driving' }}</span></div>
    <div class="view" aria-hidden="true">
      <p>name <b /></p><p>email <b /></p><p>plan <em>monthly</em></p>
      <Icon name="lucide:mouse-pointer-2" class="cursor" />
    </div>
    <button type="button" class="pill" @click="human = !human">{{ human ? 'Hand it back' : 'Take over' }}</button>
  </div>
</template>

<script setup lang="ts">
const human = ref(false)
</script>

<style scoped>
.browser { overflow: hidden; border: 1px solid var(--color-border); border-radius: 0.8rem; background: var(--color-bg); transition: border-color 250ms ease; }
.browser[data-human='true'] { border-color: var(--color-accent); }
.chrome { display: flex; align-items: center; gap: 0.3rem; padding: 0.55rem 0.75rem; border-bottom: 1px solid var(--color-border); font-family: var(--font-mono); font-size: 12px; color: var(--color-text-secondary); }
.chrome i { width: 7px; height: 7px; border-radius: 50%; background: var(--color-border); }
.chrome span { margin-left: auto; }
.view { position: relative; padding: 0.8rem 0.75rem 0.2rem; font-family: var(--font-mono); font-size: 13px; color: var(--color-text-muted); }
.view p { display: flex; align-items: center; gap: 0.6rem; padding: 0.15rem 0; }
/* Personal data is blacked out before a screenshot leaves the process. */
.view b { width: 7rem; height: 0.8rem; border-radius: 2px; background: var(--color-text); opacity: 0.85; }
.view em { font-style: normal; color: var(--color-text); }
.cursor { position: absolute; left: 62%; top: 62%; width: 1.25rem; height: 1.25rem; color: var(--tile); transition: transform 700ms var(--ease-out), color 250ms ease; }
.browser[data-human='true'] .cursor { color: var(--color-accent); transform: translate(2.5rem, -2.4rem); }
.pill { min-height: 44px; padding: 0 1rem; border-radius: 999px; background: var(--color-text); color: var(--color-bg); font-size: 14px; font-weight: 600; transition: transform 120ms var(--ease-out); }
.pill:active { transform: scale(0.97); }
.pill { margin: 0.6rem 0.75rem 0.75rem; }
@media (prefers-reduced-motion: reduce) { .browser, .cursor, .pill { transition: none; } }
</style>
