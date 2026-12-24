<template>
  <article v-if="item" class="page pt-8 md:pt-12">
    <Crumbs to="/work" label="Work" :current="item.name" />
    <h1 class="page-title enter mt-3" style="--i: 1">{{ item.name }}</h1>
    <p class="enter mt-4 max-w-[42rem] text-[1.25rem] leading-snug text-text" style="--i: 2">{{ item.what }}</p>
    <p class="lead enter mt-3" style="--i: 3">{{ item.myRole }}</p>
    <p v-if="item.links.length" class="enter mt-3 flex flex-wrap gap-x-6 font-medium" style="--i: 4">
      <OutLink v-for="l in item.links" :key="l.href" v-bind="l" class="act" />
    </p>

    <dl class="facts enter mt-10" style="--i: 5">
      <div v-for="row in facts" :key="row.k"><dt>{{ row.k }}</dt><dd>{{ row.v }}</dd></div>
    </dl>

    <section class="rail mt-12" aria-labelledby="did" data-reveal>
      <h2 id="did" class="section-title">{{ item.years.endsWith('now') ? 'What I work on' : 'What I built' }}</h2>
      <ul class="lines"><li v-for="d in item.did" :key="d">{{ d }}</li></ul>
    </section>

    <section class="rail mt-10" aria-labelledby="wrong">
      <h2 id="wrong" class="section-title" data-reveal>When things go wrong</h2>
      <ol><WhenThen v-for="(r, i) in item.risks" :key="r.when" :risk="r" data-reveal :style="{ '--i': i + 1 }" /></ol>
    </section>

    <section v-if="item.note" class="rail mt-10" aria-labelledby="note" data-reveal>
      <h2 id="note" class="section-title">Read more</h2>
      <p><NuxtLink :to="`/writing/${item.note}`" class="quiet-link">{{ noteTitle }}</NuxtLink></p>
    </section>

    <div v-if="item.diagram" data-reveal class="media mt-12 flex items-center justify-center p-4 md:p-8"><PipelineDiagram class="max-w-[640px]" /></div>
    <div v-else-if="item.media" data-reveal="wipe" class="mt-12">
      <div class="media aspect-[16/10]"><Media v-bind="item.media" sizes="(min-width: 1184px) 1120px, 100vw" /></div>
    </div>

    <nav class="mt-12 flex justify-between gap-6 font-medium" aria-label="More work">
      <NuxtLink to="/work" class="act"><Icon name="lucide:arrow-left" class="arrow-l h-4 w-4" aria-hidden="true" />All work</NuxtLink>
      <NuxtLink :to="`/work/${next.slug}`" class="act text-right">Next: {{ next.name }}<Icon name="lucide:arrow-right" class="arrow-r h-4 w-4" aria-hidden="true" /></NuxtLink>
    </nav>
  </article>
</template>

<script setup lang="ts">
import { work, findWork } from '~/data/work'
import { findNote } from '~/utils/notes'

const route = useRoute()
const found = findWork(String(route.params.slug))
if (!found) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const item = found

const next = work[(work.findIndex(w => w.slug === item.slug) + 1) % work.length]!
const noteTitle = item.note ? findNote(item.note)?.title : ''

const facts = [
  { k: 'Role', v: item.role },
  { k: 'Type', v: item.context },
  { k: 'When', v: item.duration ? `${item.years}. ${item.duration}.` : item.years },
  { k: 'Built with', v: item.stack },
]

usePageSeo({
  title: `${item.name}: ${item.headline.charAt(0).toLowerCase()}${item.headline.slice(1)}`,
  description: `${item.what} ${item.myRole}`,
  graph: (site) => {
    const source = item.links.find(l => l.label === 'View source')
    const url = `${site}/work/${item.slug}`
    return [
      crumbs(site, [['Work', '/work'], [item.name, `/work/${item.slug}`]]),
      // Code is only claimed where a visitor can open it. Everything else is a page about work.
      source
        ? { '@type': 'SoftwareSourceCode', name: item.name, description: item.what, url, codeRepository: source.href, programmingLanguage: 'Go', author: personId(site) }
        : { '@type': 'WebPage', name: item.name, description: item.what, url, author: personId(site) },
    ]
  },
})
</script>

<style scoped>
.facts { display: grid; gap: 1rem 2rem; padding: 1.35rem; border: 1px solid var(--color-border); border-radius: 1.25rem; background: var(--color-surface); }
.facts dt { font-family: var(--font-mono); font-size: 13px; color: var(--color-text-muted); }
.facts dd { margin-top: 0.15rem; line-height: 1.45; }
.lines li { padding: 0.75rem 0; border-top: 1px solid var(--color-border); line-height: 1.55; color: var(--color-text-secondary); }
.lines li:first-child { padding-top: 0; border-top: 0; }
@media (min-width: 560px) { .facts { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1060px) { .facts { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
</style>
