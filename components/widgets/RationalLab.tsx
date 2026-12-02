"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Axes, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

function Plot({
  f,
  xMax,
  yMax,
  asym,
  target,
  hitX,
  xLabel,
  yLabel,
  fmtY,
}: {
  f: (x: number) => number
  xMax: number
  yMax: number
  asym: number
  target: number
  hitX: number | null
  xLabel: string
  yLabel: string
  fmtY?: (v: number) => string
}) {
  const frame: Frame = { w: 560, h: 260, m: { t: 14, r: 16, b: 36, l: 52 }, xMax, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts: string[] = []
  for (let i = 0; i <= 300; i++) {
    const x = (xMax * i) / 300
    const y = f(x)
    if (Number.isFinite(y)) pts.push(`${s.x(x)},${s.y(Math.min(Math.max(y, 0), yMax))}`)
  }
  return (
    <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label={`${yLabel} against ${xLabel}`}>
      <Axes frame={frame} xTicks={niceTicks(xMax, 8)} yTicks={niceTicks(yMax, 5)} xLabel={xLabel} yLabel={yLabel} fmtY={fmtY} />
      <line x1={s.x(0)} x2={s.x(xMax)} y1={s.y(asym)} y2={s.y(asym)} stroke="var(--danger)" strokeDasharray="6 4" strokeWidth="1.5" />
      {target <= yMax && <line x1={s.x(0)} x2={s.x(xMax)} y1={s.y(target)} y2={s.y(target)} stroke="var(--viz-3)" strokeDasharray="2 4" strokeWidth="2" />}
      <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
      {hitX !== null && hitX <= xMax && target <= yMax && (
        <>
          <line x1={s.x(hitX)} x2={s.x(hitX)} y1={s.y(0)} y2={s.y(target)} stroke="var(--viz-2)" strokeDasharray="4 3" />
          <circle cx={s.x(hitX)} cy={s.y(target)} r="6" fill="var(--viz-2)" />
        </>
      )}
    </svg>
  )
}

function Tank() {
  const [V0, setV0] = useState(200)
  const [r, setR] = useState(10)
  const [k, setK] = useState(50)
  const [T, setT] = useState(30)
  const C = (t: number) => (k * r * t) / (V0 + r * t)
  const hit = T < k ? (T * V0) / (r * (k - T)) : null
  const xMax = 120
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A tank starts with pure water. Brine with {k} g of salt per litre flows in at {r} L/min (no water leaves). The concentration is a rational function,{" "}
        <span className="font-mono">C(t) = {k}·{r}t ÷ ({V0} + {r}t)</span>, that creeps toward the incoming concentration but never reaches it.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plot f={C} xMax={xMax} yMax={Math.ceil((k * 1.15) / 10) * 10} asym={k} target={T} hitX={hit} xLabel="Time (min)" yLabel="Salt (g/L)" />
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Concentration C(t)" />
        <Swatch color="var(--danger)" label={`Horizontal asymptote C = ${k}`} dashed />
        <Swatch color="var(--viz-3)" label={`Target ${T} g/L`} dashed />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="rt-v" label="Starting water" value={V0} min={50} max={500} step={10} onChange={setV0} format={(v) => `${v} L`} />
        <Slider id="rt-r" label="Inflow rate" value={r} min={1} max={20} step={1} onChange={setR} format={(v) => `${v} L/min`} />
        <Slider id="rt-k" label="Incoming concentration" value={k} min={10} max={100} step={5} onChange={setK} format={(v) => `${v} g/L`} />
        <Slider id="rt-T" label="Target concentration" value={T} min={1} max={100} step={1} onChange={setT} format={(v) => `${v} g/L`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="C after 30 min" value={`${C(30).toFixed(1)} g/L`} />
        <Stat label="Asymptote" value={`C = ${k}`} />
        <Stat label="Target reached at" value={hit === null ? "never" : `${hit.toFixed(1)} min`} tone={hit === null ? "bad" : "accent"} />
      </div>
      <Feedback tone={hit === null ? "bad" : "info"}>
        {hit === null
          ? `The target ${T} g/L is at or above the asymptote ${k} g/L, so the tank can never reach it: C(t) < ${k} for every t.`
          : `Solve ${k}·${r}t ÷ (${V0} + ${r}t) = ${T}: ${k * r}t = ${T * V0} + ${T * r}t, so t = ${T * V0} ÷ ${k * r - T * r} ≈ ${hit.toFixed(1)} min.`}
      </Feedback>
    </div>
  )
}

function Cost() {
  const [F, setF] = useState(600)
  const [v, setV] = useState(18)
  const [p, setP] = useState(25)
  const A = (n: number) => (n <= 0 ? Infinity : v + F / n)
  const need = p > v ? Math.ceil(F / (p - v) - 1e-9) : null
  const xMax = 200
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Your class is ordering custom hoodies: a ${F} one-time setup fee plus ${v} per hoodie. The <strong>average cost</strong> per hoodie is{" "}
        <span className="font-mono">A(n) = (F + vn) ÷ n = {v} + {F}/n</span>: huge for a tiny order, and approaching ${v} for a big one.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plot f={A} xMax={xMax} yMax={Math.max(60, Math.ceil((v * 2.5) / 10) * 10)} asym={v} target={p} hitX={need} xLabel="Hoodies ordered (n)" yLabel="$ per hoodie" fmtY={(y) => `$${y}`} />
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Average cost A(n)" />
        <Swatch color="var(--danger)" label={`Asymptote A = $${v}`} dashed />
        <Swatch color="var(--viz-3)" label={`Price you'll charge: $${p}`} dashed />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="rc-f" label="Setup fee" value={F} min={100} max={2000} step={50} onChange={setF} format={(x) => `$${x}`} />
        <Slider id="rc-v" label="Cost per hoodie" value={v} min={5} max={40} step={1} onChange={setV} format={(x) => `$${x}`} />
        <Slider id="rc-p" label="Selling price" value={p} min={5} max={80} step={1} onChange={setP} format={(x) => `$${x}`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="A(10)" value={`$${A(10).toFixed(2)}`} />
        <Stat label="A(100)" value={`$${A(100).toFixed(2)}`} />
        <Stat label={`Orders so A(n) ≤ $${p}`} value={need === null ? "none" : `n ≥ ${need}`} tone={need === null ? "bad" : "good"} />
      </div>
      <Feedback tone={need === null ? "bad" : "info"}>
        {need === null
          ? `At $${p} you never break even: the average cost is always above $${v}, the horizontal asymptote.`
          : `Solve ${v} + ${F}/n ≤ ${p}: ${F}/n ≤ ${p - v}, so n ≥ ${F} ÷ ${p - v} ≈ ${(F / (p - v)).toFixed(1)}. You need at least ${need} orders (n > 0, so multiplying by n keeps the inequality's direction).`}
      </Feedback>
    </div>
  )
}

export default function RationalLab(cfg: WidgetConfigMap["rational-lab"]) {
  const [tab, setTab] = useState<"tank" | "cost">(cfg.startTab ?? "tank")
  return (
    <div className="space-y-4">
      <Segmented
        label="Rational model"
        value={tab}
        onChange={setTab}
        options={[
          { value: "tank", label: "Mixing tank" },
          { value: "cost", label: "Average cost" },
        ]}
      />
      {tab === "tank" ? <Tank /> : <Cost />}
    </div>
  )
}
