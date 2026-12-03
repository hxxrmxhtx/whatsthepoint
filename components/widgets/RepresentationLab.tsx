"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Feedback, Segmented, Slider } from "./primitives"

type StoryId = "plan" | "ball" | "savings" | "coffee"

interface Story {
  label: string
  x: string
  y: string
  xs: number[]
  params: { key: string; label: string; min: number; max: number; step: number; init: number; fmt: (v: number) => string }[]
  f: (p: Record<string, number>, x: number) => number
  eq: (p: Record<string, number>) => string
  words: (p: Record<string, number>) => string
  box: (p: Record<string, number>) => { xMin: number; xMax: number; yMin: number; yMax: number }
  pattern: "diff" | "diff2" | "ratio"
}

const r2 = (v: number) => Number(v.toFixed(2))

const STORIES: Record<StoryId, Story> = {
  plan: {
    label: "Phone plan (linear)",
    x: "Data used (GB)",
    y: "Monthly bill ($)",
    xs: [0, 2, 4, 6, 8, 10],
    params: [
      { key: "b", label: "Base fee", min: 10, max: 60, step: 5, init: 25, fmt: (v) => `$${v}` },
      { key: "m", label: "Cost per GB", min: 0, max: 15, step: 0.5, init: 5, fmt: (v) => `$${v}` },
    ],
    f: (p, x) => p.b + p.m * x,
    eq: (p) => `C = ${p.m}g + ${p.b}`,
    words: (p) => `The plan costs $${p.b} a month plus $${p.m} for every gigabyte you use.`,
    box: (p) => ({ xMin: 0, xMax: 10.5, yMin: 0, yMax: Math.max(60, p.b + p.m * 10.5 + 10) }),
    pattern: "diff",
  },
  ball: {
    label: "Ball toss (quadratic)",
    x: "Time (s)",
    y: "Height (m)",
    xs: [0, 0.5, 1, 1.5, 2, 2.5],
    params: [
      { key: "v", label: "Launch speed (up)", min: 5, max: 20, step: 0.5, init: 12, fmt: (v) => `${v} m/s` },
      { key: "h0", label: "Release height", min: 0, max: 3, step: 0.1, init: 1.5, fmt: (v) => `${v} m` },
    ],
    f: (p, t) => -4.9 * t * t + p.v * t + p.h0,
    eq: (p) => `h = −4.9t² + ${p.v}t + ${p.h0}`,
    words: (p) => `A ball leaves your hand ${p.h0} m above the ground, moving up at ${p.v} m/s. Gravity slows it by 9.8 m/s every second.`,
    box: (p) => ({ xMin: 0, xMax: Math.max(3, (p.v + Math.sqrt(p.v * p.v + 19.6 * p.h0)) / 9.8 + 0.2), yMin: 0, yMax: p.h0 + (p.v * p.v) / 19.6 + 2 }),
    pattern: "diff2",
  },
  savings: {
    label: "Savings (exponential growth)",
    x: "Years",
    y: "Balance ($)",
    xs: [0, 1, 2, 3, 4, 5],
    params: [
      { key: "P", label: "Starting deposit", min: 500, max: 5000, step: 100, init: 1000, fmt: (v) => `$${v}` },
      { key: "r", label: "Interest rate", min: 1, max: 15, step: 0.5, init: 6, fmt: (v) => `${v}%` },
    ],
    f: (p, t) => p.P * (1 + p.r / 100) ** t,
    eq: (p) => `A = ${p.P}(${r2(1 + p.r / 100)})ᵗ`,
    words: (p) => `You deposit $${p.P} and it earns ${p.r}% interest, compounded once a year.`,
    box: (p) => ({ xMin: 0, xMax: 10, yMin: 0, yMax: p.P * (1 + p.r / 100) ** 10 * 1.1 }),
    pattern: "ratio",
  },
  coffee: {
    label: "Cooling coffee (exponential decay)",
    x: "Minutes",
    y: "Temp above room (°C)",
    xs: [0, 5, 10, 15, 20, 25],
    params: [
      { key: "T0", label: "Starting difference", min: 40, max: 80, step: 5, init: 70, fmt: (v) => `${v} °C` },
      { key: "k", label: "Kept each 5 min", min: 50, max: 95, step: 1, init: 75, fmt: (v) => `${v}%` },
    ],
    f: (p, t) => p.T0 * (p.k / 100) ** (t / 5),
    eq: (p) => `D = ${p.T0}(${r2(p.k / 100)})^(t/5)`,
    words: (p) => `A coffee starts ${p.T0} °C hotter than the room and keeps ${p.k}% of that difference every 5 minutes.`,
    box: (p) => ({ xMin: 0, xMax: 30, yMin: 0, yMax: p.T0 + 10 }),
    pattern: "ratio",
  },
}

export default function RepresentationLab(cfg: WidgetConfigMap["representation-lab"]) {
  const [sid, setSid] = useState<StoryId>(cfg.story ?? "plan")
  const s = STORIES[sid]
  const [vals, setVals] = useState<Record<StoryId, Record<string, number>>>(() => {
    const o = {} as Record<StoryId, Record<string, number>>
    ;(Object.keys(STORIES) as StoryId[]).forEach((k) => {
      o[k] = Object.fromEntries(STORIES[k].params.map((q) => [q.key, q.init]))
    })
    return o
  })
  const p = vals[sid]
  const ys = s.xs.map((x) => s.f(p, x))
  const d1 = ys.slice(1).map((y, i) => y - ys[i])
  const d2 = d1.slice(1).map((d, i) => d - d1[i])
  const ratios = ys.slice(1).map((y, i) => y / ys[i])
  const box = s.box(p)
  const colName = s.pattern === "diff" ? "1st difference" : s.pattern === "diff2" ? "2nd difference" : "Ratio"
  const col = s.pattern === "diff" ? d1 : s.pattern === "diff2" ? d2 : ratios
  const offset = s.pattern === "diff2" ? 2 : 1
  return (
    <div className="space-y-4">
      <Segmented label="Story" value={sid} onChange={setSid} options={(Object.keys(STORIES) as StoryId[]).map((k) => ({ value: k, label: STORIES[k].label }))} />
      <div className="grid gap-3 md:grid-cols-2">
        {s.params.map((q) => (
          <Slider
            key={q.key}
            id={`rl-${sid}-${q.key}`}
            label={q.label}
            value={p[q.key]}
            min={q.min}
            max={q.max}
            step={q.step}
            onChange={(v) => setVals((o) => ({ ...o, [sid]: { ...o[sid], [q.key]: v } }))}
            format={q.fmt}
          />
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="rounded-xl border border-border bg-card p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Words</p>
            <p className="mt-1 text-sm text-foreground">{s.words(p)}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Equation</p>
            <p className="mt-1 font-mono text-lg font-bold text-primary">{s.eq(p)}</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border bg-card p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Table</p>
            <table className="mt-1 w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-muted-foreground">
                  <th className="py-1">{s.x}</th>
                  <th>{s.y}</th>
                  <th>{colName}</th>
                </tr>
              </thead>
              <tbody className="font-mono tabular-nums">
                {s.xs.map((x, i) => (
                  <tr key={x} className="border-t border-border">
                    <td className="py-1 text-foreground">{x}</td>
                    <td className="text-foreground">{ys[i].toFixed(2)}</td>
                    <td className="text-primary">{i >= offset ? col[i - offset].toFixed(s.pattern === "ratio" ? 3 : 2) : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <p className="px-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Graph</p>
          <Plane box={{ ...box, h: 340 }} label={`Representation graph ${s.label}`} xLabel={s.x} yLabel={s.y}>
            {(sc) => (
              <>
                <path d={curvePath((x) => s.f(p, x), sc)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
                {s.xs.map((x, i) => (
                  <circle key={x} cx={sc.x(x)} cy={sc.y(ys[i])} r="5" fill="var(--viz-2)" />
                ))}
              </>
            )}
          </Plane>
        </div>
      </div>
      <Feedback tone="info">
        {s.pattern === "diff"
          ? `Equal x-steps give a constant first difference (${d1[0].toFixed(2)}), so the relation is linear. In the equation it's the slope × step size; in the graph it's a straight line; in words it's “the same amount every time”.`
          : s.pattern === "diff2"
            ? `First differences change, but the second differences are constant (${d2[0].toFixed(2)}): the signature of a quadratic. In the graph that's a parabola; in words, “gravity keeps changing the speed by the same amount”.`
            : `Each value is the previous one multiplied by the same ratio (${ratios[0].toFixed(3)}): the signature of an exponential. In words, “the same percentage every step”.`}
      </Feedback>
    </div>
  )
}
