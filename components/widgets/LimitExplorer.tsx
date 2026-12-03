"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Feedback, Segmented, Slider, Stat } from "./primitives"

type FnId = "hole" | "jump" | "asymptote" | "infinity" | "sinx"

interface Case {
  label: string
  formula: string
  f: (x: number) => number
  a: number
  box: { xMin: number; xMax: number; yMin: number; yMax: number }
  verdict: string
  /** Point drawn as an open circle (a hole), if any. */
  hole?: [number, number]
  /** Filled point that belongs to the function, if any. */
  dot?: [number, number]
}

const CASES: Record<FnId, Case> = {
  hole: {
    label: "Hole",
    formula: "f(x) = (x² − 4) ÷ (x − 2)",
    f: (x) => (Math.abs(x - 2) < 1e-12 ? NaN : (x * x - 4) / (x - 2)),
    a: 2,
    box: { xMin: -1, xMax: 5, yMin: -1, yMax: 8 },
    verdict: "Both sides approach 4, so the limit as x → 2 is 4, even though f(2) itself is undefined (a hole).",
    hole: [2, 4],
  },
  jump: {
    label: "Jump",
    formula: "f(x) = x² for x < 2, x for x ≥ 2",
    f: (x) => (x < 2 ? x * x : x),
    a: 2,
    box: { xMin: -1, xMax: 5, yMin: -1, yMax: 8 },
    verdict: "From the left the values approach 4; from the right they approach 2. The one-sided limits differ, so the limit as x → 2 does not exist.",
    hole: [2, 4],
    dot: [2, 2],
  },
  asymptote: {
    label: "Vertical asymptote",
    formula: "f(x) = 1 ÷ (x − 1)²",
    f: (x) => 1 / (x - 1) ** 2,
    a: 1,
    box: { xMin: -2, xMax: 4, yMin: -1, yMax: 20 },
    verdict: "The values grow without bound on both sides: the limit as x → 1 is +∞ (it does not exist as a number), and x = 1 is a vertical asymptote.",
  },
  infinity: {
    label: "Limit at infinity",
    formula: "f(x) = (3x² + 1) ÷ (x² + 2)",
    f: (x) => (3 * x * x + 1) / (x * x + 2),
    a: Infinity,
    box: { xMin: 0, xMax: 30, yMin: 0, yMax: 4 },
    verdict: "As x grows, the leading terms dominate: 3x² ÷ x² = 3. The limit as x → ∞ is 3, a horizontal asymptote.",
  },
  sinx: {
    label: "sin x ÷ x",
    formula: "f(x) = sin x ÷ x",
    f: (x) => (Math.abs(x) < 1e-12 ? NaN : Math.sin(x) / x),
    a: 0,
    box: { xMin: -8, xMax: 8, yMin: -0.5, yMax: 1.4 },
    verdict: "Both sides approach 1, so the limit as x → 0 of sin x ÷ x is 1 (x in radians). This limit is the key to the derivative of sin x.",
    hole: [0, 1],
  },
}

const fmt = (v: number) => {
  if (!Number.isFinite(v)) return "undefined"
  if (Math.abs(v) >= 1e6) return v.toExponential(2)
  return Number(v.toFixed(6)).toString().replace("-", "−")
}

export default function LimitExplorer(cfg: WidgetConfigMap["limit-explorer"]) {
  const [fn, setFn] = useState<FnId>(cfg.fn ?? "hole")
  const [k, setK] = useState(1)
  const C = CASES[fn]
  const atInf = !Number.isFinite(C.a)
  const hs = [1, 0.1, 0.01, 0.001, 0.0001, 0.00001].slice(0, k + 1)
  const xs = [10, 100, 1000, 10000, 100000, 1000000].slice(0, k + 1)
  const h = hs[hs.length - 1]
  return (
    <div className="space-y-4">
      <Segmented
        label="Function"
        value={fn}
        onChange={(v) => {
          setFn(v)
          setK(1)
        }}
        options={(Object.keys(CASES) as FnId[]).map((id) => ({ value: id, label: CASES[id].label }))}
      />
      <p className="text-sm text-muted-foreground">
        <span className="font-mono font-semibold text-foreground">{C.formula}</span>.{" "}
        {atInf ? "Feed in larger and larger x and watch where the outputs settle." : `Sneak up on x = ${C.a} from the left and from the right. Do the outputs agree?`}
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={C.box} label={`Limit explorer: ${C.label}`} xLabel="x" yLabel="y">
          {(s) => (
            <>
              {atInf && <line x1={s.x(C.box.xMin)} x2={s.x(C.box.xMax)} y1={s.y(3)} y2={s.y(3)} stroke="var(--danger)" strokeDasharray="6 4" />}
              {fn === "jump" ? (
                <>
                  <path d={curvePath((x) => (x < 2 ? x * x : NaN), s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
                  <path d={curvePath((x) => (x >= 2 ? x : NaN), s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
                </>
              ) : (
                <path d={curvePath(C.f, s, 900)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
              )}
              {!atInf && (
                <>
                  <line x1={s.x(C.a)} x2={s.x(C.a)} y1={s.y(C.box.yMin)} y2={s.y(C.box.yMax)} stroke="var(--viz-axis)" strokeDasharray="3 4" />
                  {[-1, 1].map((side) => {
                    const x = C.a + side * h
                    const y = C.f(x)
                    return Number.isFinite(y) && y < C.box.yMax ? <circle key={side} cx={s.x(x)} cy={s.y(y)} r="6" fill={side < 0 ? "var(--viz-2)" : "var(--viz-3)"} /> : null
                  })}
                </>
              )}
              {C.hole && <circle cx={s.x(C.hole[0])} cy={s.y(C.hole[1])} r="6" fill="var(--viz-surface)" stroke="var(--viz-1)" strokeWidth="2.5" />}
              {C.dot && <circle cx={s.x(C.dot[0])} cy={s.y(C.dot[1])} r="6" fill="var(--viz-1)" />}
            </>
          )}
        </Plane>
      </div>
      <Slider id="le-k" label={atInf ? "How large x gets" : "How close to a"} value={k} min={1} max={5} step={1} onChange={setK} format={(v) => (atInf ? `x up to 10^${v + 1}` : `h down to 10^−${v}`)} />
      <div className="overflow-x-auto">
        <table className="w-full text-center font-mono text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="px-2 py-1 text-left font-sans">{atInf ? "x" : "h"}</th>
              {(atInf ? xs : hs).map((v) => (
                <th key={v} className="px-2 py-1">
                  {atInf ? v.toLocaleString("en-CA") : v}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {atInf ? (
              <tr>
                <td className="px-2 py-1 text-left font-sans text-xs font-semibold text-muted-foreground">f(x)</td>
                {xs.map((x) => (
                  <td key={x} className="px-2 py-1 text-foreground">
                    {fmt(C.f(x))}
                  </td>
                ))}
              </tr>
            ) : (
              <>
                <tr>
                  <td className="px-2 py-1 text-left font-sans text-xs font-semibold text-[var(--viz-2)]">f(a − h)</td>
                  {hs.map((v) => (
                    <td key={v} className="px-2 py-1 text-foreground">
                      {fmt(C.f(C.a - v))}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-2 py-1 text-left font-sans text-xs font-semibold text-[var(--viz-3)]">f(a + h)</td>
                  {hs.map((v) => (
                    <td key={v} className="px-2 py-1 text-foreground">
                      {fmt(C.f(C.a + v))}
                    </td>
                  ))}
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label={atInf ? "f at the largest x" : "Left side →"} value={fmt(atInf ? C.f(xs[xs.length - 1]) : C.f(C.a - h))} />
        <Stat label={atInf ? "Approaching" : "Right side →"} value={atInf ? "3" : fmt(C.f(C.a + h))} />
        <Stat label={atInf ? "f(∞)" : `f(${C.a}) itself`} value={atInf ? "not a number" : fmt(C.f(C.a))} tone="accent" />
      </div>
      <Feedback tone={fn === "jump" || fn === "asymptote" ? "bad" : "good"}>{C.verdict}</Feedback>
    </div>
  )
}
