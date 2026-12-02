"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

type FnId = "ball" | "money" | "tide" | "medicine"

interface Model {
  label: string
  story: string
  formula: string
  f: (x: number) => number
  xMax: number
  yMin: number
  yMax: number
  xName: string
  yName: string
  rateUnit: string
  aDefault: number
  aStep: number
}

const MODELS: Record<FnId, Model> = {
  ball: {
    label: "Thrown ball",
    story: "A ball is thrown upward from 2 m with a speed of 20 m/s.",
    formula: "h(t) = −4.9t² + 20t + 2",
    f: (t) => -4.9 * t * t + 20 * t + 2,
    xMax: 4.2,
    yMin: -2,
    yMax: 26,
    xName: "t (s)",
    yName: "height (m)",
    rateUnit: "m/s",
    aDefault: 1,
    aStep: 0.1,
  },
  money: {
    label: "Investment",
    story: "$1000 is invested at 7% per year, compounded annually.",
    formula: "A(t) = 1000(1.07)ᵗ",
    f: (t) => 1000 * 1.07 ** t,
    xMax: 30,
    yMin: 0,
    yMax: 8000,
    xName: "t (years)",
    yName: "value ($)",
    rateUnit: "$/year",
    aDefault: 10,
    aStep: 1,
  },
  tide: {
    label: "Tide",
    story: "The water depth at a harbour rises and falls every 12 hours.",
    formula: "d(t) = 3sin(πt/6) + 5",
    f: (t) => 3 * Math.sin((Math.PI * t) / 6) + 5,
    xMax: 24,
    yMin: 0,
    yMax: 9,
    xName: "t (h)",
    yName: "depth (m)",
    rateUnit: "m/h",
    aDefault: 2,
    aStep: 0.5,
  },
  medicine: {
    label: "Medicine",
    story: "A drug's concentration in the blood after a dose rises, peaks and then falls.",
    formula: "C(t) = −0.1t³ + 1.2t²",
    f: (t) => -0.1 * t ** 3 + 1.2 * t * t,
    xMax: 12,
    yMin: -1,
    yMax: 28,
    xName: "t (h)",
    yName: "mg/L",
    rateUnit: "mg/L per h",
    aDefault: 4,
    aStep: 0.5,
  },
}

const HS = ["2", "1", "0.5", "0.1", "0.01", "0.001"] as const
const fmt = (v: number, d = 3) => {
  const r = Number(v.toFixed(d))
  return String(r).replace("-", "−")
}

export default function RateLab(cfg: WidgetConfigMap["rate-lab"]) {
  const [fn, setFn] = useState<FnId>(cfg.fn ?? "ball")
  const M = MODELS[fn]
  const [a, setA] = useState(cfg.a ?? M.aDefault)
  const [h, setH] = useState<(typeof HS)[number]>("1")
  const [tangent, setTangent] = useState(false)
  const hv = Number(h)
  const secant = (hh: number) => (M.f(a + hh) - M.f(a)) / hh
  const m = secant(hv)
  const inst = (M.f(a + 1e-6) - M.f(a - 1e-6)) / 2e-6
  const pick = (id: FnId) => {
    setFn(id)
    setA(MODELS[id].aDefault)
  }
  return (
    <div className="space-y-4">
      <Segmented
        label="Model"
        value={fn}
        onChange={pick}
        options={(Object.keys(MODELS) as FnId[]).map((k) => ({ value: k, label: MODELS[k].label }))}
      />
      <p className="text-sm text-muted-foreground">
        {M.story} <span className="font-mono font-semibold text-foreground">{M.formula}</span>. The orange <strong>secant</strong> joins two points h apart; its slope is the
        average rate of change. Shrink h and the secant turns into the <strong>tangent</strong>, whose slope is the instantaneous rate.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={{ xMin: 0, xMax: M.xMax, yMin: M.yMin, yMax: M.yMax }} label={`${M.label} rate of change`} xLabel={M.xName} yLabel={M.yName}>
          {(s) => (
            <>
              <path d={curvePath(M.f, s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
              {tangent && <path d={curvePath((x) => M.f(a) + inst * (x - a), s)} fill="none" stroke="var(--viz-3)" strokeWidth="2" strokeDasharray="6 4" />}
              <path d={curvePath((x) => M.f(a) + m * (x - a), s)} fill="none" stroke="var(--viz-2)" strokeWidth="2.5" />
              <circle cx={s.x(a)} cy={s.y(M.f(a))} r="6" fill="var(--viz-1)" stroke="var(--card)" strokeWidth="2" />
              <circle cx={s.x(a + hv)} cy={s.y(M.f(a + hv))} r="6" fill="var(--viz-2)" stroke="var(--card)" strokeWidth="2" />
            </>
          )}
        </Plane>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Swatch color="var(--viz-1)" label={M.formula} />
        <Swatch color="var(--viz-2)" label="Secant" />
        <label className="inline-flex items-center gap-2 text-sm text-foreground">
          <input type="checkbox" checked={tangent} onChange={(e) => setTangent(e.target.checked)} className="h-4 w-4 accent-[var(--primary)]" />
          Show the tangent
        </label>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="rl-a" label={`Point of interest (${M.xName})`} value={a} min={0} max={M.xMax - 0.2} step={M.aStep} onChange={setA} format={(v) => fmt(v, 2)} />
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-foreground">Gap h</p>
          <Segmented label="Gap h" value={h} onChange={setH} options={HS.map((x) => ({ value: x, label: x }))} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label={`Average rate on [${fmt(a, 2)}, ${fmt(a + hv, 3)}]`} value={fmt(m)} sub={M.rateUnit} />
        <Stat label={`Instantaneous at ${fmt(a, 2)}`} value={tangent ? fmt(inst) : "?"} sub={tangent ? M.rateUnit : "tick Show the tangent"} tone="accent" />
        <Stat label="Gap to instantaneous" value={tangent ? fmt(Math.abs(m - inst)) : "?"} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-center font-mono text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="px-2 py-1 text-left font-sans">h</th>
              {HS.map((x) => (
                <th key={x} className={`px-2 py-1 ${x === h ? "text-primary" : ""}`}>
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-2 py-1 text-left font-sans text-xs font-semibold text-muted-foreground">Secant slope</td>
              {HS.map((x) => (
                <td key={x} className={`px-2 py-1 ${x === h ? "font-bold text-primary" : "text-foreground"}`}>
                  {fmt(secant(Number(x)), 4)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <Feedback tone="info">
        {`Slope of secant = [f(${fmt(a, 2)} + ${h}) − f(${fmt(a, 2)})] ÷ ${h} = (${fmt(M.f(a + hv), 3)} − ${fmt(M.f(a), 3)}) ÷ ${h} ≈ ${fmt(m)} ${M.rateUnit}. As h shrinks, the slopes in the table settle on the instantaneous rate.`}
      </Feedback>
    </div>
  )
}
