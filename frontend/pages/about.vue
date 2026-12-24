<template>
  <div class="page pt-12 md:pt-16">
    <h1 class="page-title enter">About</h1>
    <section class="mt-8 grid gap-8 md:grid-cols-[13rem_minmax(0,46rem)] md:gap-10 min-[1060px]:grid-cols-[19rem_minmax(0,46rem)]" aria-label="Introduction">
      <div class="portrait enter w-40 self-start md:w-full md:max-w-[15rem]" style="--i: 1">
        <span class="portrait-frame" aria-hidden="true" />
        <div class="portrait-photo">
          <Media name="yusuf-sq" alt="Yusuf Akinleye" :width="800" :height="800" :widths="[480, 800]" sizes="240px" eager />
        </div>
      </div>
      <div class="enter space-y-4 text-[17px] text-text-secondary" style="--i: 2">
        <p class="text-[20px] leading-snug tracking-[-0.01em] text-text md:text-[22px]">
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
          where I build products and work through their interface and design decisions. I'm an
          engineer first, with an active interest in product and design.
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
.rows li { display: grid; grid-template-columns: 7rem minmax(0, 1fr); gap: 1rem; padding: 0.7rem 0; border-top: 1px solid var(--color-border); line-height: 1.45; color: var(--color-text-secondary); }
.rows li:first-child { padding-top: 0; border-top: 0; }
.rows b { display: block; font-weight: 600; color: var(--color-text); }
.when { padding-top: 0.1rem; font-family: var(--font-mono); font-size: 14px; font-variant-numeric: tabular-nums; color: var(--color-text-muted); }

/* Square, grey portrait. On hover an orange line scans down it once, like a
   sensor sweep, while the photo eases in and its offset frame steps out. */
.portrait { position: relative; }
.portrait-frame {
  position: absolute; inset: 0; border: 1px solid var(--color-border); border-radius: 6px;
  transform: translate(8px, 8px); transition: transform 500ms var(--ease-out), border-color 300ms ease;
}
.portrait-photo { position: relative; aspect-ratio: 1; overflow: hidden; border-radius: 6px; background: var(--color-bg-secondary); }
.portrait-photo :deep(img) { transition: transform 900ms var(--ease-out); }
.portrait-photo::after {
  /* Full-height layer with the scan line on its bottom edge and a faint trail above it;
     sliding the layer moves the line from the top of the photo to the bottom. */
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to bottom, transparent 70%, color-mix(in srgb, var(--color-accent) 18%, transparent) calc(100% - 2px), var(--color-accent) calc(100% - 2px));
  opacity: 0; transform: translateY(-100%);
}
@media (hover: hover) and (pointer: fine) {
  .portrait:hover .portrait-frame { transform: translate(12px, 12px); border-color: var(--color-accent); }
  .portrait:hover .portrait-photo :deep(img) { transform: scale(1.04); }
  .portrait:hover .portrait-photo::after { animation: scan 1100ms var(--ease-out) forwards; }
}
@keyframes scan {
  0% { opacity: 0; transform: translateY(-100%); }
  12% { opacity: 1; }
  88% { opacity: 1; }
  100% { opacity: 0; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .portrait-frame, .portrait-photo :deep(img) { transition: none; }
  .portrait:hover .portrait-photo::after { animation: none; }
}
</style>
