<template>
  <!-- The YA monogram from the prototype. The orange dot marks where the arms of the Y meet. -->
  <svg viewBox="0 0 48 48" class="mark" aria-hidden="true">
    <rect x="1" y="1" width="46" height="46" rx="13" fill="var(--color-bg-secondary)" stroke="var(--color-border)" stroke-width="1.3" />
    <path d="M9 11 17 21 25 11M17 21v16M22 37 31 11l8 26M26 28h10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" />
    <circle cx="17" cy="21" r="2.8" fill="var(--color-accent)" />
  </svg>
</template>

<style scoped>
.mark { flex: none; width: 2.25rem; height: 2.25rem; }
</style>
