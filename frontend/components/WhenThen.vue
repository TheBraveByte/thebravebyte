<template>
  <li class="py-4 first:pt-0">
    <p class="text-[16px] font-semibold leading-snug text-text">
      When {{ risk.when }},
    </p>
    <p class="mt-1 grid grid-cols-[1.25rem_1fr] text-[16px] leading-relaxed text-text-secondary">
      <span class="when-arrow text-accent-text" aria-hidden="true">→</span>
      <span>
        {{ risk.then }}
      </span>
    </p>
  </li>
</template>

<script setup lang="ts">
import type { Risk } from '~/data/work'
defineProps<{ risk: Risk }>()
</script>
