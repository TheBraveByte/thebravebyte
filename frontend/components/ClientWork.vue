<template>
  <ul class="clients">
    <li v-for="c in clientWork" :key="c.what">
      <b>{{ c.what }}</b>
      <span class="meta">{{ c.role }}, {{ c.years }}</span>
      <p>{{ c.text }}</p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { clientWork } from '~/data/work'
</script>

<style scoped>
.clients { display: grid; column-gap: 2.5rem; }
li { padding: 0.9rem 0; border-top: 1px solid var(--color-border); font-size: 16px; line-height: 1.45; }
b { display: block; font-weight: 600; }
.meta { font-size: 14px; color: var(--color-text-muted); }
p { margin-top: 0.3rem; line-height: 1.5; font-size: 15px; color: var(--color-text-secondary); }
@media (min-width: 900px) { .clients { grid-template-columns: 1fr 1fr; } }
</style>
