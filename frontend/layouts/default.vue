<template>
  <div class="flex min-h-[100dvh] flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-bg focus:px-3 focus:py-2 focus:text-sm"
    >
      Skip to content
    </a>
    <TheHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <!-- The home page ends with the same contact links, so its footer keeps only the menu. -->
    <footer class="page mt-24">
      <div class="flex flex-wrap items-center justify-between gap-x-10 border-t border-border py-6 text-[15px] text-text-secondary">
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-6">
            <li v-for="item in [{ to: '/', label: 'Home' }, ...nav]" :key="item.to"><NuxtLink :to="item.to" class="inline-flex min-h-11 items-center hover:text-text">{{ item.label }}</NuxtLink></li>
          </ul>
        </nav>
        <SocialLinks v-if="route.path !== '/'" />
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { nav } from '~/data/site'

const route = useRoute()
</script>
