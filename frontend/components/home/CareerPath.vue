<template>
  <div>
    <div class="head">
      <h2 id="path" class="section-title">The path so far</h2>
      <button v-if="!reduced" type="button" class="play" @click="toggle">
        <Icon :name="playing ? 'lucide:pause' : 'lucide:play'" class="h-4 w-4" aria-hidden="true" />{{ playing ? 'Pause' : 'Play the years' }}
      </button>
    </div>
    <div class="chart" :style="{ '--n': years.length }">
      <div class="years" role="group" aria-label="Highlight a year">
        <button v-for="y in years" :key="y" type="button" :aria-pressed="year === y" @click="pick(y)">
          <!-- One text node to a screen reader ("2019"); narrow screens show "19". -->
          <span class="century">{{ String(y).slice(0, 2) }}</span>{{ String(y).slice(2) }}
        </button>
      </div>
      <ul>
        <li v-for="r in roles" :key="r.org + r.title" :class="{ off: year && !active(r) }">
          <p><b>{{ r.org }}</b> <span>{{ r.title }}</span><span class="sr-only">, {{ when(r) }}</span></p>
          <div class="lane" aria-hidden="true"><i :class="{ open: r.to === null }" :style="{ gridColumn: `${r.from - first + 1} / ${(r.to ?? last) - first + 2}` }" /></div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useReducedMotion } from '~/composables/useReducedMotion'
import { roles, when, type Role } from '~/data/career'

const first = Math.min(...roles.map(r => r.from))
const last = Math.max(...roles.map(r => r.to ?? r.from))
const years = Array.from({ length: last - first + 1 }, (_, i) => first + i)

const reduced = useReducedMotion()
const year = ref<number | null>(null)
const playing = ref(false)
const active = (r: Role) => year.value !== null && r.from <= year.value && year.value <= (r.to ?? last)

let timer: ReturnType<typeof setInterval> | undefined
function stop() {
  clearInterval(timer)
  playing.value = false
}
function pick(y: number) {
  stop()
  year.value = year.value === y ? null : y
}
function toggle() {
  if (playing.value) return stop()
  playing.value = true
  year.value = first
  timer = setInterval(() => {
    if (year.value === last) {
      stop()
      year.value = null
    } else year.value = (year.value ?? first) + 1
  }, 1300)
}
watch(reduced, on => { if (on) stop() })
onBeforeUnmount(stop)
</script>

<style scoped>
.head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.play { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 44px; padding: 0 1rem; border: 1px solid var(--color-border); border-radius: 999px; font-size: 15px; }
.chart { margin-top: 1.25rem; }
.years, .lane { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); }
.years button { min-height: 44px; text-align: left; font-family: var(--font-mono); font-size: 14px; color: var(--color-text-muted); border-left: 1px solid var(--color-border); padding-left: 0.5rem; transition: color 160ms ease; }
.years button[aria-pressed='true'] { color: var(--color-text); border-left-color: var(--color-accent); box-shadow: inset 0 2px 0 var(--color-accent); }
.century { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
li { padding: 0.55rem 0; border-top: 1px solid var(--color-border); transition: opacity 250ms ease; }
li.off { opacity: 0.35; }
p { font-size: 15px; line-height: 1.4; color: var(--color-text-secondary); }
b { font-weight: 600; color: var(--color-text); }
.lane { margin-top: 0.4rem; }
.lane i { height: 10px; border-radius: 3px; background: var(--color-text); }
/* Still going: the bar fades out instead of ending. */
.lane i.open { background: linear-gradient(90deg, var(--color-accent) 40%, transparent); }
@media (min-width: 800px) {
  .years { margin-left: 24rem; }
  .century { position: static; width: auto; height: auto; clip-path: none; }
  li { display: grid; grid-template-columns: 24rem minmax(0, 1fr); align-items: center; }
  .lane { margin: 0; }
}
@media (hover: hover) { .years button:hover { color: var(--color-text); } }
@media (prefers-reduced-motion: reduce) { li, .years button { transition: none; } }
</style>
