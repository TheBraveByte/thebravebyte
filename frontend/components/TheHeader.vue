<template>
  <header class="site-header"><div class="page-wide flex h-16 items-center justify-between">
    <NuxtLink to="/" class="flex items-center gap-2.5 py-3 font-mono text-[14px] text-text" aria-label="Yusuf Akinleye, home">
      <LogoMark :size="20" draw />
      <span class="hidden font-sans text-[15px] font-semibold sm:inline" aria-hidden="true">Yusuf Akinleye</span>
    </NuxtLink>
    <nav aria-label="Main" class="flex items-center gap-3 font-mono text-[13px] text-text-secondary min-[380px]:gap-4 min-[380px]:text-[14px] md:gap-5">
      <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" :class="{ 'is-active': route.path.startsWith(item.to) }" class="py-3 hover:text-text">{{ item.label }}</NuxtLink>
      <!-- A plain anchor: a router link to a hash on "/" would read as active on the home page. -->
      <a href="/#contact" class="py-3 hover:text-text">Contact</a>
      <button
        type="button"
        class="-mx-3 flex h-11 w-11 items-center justify-center rounded-full hover:text-text"
        :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
        @click="toggleTheme"
      >
        <Icon :name="isDark ? 'lucide:sun' : 'lucide:moon'" class="h-4 w-4" />
      </button>
    </nav>
  </div></header>
</template>

<script setup lang="ts">
const route = useRoute()
const colorMode = useColorMode()
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const isDark = computed(() => mounted.value && colorMode.value === 'dark')
const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
const navItems = [
  { to: '/work', label: 'Work' },
  { to: '/writing', label: 'Writing' },
  { to: '/about', label: 'About' },
]
</script>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 30; border-bottom: 1px solid var(--color-border); background: color-mix(in srgb, var(--color-bg) 86%, transparent); backdrop-filter: blur(14px); }
.is-active { color: var(--color-text); }
</style>
