<template>
  <div class="page pt-14 md:pt-20">
    <div class="read-progress" aria-hidden="true" />
    <div class="offset">
      <!-- Engineering note, from the repo's stories/ folder -->
      <article>
        <header class="enter">
          <h1 class="text-[28px] font-semibold leading-[1.15] tracking-[-0.035em] md:text-[32px]">{{ note.title }}</h1>
          <p class="mt-3 font-mono text-[14px] text-text-muted">{{ note.context }}</p>
        </header>
        <div class="prose-content enter mt-10" style="--i: 2">
          <MarkdownRenderer :content="note.body" />
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { findNote } from '~/utils/notes'

const route = useRoute()
const found = findNote(String(route.params.slug))
// Articles moved to Hashnode; the two that lived here redirect there (nuxt.config routeRules).
if (!found) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const note = found

useSeoMeta({
  title: `${note.title} | Yusuf Akinleye`,
  ogTitle: note.title,
  description: note.context,
  ogDescription: note.context,
  ogType: 'article',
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
