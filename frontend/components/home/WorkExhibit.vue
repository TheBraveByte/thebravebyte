<template>
  <div>
    <div class="bar">
      <h2 id="work" class="section-title">Selected work</h2>
      <div class="seg" role="tablist" aria-label="Selected work" @keydown="onKey">
        <button
          v-for="(m, i) in modes" :id="`ex-tab-${i}`" :key="m.tab" ref="tabs" type="button" role="tab"
          :aria-selected="mode === i" aria-controls="ex-panel" :tabindex="mode === i ? 0 : -1" @click="choose(i)"
        >{{ m.tab }}</button>
      </div>
    </div>

    <div id="ex-panel" class="exhibit" :data-mode="mode" role="tabpanel" :aria-labelledby="`ex-tab-${mode}`">
      <div class="art">
        <HomeStreamCanvas :mode="mode" :progress="mode === 0 ? sent / SIZE : 1" :paused="paused" />
        <button v-if="!reduced" type="button" class="freeze" :aria-label="paused ? 'Play artwork' : 'Pause artwork'" @click="paused = !paused">
          <Icon :name="paused ? 'lucide:play' : 'lucide:pause'" class="h-4 w-4" />
        </button>
      </div>

      <div class="legend">
        <p class="kicker">{{ modes[mode]!.kicker }}</p>
        <h3>{{ title }}</h3>
        <p class="deck">{{ modes[mode]!.deck }}</p>

        <!-- Upload: what survives a dropped connection -->
        <div v-if="mode === 0" class="demo">
          <div class="choice" role="group" aria-label="Upload method">
            <button type="button" :aria-pressed="resumable" @click="setMethod(true)">Resumable</button>
            <button type="button" :aria-pressed="!resumable" @click="setMethod(false)">Single request</button>
          </div>
          <div class="readout"><span aria-live="polite">{{ uploadStatus }}</span><span>{{ sent }} / {{ SIZE }} MiB</span></div>
          <input v-model.number="sent" type="range" min="0" :max="SIZE" step="10" aria-label="Simulated server offset in MiB" @input="stopUpload">
          <div class="actions">
            <button type="button" class="primary" @click="toggleUpload">
              <Icon :name="sent === SIZE ? 'lucide:rotate-ccw' : sending ? 'lucide:pause' : 'lucide:play'" class="h-4 w-4" aria-hidden="true" />{{ uploadAction }}
            </button>
            <OutLink :href="modes[0]!.href" :label="modes[0]!.link" class="out" />
          </div>
        </div>

        <!-- Video: a worker dies mid-encode -->
        <div v-else-if="mode === 1" class="demo">
          <div class="choice" role="group" aria-label="How the video is encoded">
            <button type="button" :aria-pressed="split" @click="setSplit(true)">Short ranges</button>
            <button type="button" :aria-pressed="!split" @click="setSplit(false)">Whole video</button>
          </div>
          <ul class="rows">
            <li v-for="r in crashRows" :key="r.name" :data-tone="r.tone"><span>{{ r.name }}</span><span>{{ r.state }}</span></li>
          </ul>
          <p class="verdict" aria-live="polite">{{ crashVerdict }}</p>
          <div class="actions">
            <button type="button" class="primary" @click="crash">{{ crashStep === 'done' ? 'Crash it again' : 'Crash a worker' }}</button>
            <NuxtLink :to="modes[1]!.href" class="out inline-flex items-center gap-1.5">{{ modes[1]!.link }}<Icon name="lucide:arrow-right" class="arrow-r h-4 w-4" aria-hidden="true" /></NuxtLink>
          </div>
        </div>

        <!-- Payout: an answer nobody recognises -->
        <div v-else class="demo">
          <div class="choice" role="group" aria-label="The vendor answers">
            <button v-for="a in answers" :key="a.id" type="button" :aria-pressed="answer === a.id" @click="answer = a.id">{{ a.label }}</button>
          </div>
          <ul class="rows">
            <li><span>vendor said</span><span>{{ current.raw }}</span></li>
            <li :data-tone="current.tone"><span>payout state</span><span>{{ current.state }}</span></li>
          </ul>
          <p class="verdict" aria-live="polite">{{ current.next }}</p>
          <div class="actions">
            <NuxtLink :to="modes[2]!.href" class="primary">{{ modes[2]!.link }}<Icon name="lucide:arrow-right" class="arrow-r h-4 w-4" aria-hidden="true" /></NuxtLink>
          </div>
        </div>

        <p class="note">{{ modes[mode]!.note }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useReducedMotion } from '~/composables/useReducedMotion'
type Mode = 0 | 1 | 2
const modes = [
  {
    tab: 'Upload', kicker: 'Rixl / Go SDK', link: 'View the code', href: 'https://github.com/rixlhq/rixl-go/pull/37',
    deck: 'I added resumable uploads to the Go SDK. After a dropped connection, the upload continues from the last byte the server confirmed.',
    note: 'Simulation. No file is uploaded. The server side was not live yet when this merged.',
  },
  {
    tab: 'Video', kicker: 'Rixl / video encoding', link: 'Read the decision', href: '/writing/one-range-one-retry',
    deck: 'I built the stages that split a video into short ranges, encode them on many workers and join the result. Try crashing one.',
    note: 'Simulation. No Rixl system is contacted.',
  },
  {
    tab: 'Payout', kicker: 'Remittance ledger / independent project', link: 'Read the decision', href: '/writing/unsure-is-not-failed',
    deck: 'Once a wallet is paid, the money is gone. So an answer the system can\'t read gets its own state.',
    note: 'Simulation. The vendor messages are examples.',
  },
]

const reduced = useReducedMotion()
const mode = ref<Mode>(0)
const paused = ref(false)
const tabs = ref<HTMLButtonElement[]>([])

function choose(i: number) {
  mode.value = i as Mode
  stopUpload()
}
function onKey(e: KeyboardEvent) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
  const to = e.key === 'Home' ? 0 : e.key === 'End' ? modes.length - 1 : step ? (mode.value + step + modes.length) % modes.length : -1
  if (to < 0) return
  e.preventDefault()
  choose(to)
  tabs.value[to]?.focus()
}

const timers: ReturnType<typeof setTimeout>[] = []
const clearTimers = () => timers.splice(0).forEach(clearTimeout)

// Upload
const SIZE = 420
const sent = ref(300)
const sending = ref(false)
const resumable = ref(true)
let ticker: ReturnType<typeof setInterval> | undefined
function stopUpload() {
  clearInterval(ticker)
  sending.value = false
}
function toggleUpload() {
  if (sending.value) return stopUpload()
  // A single request has nothing to resume from: it starts again from zero.
  if (sent.value === SIZE || !resumable.value) sent.value = 0
  sending.value = true
  ticker = setInterval(() => {
    sent.value = Math.min(sent.value + 10, SIZE)
    if (sent.value === SIZE) stopUpload()
  }, 140)
}
function setMethod(on: boolean) {
  stopUpload()
  resumable.value = on
  if (sent.value === 0 || sent.value === SIZE) sent.value = 300
}
const uploadStatus = computed(() => sent.value === SIZE ? 'Complete' : sending.value ? 'Uploading' : sent.value === 0 ? 'Ready' : 'Interrupted')
const uploadAction = computed(() => sent.value === SIZE ? 'Replay' : sending.value ? 'Interrupt' : sent.value === 0 ? 'Start upload' : resumable.value ? 'Resume upload' : 'Start over')

// Video
const split = ref(true)
const crashStep = ref<'idle' | 'first' | 'done'>('idle')
function setSplit(on: boolean) {
  clearTimers()
  split.value = on
  crashStep.value = 'idle'
}
function crash() {
  clearTimers()
  crashStep.value = 'first'
  timers.push(setTimeout(() => { crashStep.value = 'done' }, reduced.value ? 0 : 800))
}
const crashRows = computed(() => {
  if (crashStep.value === 'idle') return [{ name: 'finished work', state: 'most of it', tone: '' }, { name: 'worker', state: 'encoding', tone: '' }]
  if (crashStep.value === 'first') return [{ name: 'finished work', state: 'most of it', tone: '' }, { name: 'worker', state: 'stopped', tone: 'bad' }]
  return split.value
    ? [{ name: 'finished work', state: 'kept', tone: 'good' }, { name: 'to encode again', state: 'one range', tone: 'good' }]
    : [{ name: 'finished work', state: 'lost', tone: 'bad' }, { name: 'to encode again', state: 'the whole video', tone: 'bad' }]
})
const crashVerdict = computed(() => crashStep.value !== 'done'
  ? (split.value ? 'Many workers, one short range each.' : 'One worker, the whole file.')
  : split.value ? 'Another worker takes that range. The rest is kept.' : 'The encode starts again from zero.')

// Payout
const answers = [
  { id: 'paid', label: 'Paid', raw: '"SUCCESS"', state: 'succeeded', tone: 'good', next: 'Settled in its own transaction.' },
  { id: 'declined', label: 'Declined', raw: '"REJECTED"', state: 'declined', tone: '', next: 'Known to have failed, so it is safe to try another way.' },
  { id: 'unknown', label: 'Something else', raw: '"PRC_09"', state: 'unsure', tone: 'warn', next: 'Not resent and not rerouted. The system asks the vendor what happened first.' },
] as const
const answer = ref<(typeof answers)[number]['id']>('unknown')
const current = computed(() => answers.find(a => a.id === answer.value)!)

const title = computed(() => {
  if (mode.value === 1) return 'One range, one retry'
  if (mode.value === 2) return 'Unsure is not failed'
  if (sent.value === SIZE) return 'Upload complete'
  if (sending.value) return `Sending, ${Math.round((sent.value / SIZE) * 100)}%`
  return sent.value === 0 ? 'Ready to send' : `Dropped at ${Math.round((sent.value / SIZE) * 100)}%`
})

onBeforeUnmount(() => {
  clearTimers()
  clearInterval(ticker)
})
</script>

<style scoped>
.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem 1rem; }
.seg { display: flex; padding: 0.2rem; border-radius: 999px; background: var(--color-bg-secondary); }
.seg button { min-height: 44px; padding: 0 1rem; border-radius: 999px; font-size: 15px; color: var(--color-text-secondary); transition: background-color 200ms ease, color 200ms ease; }
.seg button[aria-selected='true'] { background: var(--color-text); color: var(--color-bg); }

/* Dark in both themes: the artwork is light on black. */
.exhibit {
  --halo: oklch(0.32 0.135 260 / 0.7); --glow: #7cc4ff;
  position: relative; display: grid; grid-template-columns: minmax(0, 1fr); margin-top: 1rem; overflow: hidden;
  border: 1px solid var(--color-border); border-radius: var(--radius-panel); color: #f8f8f8;
  background: radial-gradient(ellipse at 80% 55%, var(--halo), transparent 53%), #080a0f;
}
.exhibit[data-mode='1'] { --halo: oklch(0.36 0.18 300 / 0.6); --glow: #c9a6ff; }
.exhibit[data-mode='2'] { --halo: oklch(0.39 0.14 48 / 0.55); --glow: #ffb169; }
.art { position: relative; height: 13rem; }
.freeze { position: absolute; right: 1rem; bottom: 0.5rem; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgb(255 255 255 / 0.2); background: rgb(20 22 28 / 0.7); }
.legend { position: relative; padding: 1.25rem 1.25rem 1.5rem; }
.kicker { font-family: var(--font-mono); font-size: 13px; color: var(--glow); }
.legend h3 { margin: 0.6rem 0; color: inherit; font-size: clamp(1.9rem, 3.4vw, 2.75rem); font-weight: 500; line-height: 1.05; letter-spacing: -0.03em; text-wrap: balance; }
.deck { color: #c9ccd4; line-height: 1.5; }
.demo { margin-top: 1.25rem; }
.choice { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.choice button { min-height: 44px; padding: 0 1rem; border-radius: 999px; border: 1px solid rgb(255 255 255 / 0.18); font-size: 15px; color: #c9ccd4; transition: border-color 160ms ease, color 160ms ease, background-color 160ms ease; }
.choice button[aria-pressed='true'] { border-color: var(--glow); color: #fff; background: color-mix(in srgb, var(--glow) 16%, transparent); }
.readout, .rows li { display: flex; justify-content: space-between; gap: 1rem; font-family: var(--font-mono); font-size: 13px; }
.readout { margin-top: 1rem; }
input[type='range'] { display: block; width: 100%; height: 44px; accent-color: var(--glow); cursor: ew-resize; }
.rows { margin-top: 0.9rem; border-top: 1px solid rgb(255 255 255 / 0.14); }
.rows li { padding: 0.6rem 0; border-bottom: 1px solid rgb(255 255 255 / 0.14); }
.rows li span:first-child { color: #a9adb8; }
.rows [data-tone='good'] span:last-child { color: #7fe1a8; }
.rows [data-tone='bad'] span:last-child { color: #ff9a8c; }
.rows [data-tone='warn'] span:last-child { color: #ffc27d; }
.verdict { min-height: 3em; margin-top: 0.75rem; font-size: 15px; line-height: 1.5; color: #e4e6eb; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.25rem; margin-top: 0.75rem; }
.primary { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 44px; padding: 0 1rem; border-radius: 999px; background: #f8f8f8; color: #0b0c10; font-size: 15px; font-weight: 600; transition: transform 120ms var(--ease-out), background-color 160ms ease; }
.primary:active { transform: scale(0.97); }
.out { min-height: 44px; font-size: 15px; font-weight: 500; }
.note { margin-top: 1rem; font-size: 13px; line-height: 1.45; color: #a9adb8; }
.exhibit :focus-visible { outline-color: var(--glow); }
@media (hover: hover) { .primary:hover { background: #dcdee4; } .choice button:hover { color: #fff; } }
@media (min-width: 900px) {
  .exhibit { grid-template-columns: minmax(0, 41%) minmax(0, 59%); min-height: 37rem; }
  .art { grid-area: 1 / 2; height: auto; mask-image: linear-gradient(90deg, transparent, black 12%); }
  .freeze { right: 1.25rem; bottom: 1.25rem; }
  .legend { grid-area: 1 / 1; align-self: center; padding: 2.5rem 0 2.5rem 2.5rem; }
}
@media (max-width: 420px) { .seg { width: 100%; } .seg button { flex: 1; padding: 0 0.5rem; } }
@media (prefers-reduced-motion: reduce) { .seg button, .primary, .choice button { transition: none; } }
</style>
