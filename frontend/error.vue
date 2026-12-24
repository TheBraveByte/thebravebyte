<template>
  <NuxtLayout>
    <div class="page pt-12 md:pt-16">
      <p class="font-mono text-[14px] text-text-muted">{{ error?.statusCode ?? 404 }}</p>
      <h1 class="page-title mt-2">
        {{ error?.statusCode === 404 ? 'This page isn\'t here.' : 'Something went wrong.' }}
      </h1>
      <p class="lead mt-4">
        Try the <NuxtLink to="/" class="quiet-link">home</NuxtLink>, <NuxtLink to="/work" class="quiet-link">work</NuxtLink> or
        <NuxtLink to="/writing" class="quiet-link">writing</NuxtLink> pages.
      </p>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
useSeoMeta({ title: `${props.error?.statusCode === 404 ? 'Not found' : 'Something went wrong'} | Yusuf Akinleye`, robots: 'noindex' })
</script>
