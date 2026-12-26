<template>
  <div class="page pt-12 md:pt-16">
    <h1 class="page-title enter">About</h1>
    <section class="mt-8 grid gap-8 md:grid-cols-[13rem_minmax(0,46rem)] md:gap-10 min-[1060px]:grid-cols-[19rem_minmax(0,46rem)]" aria-label="Introduction">
      <div class="portrait enter w-40 self-start md:w-full md:max-w-[15rem]" style="--i: 1">
        <Media name="yusuf-sq" alt="Yusuf Akinleye" :width="800" :height="800" :widths="[480, 800]" sizes="240px" eager />
      </div>
      <div class="enter space-y-4 text-[17px] text-text-secondary" style="--i: 2">
        <p class="text-[20px] leading-snug text-text md:text-[22px]">
          I'm Yusuf Akinleye, a backend engineer. I mostly write Go.
        </p>
        <p>
          At <NuxtLink to="/work/busha" class="quiet-link">Busha</NuxtLink> I work on business
          verification, stocks and staff tools. At <NuxtLink to="/work/rixl" class="quiet-link">Rixl</NuxtLink>
          I work on video encoding, billing and authentication. I've also built payment, delivery
          and health insurance systems.
        </p>
        <p>
          I founded <a :href="FOLDLABS" target="_blank" rel="noopener" class="quiet-link">FoldLabs</a>,
          my own studio, where I design products and write the code. I'm an engineer first.
        </p>
        <p>
          I also research AI, robotics and automation. I built a machine-learning fire detector
          that runs on a Raspberry Pi 4, and I'm learning
          <a href="https://ziglang.org/learn/" target="_blank" rel="noopener" class="quiet-link">Zig</a>.
        </p>
      </div>
    </section>

    <section class="rail mt-14" aria-labelledby="experience" data-reveal>
      <h2 id="experience" class="section-title">Experience</h2>
      <ul class="rows">
        <li v-for="r in roles" :key="r.org + r.title"><span class="when">{{ when(r) }}</span><span><b>{{ r.org }}</b> {{ r.title }}</span></li>
      </ul>
    </section>

    <section class="rail mt-10" aria-labelledby="education" data-reveal>
      <h2 id="education" class="section-title">Education</h2>
      <ul class="rows">
        <li><span class="when">2018 to 2024</span><span><b>University of Ilorin</b> B.Eng. Electrical and Electronics Engineering</span></li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import { roles, when } from '~/data/career'
import { FOLDLABS } from '~/data/site'

usePageSeo({
  title: 'About Yusuf Akinleye, backend engineer',
  description: 'Yusuf Akinleye is a backend engineer who works in Go at Busha and Rixl, and the founder of FoldLabs. Experience, education and contact links.',
  type: 'profile',
  graph: site => [
    { '@type': 'ProfilePage', url: `${site}/about`, name: 'About Yusuf Akinleye', mainEntity: personId(site) },
    ...personGraph(site),
  ],
})
</script>

<style scoped>
.rows li { display: grid; grid-template-columns: 7rem minmax(0, 1fr); gap: 1rem; }
.when { padding-top: 0.1rem; font-family: var(--font-mono); font-size: 14px; font-variant-numeric: tabular-nums; color: var(--color-text-muted); }

.portrait { aspect-ratio: 1; overflow: hidden; border-radius: var(--radius-panel); background: var(--color-bg-secondary); }
</style>
