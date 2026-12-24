<template>
  <nav aria-label="Breadcrumb" class="enter font-mono text-[14px] text-text-muted">
    <ol class="flex flex-wrap items-center gap-x-2">
      <li><NuxtLink :to="to" class="inline-flex min-h-11 items-center underline decoration-border underline-offset-[5px] hover:text-text">{{ label }}</NuxtLink></li>
      <li aria-hidden="true">/</li>
      <li aria-current="page" class="text-text-secondary">{{ current }}</li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
defineProps<{ to: string, label: string, current: string }>()
</script>
