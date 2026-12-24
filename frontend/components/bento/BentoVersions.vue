<template>
  <div class="versions">
    <ul>
      <li v-for="d in docs" :key="d.name" :data-tone="d.tone"><span>{{ d.name }}</span><span>{{ d.state }}</span></li>
    </ul>
    <p class="says" aria-live="polite">{{ says }}</p>
    <button type="button" class="pill" @click="step = (step + 1) % 3">{{ ['Send a new version', 'Approve it', 'Start again'][step] }}</button>
  </div>
</template>

<script setup lang="ts">
// An example of the behaviour, not a Busha screen: replacing a document adds a version, and
// the business stays verified while the new one is reviewed.
const step = ref(0)
const docs = computed(() => [
  { name: 'Version 1', state: step.value === 2 ? 'replaced' : 'approved', tone: step.value === 2 ? '' : 'good' },
  { name: 'Version 2', state: ['not sent', 'in review', 'approved'][step.value]!, tone: ['', 'wait', 'good'][step.value]! },
])
const says = computed(() => ['The business is verified.', 'Still verified while the new document is reviewed.', 'The new document is current. The old one is kept.'][step.value])
</script>

<style scoped>
.versions { display: flex; flex-direction: column; justify-content: flex-end; height: 100%; }
li { display: flex; justify-content: space-between; gap: 1rem; padding: 0.75rem 0; border-top: 1px solid var(--color-border); font-family: var(--font-mono); font-size: 14px; color: var(--color-text-secondary); }
li:last-child { border-bottom: 1px solid var(--color-border); }
[data-tone='good'] span:last-child { color: var(--tile); }
[data-tone='wait'] span:last-child { color: var(--color-accent-text); }
.says { min-height: 3em; margin: 0.9rem 0; font-size: 15px; line-height: 1.5; }
.pill { align-self: flex-start; }
</style>
