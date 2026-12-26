<template>
  <header class="page">
    <div class="bar">
      <NuxtLink to="/" class="brand" aria-label="Yusuf Akinleye, home"><LogoMark /><span>Yusuf Akinleye</span></NuxtLink>
      <nav aria-label="Main">
        <NuxtLink v-for="item in nav" :key="item.to" :to="item.to" :class="{ 'is-active': route.path.startsWith(item.to) }">{{ item.label }}</NuxtLink>
      </nav>
      <div class="actions">
        <!-- Both states are in the page and CSS shows one, so the label is right before the app starts. -->
        <button type="button" class="pill-line theme" :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'" @click="toggleTheme">
          <span class="when-dark"><Icon name="lucide:sun" class="h-4 w-4" aria-hidden="true" /><span class="word">Light</span></span>
          <span class="when-light"><Icon name="lucide:moon" class="h-4 w-4" aria-hidden="true" /><span class="word">Dark</span></span>
        </button>
        <span class="email" v-html="email" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { nav, address } from '~/data/site'

// Raw HTML for the same reason as in SocialLinks: Cloudflare rewrites email links it can see.
const email = `<!--email_off--><a href="mailto:${address}" class="pill" aria-label="Email Yusuf"><span class="word">Email</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7"/></svg></a><!--/email_off-->`

const route = useRoute()
const colorMode = useColorMode()
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const isDark = computed(() => mounted.value && colorMode.value === 'dark')
const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<style scoped>
.bar { display: flex; flex-wrap: wrap; align-items: center; column-gap: 0.75rem; padding: 0.6rem 0; border-bottom: 1px solid var(--color-border); }
.brand { display: flex; align-items: center; gap: 0.65rem; min-height: 44px; margin-right: auto; font-weight: 600; }
.actions { display: flex; gap: 0.5rem; }
nav { display: flex; order: 1; flex-basis: 100%; gap: 1.5rem; }
nav a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 500; color: var(--color-text-secondary); text-underline-offset: 6px; }
nav a.is-active { color: var(--color-text); text-decoration: underline; text-decoration-color: var(--color-accent); text-decoration-thickness: 2px; }
.theme span { display: inline-flex; align-items: center; gap: 0.5rem; }
.when-dark, .dark .when-light { display: none !important; }
.dark .when-dark { display: inline-flex !important; }
.email { display: inline-flex; }
@media (hover: hover) { nav a:hover { color: var(--color-text); } }
/* Phones: the links take a second row and the two buttons keep only their icons. */
@media (max-width: 639px) {
  .word, .email :deep(.word) { display: none !important; }
  .theme, .email :deep(.pill) { justify-content: center; width: 44px; padding: 0; }
}
@media (min-width: 640px) {
  .bar { padding: 1rem 0; }
  nav { order: 0; flex-basis: auto; margin-right: 0.75rem; }
}
</style>
