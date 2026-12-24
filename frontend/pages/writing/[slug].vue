<template>
  <article class="page pt-8 md:pt-12">
    <div class="read-progress" aria-hidden="true" />
    <!-- Engineering note, from the repo's stories/ folder -->
    <Crumbs to="/writing" label="Writing" :current="note.short" />
    <h1 class="page-title enter mt-3 max-w-[22ch]" style="--i: 1">{{ note.title }}</h1>
    <div class="rail mt-10">
      <p class="enter mb-6 text-[15px] leading-relaxed text-text-muted md:mb-0" style="--i: 2">
        By <NuxtLink to="/about" class="quiet-link">Yusuf Akinleye</NuxtLink><br>
        <time :datetime="note.date">{{ fmt(note.date) }}</time><br>
        {{ note.context }}
      </p>
      <div class="prose-content enter" style="--i: 3"><MarkdownRenderer :content="note.body" /></div>
    </div>
    <p class="mt-12"><NuxtLink to="/writing" class="act font-medium"><Icon name="lucide:arrow-left" class="arrow-l h-4 w-4" aria-hidden="true" />All writing</NuxtLink></p>
  </article>
</template>

<script setup lang="ts">
import { findNote } from '~/utils/notes'

const route = useRoute()
const found = findNote(String(route.params.slug))
// Articles moved to Hashnode; the two that lived here redirect there (nuxt.config routeRules).
if (!found) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const note = found

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

usePageSeo({
  title: note.title,
  description: note.summary,
  type: 'article',
  published: note.date,
  graph: site => [
    crumbs(site, [['Writing', '/writing'], [note.short, `/writing/${note.slug}`]]),
    { '@type': 'TechArticle', headline: note.title, description: note.summary, datePublished: note.date, inLanguage: 'en', url: `${site}/writing/${note.slug}`, image: `${site}/og.png`, author: { '@type': 'Person', ...personId(site), name: 'Yusuf Akinleye', url: `${site}/` } },
  ],
})
</script>

<style>
/* Notes are plain prose and lists (stories/*.md). */
.prose-content { font-size: 18px; line-height: 1.7; color: var(--color-text-secondary); }
.prose-content p { margin-bottom: 1.2em; }
/* Problem, Context, Decision...: rendered as record labels. */
.prose-content h2 {
  margin: 2.2em 0 0.5em; font-family: var(--font-mono); font-size: 14px; font-weight: 400;
  letter-spacing: 0; color: var(--color-text-muted);
}
.prose-content h2:first-child { margin-top: 0; }
.prose-content ul, .prose-content ol { margin-bottom: 1.2em; padding-left: 1.3em; }
.prose-content ul { list-style: disc; }
.prose-content ol { list-style: decimal; }
.prose-content li { margin-bottom: 0.4em; }
.prose-content li::marker { color: var(--color-text-muted); }
.prose-content strong { color: var(--color-text); font-weight: 600; }
.prose-content a { color: var(--color-text); text-decoration: underline; text-decoration-color: var(--color-border); text-underline-offset: 4px; }
.prose-content a:hover { text-decoration-color: var(--color-text); }
</style>
