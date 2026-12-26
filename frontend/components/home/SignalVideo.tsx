import type { CSSProperties } from 'react'
import { Ball, between, clamp, Label, Lane, Trail, type Point } from './SignalStage'
import css from './SignalStage.module.css'

export type Method = 'ranges' | 'whole'
export interface Crash { at: number, worker: number }
interface Job { from: number, to: number, time: number, worker: number, start: number, end: number, again: boolean, lost: boolean }

const workers = [0, 1, 2, 3]
const HOP = 0.22
// How long until a crashed worker's range is handed to another.
export const RETURNED = 0.8
const JOIN = 1.1
const START: Point = [0, 4, 0.5]
const END: Point = [1, 4, -0.5]
// How long each range takes, in seconds of the demo. No two are the same, as with real video.
const times = [1.2, 1.7, 1.4, 1.9, 1.5, 1.2, 1.75, 1.35, 1.55, 1.3]
const cuts = times.map((time, i) => ({ from: i / times.length, to: (i + 1) / times.length, time }))
const whole = [{ from: 0, to: 1, time: 3.8 }]

// Whichever worker is free takes the next range. A crashed worker's range goes back to the front of the line.
export function plan(method: Method, crash?: Crash) {
  const waiting = (method === 'ranges' ? cuts : whole).map(range => ({ ...range, ready: 0, again: false }))
  const free = workers.map(worker => worker * 0.14)
  const jobs: Job[] = []
  while (waiting.length) {
    const start = Math.min(...free)
    const worker = free.indexOf(start)
    const next = waiting.findIndex(range => range.ready <= start)
    if (next < 0) {
      free[worker] = Math.min(...waiting.map(range => range.ready))
      continue
    }
    const range = waiting.splice(next, 1)[0]!
    const lost = crash?.worker === worker && crash.at < start + range.time
    const end = lost ? crash.at : start + range.time
    jobs.push({ ...range, worker, start, end, lost })
    free[worker] = lost ? Infinity : end + HOP
    if (lost) waiting.unshift({ ...range, ready: end + RETURNED, again: true })
  }
  const joinAt = Math.max(...jobs.map(job => job.end)) + 0.3
  return { jobs, joinAt, end: joinAt + JOIN }
}

// The worker nearest the middle of its range: the clearest one to lose.
export const victimAt = (method: Method, t: number) => plan(method).jobs
  .filter(job => job.start <= t && t < job.end)
  .sort((a, b) => Math.abs((t - a.start) / a.time - 0.6) - Math.abs((t - b.start) / b.time - 0.6))[0]?.worker

// The crash each run has unless the visitor gets there first.
const LATE = { ranges: 2.75, whole: 3 }
export const crashIn = (method: Method): Crash => ({ at: LATE[method], worker: victimAt(method, LATE[method])! })

export function SignalVideo({ method, crash, t }: { method: Method, crash: Crash, t: number }) {
  const { jobs, joinAt } = plan(method, crash)
  const gap = method === 'ranges' ? 0.6 : 0.5
  const joined = clamp((t - joinAt) / JOIN)
  const ends = (job: Job, row: number): [Point, Point] => [[job.from, row, gap], [job.to, row, -gap]]
  const crashed = t >= crash.at
  const landed = jobs.filter(job => !job.lost && t >= job.end)
  const land = (job: Job) => {
    const [a, b] = ends(job, 4)
    return <Trail key={job.from} a={a} b={b} lands tone={job.again ? 'again' : 'done'} />
  }

  return (
    <>
      <Label at={[1, -0.75]} side="end">{method === 'ranges' ? `1 video, ${cuts.length} ranges` : '1 video, not cut'}</Label>
      <span className={css.corner}>worker</span>
      {method === 'ranges' && cuts.slice(1).map(cut => <span key={cut.from} className={css.cut} style={{ '--x': cut.from } as CSSProperties} />)}
      {workers.map(worker => <Lane key={worker} row={worker} name={<><span className={css.wide}>worker </span>{worker + 1}</>} off={crashed && crash.worker === worker} />)}
      <Lane row={4} name="result" />

      {jobs.filter(job => job.start < t).map(job => {
        const [a, b] = ends(job, job.worker)
        const p = clamp((Math.min(t, job.end) - job.start) / job.time)
        const over = t >= job.end
        const key = `${job.worker} ${job.start}`
        if (job.lost && over) return <Trail key={key} a={a} b={between(a, b, p)} tone="lost" />
        return <Trail key={key} a={a} b={b} p={p} tone={job.again ? 'again' : over ? 'done' : 'live'} />
      })}
      {workers.map(worker => {
        const mine = jobs.filter(job => job.worker === worker)
        const now = mine.findLast(job => job.start < t)
        if (!now) return null
        const next = mine[mine.indexOf(now) + 1]
        const [a, b] = ends(now, worker)
        const at = between(a, b, clamp((Math.min(t, now.end) - now.start) / now.time))
        // After the crash only the lost range and its repair keep the colour.
        const look = crashed && !now.again ? 'quiet' : undefined
        if (t < now.end) return <Ball key={worker} at={at} look={look} />
        if (now.lost) return <Ball key={worker} at={at} look="stopped" />
        if (!next) return null
        const hop = clamp((t - (next.start - HOP)) / HOP)
        return <Ball key={worker} at={between(at, ends(next, worker)[0], hop)} look={look} />
      })}

      {/* The dot runs over the finished ranges and makes them one video. The repaired one stays marked. */}
      {landed.filter(job => !job.again).map(land)}
      {joined > 0 && <Trail a={START} b={END} p={joined} tone="done" />}
      {landed.filter(job => job.again).map(land)}
      {joined > 0 && <Ball at={between(START, END, joined)} />}
    </>
  )
}
