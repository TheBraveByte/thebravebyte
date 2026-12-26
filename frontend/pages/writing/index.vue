<template>
  <div class="page pt-12 md:pt-16">
    <h1 class="page-title enter">Writing</h1>
    <p class="lead enter mt-4" style="--i: 1">
      Notes are short write-ups of one engineering decision. Articles are longer pieces on Go
      and backend systems, published on Hashnode.
    </p>

    <section class="rail mt-12" aria-labelledby="w-notes">
      <h2 id="w-notes" class="section-title" data-reveal>Notes</h2>
      <ul class="rows">
        <li v-for="note in notes" :key="note.slug" data-reveal>
          <NuxtLink :to="`/writing/${note.slug}`" class="entry"><b>{{ note.title }}</b>{{ note.lesson }}</NuxtLink>
        </li>
      </ul>
    </section>

    <section class="rail mt-12" aria-labelledby="w-articles">
      <h2 id="w-articles" class="section-title" data-reveal>Articles</h2>
      <div>
        <ul v-if="articles.length" class="rows">
          <li v-for="a in articles" :key="a.href" data-reveal>
            <a :href="a.href" target="_blank" rel="noopener" class="entry">
              <b>{{ a.title }} <Icon name="lucide:arrow-up-right" class="arrow-ur inline h-4 w-4" aria-hidden="true" /></b>{{ a.excerpt }}
              <time class="mt-1 block font-mono text-[14px] text-text-muted" :datetime="a.date">{{ fmt(a.date) }}</time>
            </a>
          </li>
        </ul>
        <p v-else class="text-[16px] text-text-secondary">
          The article list couldn't be loaded just now. Everything is on
          <a :href="HASHNODE_BLOG" target="_blank" rel="noopener" class="quiet-link text-text">Hashnode</a>.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { notes } from '~/utils/notes'
import { HASHNODE_BLOG, parseFeed, type Article } from '~/utils/hashnode'

// Read on the server; on Vercel the page is regenerated hourly (see routeRules), so a new
// Hashnode post shows up here without a redeploy.
const { data } = await useAsyncData<Article[]>('hashnode', async () => {
  try {
    return parseFeed(await $fetch<string>(`${HASHNODE_BLOG}/rss.xml`, { responseType: 'text', timeout: 8000, retry: 3, retryDelay: 500 }))
  } catch {
    return []
  }
}, { default: () => [] })
const articles = computed(() => data.value ?? [])

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

usePageSeo({
  title: 'Writing on Go and backend systems',
  description: 'Engineering notes and articles by Yusuf Akinleye on Go, Postgres, payments, video encoding and moving a service back into the main application.',
})
</script>

<style scoped>
.entry { display: block; }
@media (hover: hover) { .entry:hover b { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; } }
</style>
