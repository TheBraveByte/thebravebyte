<template>
  <div class="page">
    <section class="hero" aria-labelledby="hero">
      <p class="enter font-mono text-[13px] text-text-muted md:text-[14px]">Yusuf Akinleye · backend engineer · Go</p>
      <h1 id="hero" class="rise-words" :aria-label="lines.join(' ')">
        <span v-for="(line, l) in lines" :key="l" class="line" aria-hidden="true">
          <template v-for="(word, i) in line.split(' ')" :key="i"><span class="w"><span :style="{ '--i': l * 2 + i }">{{ word }}</span></span>{{ ' ' }}</template>
        </span>
      </h1>
      <p class="enter lede" style="--i: 6">
        At Busha, a Nigerian digital-asset exchange, I work on business verification and stocks. At
        Rixl, a video platform, I work on encoding, billing and authentication.
      </p>
      <p class="enter mt-4 flex flex-wrap gap-x-7 font-medium" style="--i: 7">
        <a href="#gallery" class="act">Explore my work <Icon name="lucide:arrow-down" class="h-4 w-4" aria-hidden="true" /></a>
        <a href="#how-i-use-ai" class="act" @click="filter = 'Everything'">How I use AI <Icon name="lucide:arrow-down" class="h-4 w-4" aria-hidden="true" /></a>
        <a href="#contact" class="act">Get in touch <Icon name="lucide:arrow-down" class="h-4 w-4" aria-hidden="true" /></a>
      </p>
    </section>

    <section class="enter" style="--i: 8" aria-labelledby="work"><HomeWorkExhibit /></section>

    <section class="block" aria-labelledby="gallery">
      <h2 id="gallery" class="statement" data-reveal>
        What I've worked on. <span>Companies first, then my own projects and client work.</span>
      </h2>
      <BentoGrid v-model="filter" :filters="['Everything', 'Companies', 'AI systems', 'Independent', 'Client work', 'Writing']" class="mt-6">
        <BentoTile
          area="busha" accent="busha" :kinds="['Companies']" to="/work/busha"
          :kicker="`Busha · ${busha.years}`" :title="busha.headline"
          text="Businesses can replace a document without losing their verified status, and staff review each version."
        ><BentoVersions /></BentoTile>

        <BentoTile
          area="rixl" accent="rixl" :kinds="['Companies']" to="/work/rixl"
          :kicker="`Rixl · ${rixl.years}`" :title="rixl.headline"
          text="I wrote the distributed encoding and most of the billing, and started all eight SDKs."
        ><BentoSdks /></BentoTile>

        <BentoTile
          area="babit" accent="ai" layout="stack" :kinds="['AI systems', 'Independent']" to="/work/babit"
          kicker="babit · live demo" :title="babit.headline"
          text="Records what an agent did and the signed permission that allowed it. Anyone can check a receipt offline."
        >
          <button type="button" class="shot" aria-label="Enlarge the babit receipt" @click="zoom?.showModal()">
            <Media v-bind="babit.shot!" class="shot-light" :sizes="shotSizes" />
            <Media v-bind="babit.shotDark!" class="shot-dark" :sizes="shotSizes" />
          </button>
        </BentoTile>

        <BentoTile
          area="eazyfit" accent="venture" :kinds="['Companies']" to="/work/eazyfit"
          kicker="Eazyfit · 2025 to 2026" title="Escrow for a tailoring marketplace"
          text="The stylist is paid in two stages. A repeated event can't record a second payout."
        ><BentoEscrow /></BentoTile>

        <BentoTile
          area="formats" accent="independent" layout="rise" :kinds="['Independent']" to="/work/bloom-parser"
          kicker="bloom-parser · open source" title="One document model for 11 formats"
          text="Images, PDFs and spreadsheets in, one structured document out."
        ><BentoFormats /></BentoTile>

        <BentoTile
          area="paymax" accent="venture" layout="split" :kinds="['Companies']" to="/work/paymax"
          kicker="Paymax · part-time" title="Moving a service back into the main app"
          text="The team chose to consolidate. I moved delivery in one change and dropped three dependencies."
        ><BentoMerge /></BentoTile>

        <BentoTile area="writing" accent="writing" :kinds="['Writing']" kicker="Writing" title="Engineering notes">
          <ul class="notes">
            <li v-for="n in notes" :key="n.slug"><NuxtLink :to="`/writing/${n.slug}`"><b>{{ n.short }}</b><span>{{ n.lesson }}</span></NuxtLink></li>
            <li><a href="https://earthly.dev/blog/mail-server-API-goroutines-gmail/" target="_blank" rel="noopener"><b>Building a concurrent mail server API <Icon name="lucide:arrow-up-right" class="arrow-ur inline h-3.5 w-3.5" aria-hidden="true" /></b><span>Published by Earthly, 2023.</span></a></li>
          </ul>
          <NuxtLink to="/writing" class="act mt-2 text-[15px]">All writing <Icon name="lucide:arrow-right" class="arrow-r h-4 w-4" aria-hidden="true" /></NuxtLink>
        </BentoTile>

        <BentoTile
          area="takeover" accent="ai" :kinds="['AI systems', 'Independent']"
          kicker="Browser agent · private build" title="Taking over from a browser agent"
          text="A person watches live and can step in. Personal data is redacted before a screenshot leaves."
        ><BentoTakeover /></BentoTile>

        <BentoTile
          id="how-i-use-ai" area="ai" accent="ai" :kinds="['AI systems']"
          kicker="Working practice" title="How I review code with AI"
          text="AI suggests what to check. I read the code and decide."
        >
          <ol class="split-list">
            <li><b>AI</b><span>Maps the pull request to its task</span></li>
            <li><b>AI</b><span>Lists the gaps</span></li>
            <li><b>AI</b><span>Suggests failure cases</span></li>
            <li class="me"><b>Me</b><span>Read the diff</span></li>
            <li class="me"><b>Me</b><span>Check the tests</span></li>
          </ol>
        </BentoTile>

        <BentoTile
          area="about" accent="studio" layout="split" to="/about"
          kicker="About" title="Founder of FoldLabs"
          text="I build products there and work on their design as well as the code. I studied electrical and electronics engineering at the University of Ilorin."
        >
          <div class="portrait"><Media name="yusuf-sq" alt="Yusuf Akinleye" :width="800" :height="800" :widths="[480, 800]" sizes="(min-width: 700px) 420px, 90vw" /></div>
        </BentoTile>

        <BentoTile area="clients" accent="client" :kinds="['Client work']" kicker="Client work" title="Private systems, listed by what they do">
          <ClientWork />
        </BentoTile>
      </BentoGrid>
    </section>

    <dialog ref="zoom" class="zoom" aria-label="The babit console, enlarged" @click="zoom?.close()">
      <button type="button" class="zoom-close font-mono text-[14px]" autofocus>Close</button>
      <div class="zoom-frame">
        <Media v-bind="babit.shotFull!" class="shot-light" sizes="(min-width: 1500px) 1440px, 96vw" />
        <Media v-bind="babit.shotFullDark!" class="shot-dark" sizes="(min-width: 1500px) 1440px, 96vw" />
      </div>
    </dialog>

    <section class="block" aria-labelledby="path" data-reveal><HomeCareerPath /></section>

    <section class="block" aria-labelledby="contact" data-reveal>
      <h2 id="contact" class="statement">Want to talk about a system? <span>Email is the best way to reach me.</span></h2>
      <SocialLinks class="mt-4 text-[15px] text-text-secondary" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { findWork } from '~/data/work'
import { summary } from '~/data/site'
import { notes } from '~/utils/notes'

const lines = ['Reliable backends.', 'AI that knows when to stop.']
const babit = findWork('babit')!
const rixl = findWork('rixl')!
const busha = findWork('busha')!
const filter = ref('Everything')
const shotSizes = '(min-width: 1060px) 700px, 92vw'
const zoom = ref<HTMLDialogElement>()

usePageSeo({
  title: 'Yusuf Akinleye | Backend engineer: Go, payments, video',
  description: summary,
  graph: site => [
    { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: 'Yusuf Akinleye', inLanguage: 'en', author: personId(site) },
    ...personGraph(site),
  ],
})
</script>

<style scoped>
.hero { padding: 3rem 0 2.5rem; }
h1 { margin-top: 0.9rem; font-size: clamp(2.35rem, 7.4vw, 5rem); font-weight: 600; line-height: 1.03; letter-spacing: -0.05em; }
.line { display: block; text-wrap: balance; }
.lede { max-width: 42rem; margin-top: 1.1rem; font-size: 1.125rem; line-height: 1.5; color: var(--color-text-secondary); }
.block { margin-top: 5.5rem; }
/* The bright half states it, the quiet half turns it. */
.statement { max-width: 24ch; font-size: clamp(1.75rem, 3.6vw, 2.75rem); font-weight: 600; line-height: 1.1; letter-spacing: -0.04em; text-wrap: balance; }
.statement span { color: var(--color-text-muted); }

.shot { position: absolute !important; inset: 1.25rem 0 0 1.35rem; overflow: hidden; border-radius: 0.8rem 0 0 0; box-shadow: 0 0 0 1px var(--color-border); cursor: zoom-in; }
.shot :deep(img) { object-position: left top; transition: transform 700ms var(--ease-out); }
.notes li { border-top: 1px solid var(--color-border); }
.notes a { display: block; padding: 0.85rem 0; }
.notes b { display: block; font-weight: 600; line-height: 1.35; }
.notes a > span { display: block; margin-top: 0.2rem; font-size: 15px; line-height: 1.45; color: var(--color-text-secondary); }
.split-list li { display: grid; grid-template-columns: 2.4rem 1fr; padding: 0.55rem 0; border-top: 1px solid var(--color-border); font-size: 15px; line-height: 1.4; color: var(--color-text-secondary); }
.split-list b { font-family: var(--font-mono); font-size: 13px; font-weight: 500; line-height: 1.6; color: var(--accent-ai); }
.split-list .me, .split-list .me b { color: var(--color-text); }
.split-list .me b { color: var(--color-accent-text); }
.portrait { aspect-ratio: 16 / 10; overflow: hidden; border-radius: 0.8rem; }
.portrait :deep(img) { object-position: 50% 25%; }
@media (hover: hover) {
  .shot:hover :deep(img) { transform: scale(1.02); }
  .notes a:hover b { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
}
@media (max-width: 1059px) { .shot { position: relative !important; inset: auto; display: block; width: calc(100% + 1.35rem); margin-right: -1.35rem; margin-bottom: -1.35rem; aspect-ratio: 1600 / 969; } }
@media (min-width: 700px) {
  .hero { padding: 4.5rem 0 3.5rem; }
  .block { margin-top: 8rem; }
  .ledger li { grid-template-columns: minmax(0, 1fr) 11rem 7rem; }
}
@media (min-width: 700px) and (max-width: 1059px) { .ledger li { grid-template-columns: 1fr auto; } .ledger b { grid-column: 1 / -1; } }
@media (prefers-reduced-motion: reduce) { .shot :deep(img) { transition: none; } }
</style>
