"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Slider, Stat } from "./primitives"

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

export default function PollRiggingLab(cfg: WidgetConfigMap["poll-rigging-lab"]) {
  const population = useMemo(() => {
    const rand = mulberry32(2026)
    return Array.from({ length: SIDE * SIDE }, (_, i) => {
      const z = ZONES.find((x) => x.id === zoneOf(i))!
      return rand() < z.support
    })
  }, [])
  const truePct = (population.filter(Boolean).length / population.length) * 100

  const [n, setN] = useState(cfg.sampleSize ?? 40)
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
