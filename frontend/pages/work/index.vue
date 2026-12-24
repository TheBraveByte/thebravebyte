<template>
  <div class="page pt-12 md:pt-16">
    <h1 class="page-title enter">Work</h1>
    <p class="lead enter mt-4" style="--i: 1">
      The companies I've worked for, the studio I founded, my own projects, and client systems.
    </p>

    <section class="mt-12" aria-labelledby="companies">
      <h2 id="companies" class="section-title" data-reveal>Companies</h2>
      <ul class="tiles two">
        <BentoTile
          v-for="(w, i) in companies" :key="w.slug" :to="`/work/${w.slug}`" :accent="w.slug === 'busha' || w.slug === 'rixl' ? w.slug : 'venture'"
          :kicker="`${w.role} · ${w.years}`" :title="w.name" :text="w.what"
        >
          <!-- Current roles carry the detail; earlier ones stay short. -->
          <ul v-if="i < 2" class="did"><li v-for="d in w.did.slice(0, 3)" :key="d">{{ d }}</li></ul>
          <p v-else class="did">{{ w.myRole }}</p>
        </BentoTile>
      </ul>
    </section>

    <section class="rail mt-14" aria-labelledby="founder" data-reveal>
      <h2 id="founder" class="section-title">Founder</h2>
      <div>
        <h3 class="text-[1.5rem] leading-tight tracking-[-0.025em]">FoldLabs</h3>
        <p class="mt-2 text-text-secondary">
          Since 2026. I build products there and work through their interface and design as well as
          the code. I'm an engineer first.
        </p>
        <OutLink :href="FOLDLABS" label="foldlabs.pro" class="act font-medium" />
      </div>
    </section>

    <section class="mt-14" aria-labelledby="independent">
      <h2 id="independent" class="section-title" data-reveal>Independent projects</h2>
      <ul class="tiles three">
        <BentoTile
          v-for="w in independent" :key="w.slug" :to="`/work/${w.slug}`" :accent="w.slug === 'babit' ? 'ai' : 'independent'"
          :kicker="`${w.status} · ${w.years}`" :title="w.name" :text="w.what"
        ><p class="stack">{{ w.stack }}</p></BentoTile>
      </ul>
    </section>

    <section class="mt-14" aria-labelledby="clients">
      <h2 id="clients" class="section-title" data-reveal>Client work</h2>
      <p class="mt-1 text-text-secondary" data-reveal>These systems are private, so they are listed by what they do.</p>
      <ClientWork class="mt-5" data-reveal />
    </section>
  </div>
</template>

<script setup lang="ts">
import { FOLDLABS } from '~/data/site'
import { work } from '~/data/work'

const companies = work.filter(w => w.kind === 'company')
const independent = work.filter(w => w.kind === 'independent')

usePageSeo({
  title: 'Work: Busha, Rixl and independent projects',
  description: 'Backend work by Yusuf Akinleye: business verification at Busha, video encoding and billing at Rixl, independent Go projects, and private client systems.',
  graph: site => [
    {
      '@type': 'CollectionPage',
      url: `${site}/work`,
      name: 'Work',
      about: personId(site),
      mainEntity: { '@type': 'ItemList', itemListElement: [...companies, ...independent].map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.name, url: `${site}/work/${w.slug}` })) },
    },
  ],
})
</script>

<style scoped>
.tiles { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.75rem; margin-top: 1rem; }
.did { display: grid; gap: 0.6rem; font-size: 15px; line-height: 1.5; color: var(--color-text-secondary); }
ul.did li { padding-top: 0.6rem; border-top: 1px solid var(--color-border); }
.stack { font-family: var(--font-mono); font-size: 13px; color: var(--color-text-muted); }
@media (min-width: 700px) { .tiles { gap: 1rem; } .two { grid-template-columns: 1fr 1fr; } }
@media (min-width: 900px) { .three { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
