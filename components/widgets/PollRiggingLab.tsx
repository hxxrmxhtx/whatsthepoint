"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

/** Deterministic PRNG so the "true" population is the same for every visitor. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const SIDE = 20 // 20 × 20 = 400 students
type Zone = "arena" | "library" | "cafeteria" | "art"
const ZONES: { id: Zone; label: string; support: number }[] = [
  { id: "arena", label: "Hockey arena", support: 0.85 },
  { id: "library", label: "Library", support: 0.15 },
  { id: "cafeteria", label: "Cafeteria", support: 0.35 },
  { id: "art", label: "Art room", support: 0.1 },
]
const zoneOf = (i: number): Zone => {
  const r = Math.floor(i / SIDE)
  const c = i % SIDE
  if (r < 10) return c < 10 ? "arena" : "library"
  return c < 10 ? "cafeteria" : "art"
}

type Method = "arena" | "friends" | "online" | "random" | "stratified"
const METHODS: { id: Method; label: string; kind: string; note: string }[] = [
  { id: "arena", label: "Stand outside the arena", kind: "Convenience", note: "Only people at the rink get asked. They already love hockey." },
  { id: "friends", label: "Ask your cafeteria table", kind: "Convenience", note: "Easy, but you only hear one part of the school." },
  { id: "online", label: "Instagram story poll", kind: "Voluntary response", note: "People who care a lot (mostly fans) are 3× more likely to vote." },
  { id: "random", label: "Simple random sample", kind: "Random", note: "Every student has the same chance of being picked." },
  { id: "stratified", label: "Stratified sample", kind: "Random", note: "Pick the same number at random from each of the 4 areas." },
]

function sampleIdx(rand: () => number, pool: number[], n: number) {
  const a = [...pool]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, Math.min(n, a.length))
}

function SampleLab({ sampleSize }: { sampleSize?: number }) {
  const population = useMemo(() => {
    const rand = mulberry32(2026)
    return Array.from({ length: SIDE * SIDE }, (_, i) => {
      const z = ZONES.find((x) => x.id === zoneOf(i))!
      return rand() < z.support
    })
  }, [])
  const truePct = (population.filter(Boolean).length / population.length) * 100

  const [n, setN] = useState(sampleSize ?? 40)
  const [method, setMethod] = useState<Method>("arena")
  const [picked, setPicked] = useState<number[]>([])
  const [history, setHistory] = useState<{ method: Method; pct: number }[]>([])

  const take = () => {
    const rand = Math.random
    const all = population.map((_, i) => i)
    let idx: number[] = []
    if (method === "arena") idx = sampleIdx(rand, all.filter((i) => zoneOf(i) === "arena"), n)
    else if (method === "friends") idx = sampleIdx(rand, all.filter((i) => zoneOf(i) === "cafeteria"), n)
    else if (method === "random") idx = sampleIdx(rand, all, n)
    else if (method === "stratified") {
      const per = Math.floor(n / 4)
      const extra = n - per * 4
      ZONES.forEach((z, k) => {
        idx.push(...sampleIdx(rand, all.filter((i) => zoneOf(i) === z.id), per + (k < extra ? 1 : 0)))
      })
    } else {
      // voluntary response: supporters 3× as likely to respond
      const weights = all.map((i) => (population[i] ? 3 : 1))
      const chosen = new Set<number>()
      const total = weights.reduce((a, b) => a + b, 0)
      while (chosen.size < Math.min(n, all.length)) {
        let r = rand() * total
        for (let i = 0; i < all.length; i++) {
          r -= weights[i]
          if (r <= 0) {
            chosen.add(i)
            break
          }
        }
      }
      idx = [...chosen]
    }
    const pct = (idx.filter((i) => population[i]).length / idx.length) * 100
    setPicked(idx)
    setHistory((h) => [...h.slice(-24), { method, pct }])
  }

  const pickedSet = new Set(picked)
  const last = history[history.length - 1]
  const err = last ? last.pct - truePct : 0
  const m = METHODS.find((x) => x.id === method)!

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Survey question: <strong className="text-foreground">“Should the school spend $50 000 on a new hockey scoreboard?”</strong> The school has 400 students in four
        areas. Pick a sampling method, take a sample and compare it with the true answer.
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div>
          <div className="relative rounded-xl border border-border bg-viz-surface p-2">
            <svg viewBox="0 0 400 400" className="h-auto w-full" role="img" aria-label="Grid of 400 students; filled dots support the scoreboard">
              {ZONES.map((z, k) => (
                <text key={z.id} x={(k % 2) * 200 + 100} y={Math.floor(k / 2) * 200 + 104} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--viz-axis)" opacity={0.35}>
                  {z.label}
                </text>
              ))}
              <line x1="200" y1="0" x2="200" y2="400" stroke="var(--viz-axis)" strokeDasharray="4 4" opacity={0.5} />
              <line x1="0" y1="200" x2="400" y2="200" stroke="var(--viz-axis)" strokeDasharray="4 4" opacity={0.5} />
              {population.map((yes, i) => {
                const cx = (i % SIDE) * 20 + 10
                const cy = Math.floor(i / SIDE) * 20 + 10
                const sel = pickedSet.has(i)
                return (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r={sel ? 7 : 5}
                    fill={yes ? "var(--viz-1)" : "var(--card)"}
                    stroke={sel ? "var(--viz-2)" : yes ? "var(--viz-1)" : "var(--viz-axis)"}
                    strokeWidth={sel ? 3 : 1}
                    opacity={picked.length && !sel ? 0.35 : 1}
                  />
                )
              })}
            </svg>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Filled dot = supports the scoreboard · orange ring = in your sample</p>
        </div>

        <div className="space-y-4">
          <div className="grid gap-2" role="radiogroup" aria-label="Sampling method">
            {METHODS.map((x) => (
              <button
                key={x.id}
                type="button"
                role="radio"
                aria-checked={method === x.id}
                onClick={() => setMethod(x.id)}
                className={cn(
                  "rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                  method === x.id ? "border-primary bg-primary-soft text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="font-semibold text-foreground">{x.label}</span>
                <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-muted-foreground">{x.kind}</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{m.note}</p>
          <Slider id="poll-n" label="Sample size" value={n} min={8} max={100} step={4} onChange={setN} format={(v) => `${v} students`} />
          <div className="flex flex-wrap gap-2">
            <Btn onClick={take}>Take a sample</Btn>
            <Btn variant="secondary" onClick={() => { setPicked([]); setHistory([]) }}>Clear</Btn>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Stat label="True support (all 400)" value={`${truePct.toFixed(1)}%`} tone="accent" />
        <Stat label="Your sample says" value={last ? `${last.pct.toFixed(1)}%` : "—"} />
        <Stat label="Error" value={last ? `${err > 0 ? "+" : ""}${err.toFixed(1)} pts` : "—"} tone={!last ? "default" : Math.abs(err) <= 8 ? "good" : "bad"} />
      </div>

      {history.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-3">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Every sample you've taken (0–100% support)</p>
          <svg viewBox="0 0 520 70" className="h-auto w-full" role="img" aria-label="Strip plot of sample results versus the true percentage">
            <line x1="10" x2="510" y1="40" y2="40" stroke="var(--viz-axis)" />
            {[0, 25, 50, 75, 100].map((t) => (
              <text key={t} x={10 + t * 5} y="64" fontSize="10" textAnchor="middle" fill="var(--viz-axis)">
                {t}%
              </text>
            ))}
            <line x1={10 + truePct * 5} x2={10 + truePct * 5} y1="8" y2="48" stroke="var(--success)" strokeWidth="2.5" />
            <text x={10 + truePct * 5} y="8" fontSize="10" textAnchor="middle" fill="var(--success)" fontWeight="700" dy="-1">
              truth
            </text>
            {history.map((h, i) => {
              const random = h.method === "random" || h.method === "stratified"
              return <circle key={i} cx={10 + h.pct * 5} cy={30 - (i % 3) * 7 + 10} r="5" fill={random ? "var(--viz-3)" : "var(--viz-2)"} opacity={0.85} />
            })}
          </svg>
          <p className="text-xs text-muted-foreground">Green = random methods · orange = biased methods</p>
        </div>
      )}

      {last && (
        <Feedback tone={Math.abs(err) <= 8 ? "good" : "bad"}>
          {Math.abs(err) <= 8
            ? `Close to the truth. ${METHODS.find((x) => x.id === last.method)!.kind} sampling gives every group a fair voice, so results land near ${truePct.toFixed(0)}%.`
            : `Off by ${Math.abs(err).toFixed(0)} points. A bigger sample won't fix this: the method itself only hears one kind of voice. That's bias.`}
        </Feedback>
      )}
    </div>
  )
}

/* ---------------- Question-wording & response-bias lab ---------------- */

const WORDINGS: { id: string; text: string; kind: string; p: number; note: string }[] = [
  {
    id: "neutral",
    text: "Should the school day start at 8:30 or at 9:30?",
    kind: "Neutral",
    p: 0.52,
    note: "Both options named, no reasons given, no emotional words. This is the closest you'll get to the students' real opinion.",
  },
  {
    id: "lead-yes",
    text: "Sleep doctors say teens need more rest. Should school start later, at 9:30?",
    kind: "Leading (pushes yes)",
    p: 0.74,
    note: "The opening sentence hands students a reason to say yes before they answer.",
  },
  {
    id: "lead-no",
    text: "Should school start at 9:30, even if it means finishing after 4:00 and cutting into jobs and practices?",
    kind: "Leading (pushes no)",
    p: 0.31,
    note: "Only the costs are mentioned, so support collapses.",
  },
  {
    id: "loaded",
    text: "Should the school force students to stay until 4:30 every day?",
    kind: "Loaded words",
    p: 0.18,
    note: "“Force” describes the same 9:30 start in a way built to sound bad.",
  },
  {
    id: "double",
    text: "Should school start later and have shorter lunches?",
    kind: "Double-barrelled",
    p: 0.38,
    note: "Two questions in one. A “no” could mean no to either part, so the result can't be interpreted.",
  },
]

const ASKERS: { id: string; label: string; p: number; note: string }[] = [
  { id: "anon", label: "Anonymous online form", p: 0.41, note: "No one can link the answer to the student, so honest answers are safe." },
  { id: "class", label: "Hands up in class", p: 0.22, note: "Classmates can see you. Many students who did cheat keep their hand down." },
  { id: "principal", label: "Asked face to face by the principal", p: 0.07, note: "Admitting it to the person who hands out consequences? Almost nobody does." },
]

function binomialDraw(n: number, p: number) {
  let k = 0
  for (let i = 0; i < n; i++) if (Math.random() < p) k++
  return k
}

function WordingLab() {
  const [w, setW] = useState("neutral")
  const [a, setA] = useState("anon")
  const [n, setN] = useState(200)
  const [res, setRes] = useState<Record<string, number>>({})
  const word = WORDINGS.find((x) => x.id === w)!
  const ask = ASKERS.find((x) => x.id === a)!
  const runW = () => setRes((r) => ({ ...r, ["w-" + w]: (binomialDraw(n, word.p) / n) * 100 }))
  const runA = () => setRes((r) => ({ ...r, ["a-" + a]: (binomialDraw(n, ask.p) / n) * 100 }))
  const bar = (pct: number | undefined, tone: string) => (
    <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
      <div className="h-full rounded-full transition-all" style={{ width: `${pct ?? 0}%`, background: tone }} />
    </div>
  )
  return (
    <div className="space-y-5">
      <div className="space-y-3 rounded-xl border border-border bg-card p-3">
        <p className="text-sm font-semibold text-foreground">Part 1 · Same topic, different wording</p>
        <p className="text-sm text-muted-foreground">
          The student council wants to know if students want a later start time. Pick a wording and survey {n} students, then compare every wording you tried.
        </p>
        <div className="grid gap-2" role="radiogroup" aria-label="Question wording">
          {WORDINGS.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={w === x.id}
              onClick={() => setW(x.id)}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                w === x.id ? "border-primary bg-primary-soft text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="text-foreground">“{x.text}”</span>
              <span className="ml-2 whitespace-nowrap rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-muted-foreground">{x.kind}</span>
            </button>
          ))}
        </div>
        <Slider id="poll-wn" label="Students surveyed" value={n} min={20} max={500} step={20} onChange={setN} />
        <Btn onClick={runW}>Run this survey</Btn>
        <div className="space-y-1.5">
          {WORDINGS.map((x) => (
            <div key={x.id} className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-2 text-xs">
              <span className="font-semibold text-muted-foreground">{x.kind}</span>
              {bar(res["w-" + x.id], x.id === "neutral" ? "var(--viz-3)" : "var(--viz-2)")}
              <span className="text-right font-mono tabular-nums text-foreground">{res["w-" + x.id] === undefined ? "—" : `${res["w-" + x.id].toFixed(0)}% yes`}</span>
            </div>
          ))}
        </div>
        {res["w-" + w] !== undefined && <Feedback tone={w === "neutral" ? "good" : "bad"}>{word.note}</Feedback>}
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-card p-3">
        <p className="text-sm font-semibold text-foreground">Part 2 · Same question, different asker (response bias)</p>
        <p className="text-sm text-muted-foreground">
          Question: <strong className="text-foreground">“Have you ever copied homework?”</strong> In this simulated school, 41% of students really have. Watch what happens when
          answering honestly feels risky.
        </p>
        <Segmented label="Who is asking" value={a} onChange={setA} options={ASKERS.map((x) => ({ value: x.id, label: x.label }))} />
        <p className="text-sm text-muted-foreground">{ask.note}</p>
        <Btn onClick={runA}>Ask {n} students</Btn>
        <div className="space-y-1.5">
          {ASKERS.map((x) => (
            <div key={x.id} className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-2 text-xs">
              <span className="font-semibold text-muted-foreground">{x.label}</span>
              {bar(res["a-" + x.id], x.id === "anon" ? "var(--viz-3)" : "var(--viz-2)")}
              <span className="text-right font-mono tabular-nums text-foreground">{res["a-" + x.id] === undefined ? "—" : `${res["a-" + x.id].toFixed(0)}%`}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Truth" value="41%" tone="accent" />
          <Stat label="This method says" value={res["a-" + a] === undefined ? "—" : `${res["a-" + a].toFixed(0)}%`} tone={res["a-" + a] === undefined ? "default" : a === "anon" ? "good" : "bad"} />
        </div>
      </div>
    </div>
  )
}

export default function PollRiggingLab(cfg: WidgetConfigMap["poll-rigging-lab"]) {
  const [tab, setTab] = useState<"sample" | "wording">(cfg.startTab ?? "sample")
  return (
    <div className="space-y-4">
      <Segmented
        label="Bias lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "sample", label: "Sampling methods" },
          { value: "wording", label: "Question wording & response bias" },
        ]}
      />
      {tab === "sample" ? <SampleLab sampleSize={cfg.sampleSize} /> : <WordingLab />}
    </div>
  )
}
