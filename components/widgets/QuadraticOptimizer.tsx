"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { fmtMoney } from "@/lib/utils"
import { Axes, compactMoney, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Segmented, Slider, Stat } from "./primitives"

function Curve({
  f,
  xMax,
  yMax,
  cur,
  best,
  xLabel,
  yLabel,
  fmtY,
}: {
  f: (x: number) => number
  xMax: number
  yMax: number
  cur: number
  best: number
  xLabel: string
  yLabel: string
  fmtY?: (v: number) => string
}) {
  const frame: Frame = { w: 560, h: 260, m: { t: 14, r: 16, b: 36, l: 56 }, xMax, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts: string[] = []
  for (let i = 0; i <= 200; i++) {
    const x = (xMax * i) / 200
    const y = f(x)
    if (y >= 0) pts.push(`${s.x(x)},${s.y(Math.min(y, yMax))}`)
  }
  return (
    <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label={`${yLabel} versus ${xLabel}`}>
      <Axes frame={frame} xTicks={niceTicks(xMax, 8)} yTicks={niceTicks(yMax, 5)} xLabel={xLabel} yLabel={yLabel} fmtY={fmtY} />
      <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
      <line x1={s.x(best)} x2={s.x(best)} y1={s.y(0)} y2={s.y(f(best))} stroke="var(--success)" strokeDasharray="5 4" strokeWidth="1.5" />
      <circle cx={s.x(best)} cy={s.y(f(best))} r="5" fill="var(--success)" />
      <circle cx={s.x(cur)} cy={s.y(Math.max(0, f(cur)))} r="7" fill="var(--card)" stroke="var(--viz-2)" strokeWidth="3" />
    </svg>
  )
}

function Tickets() {
  const [base, setBase] = useState(20)
  const [crowd, setCrowd] = useState(600)
  const [drop, setDrop] = useState(20)
  const [inc, setInc] = useState(0)
  // R(x) = (base + x)(crowd − drop·x); zeros at x = −base and x = crowd/drop
  const R = (x: number) => (base + x) * (crowd - drop * x)
  const xMax = crowd / drop
  const best = Math.max(0, (xMax - base) / 2)
  const price = base + inc
  const people = Math.max(0, crowd - drop * inc)
  const rev = R(inc)
  const bestRev = R(best)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Tickets cost ${base} and {crowd} people come. Every $1 increase loses {drop} people. Revenue = price × people ={" "}
        <span className="font-mono text-foreground">
          ({base} + x)({crowd} − {drop}x)
        </span>
        , a quadratic. Find the price that brings in the most money.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Curve f={R} xMax={Math.ceil(xMax)} yMax={bestRev * 1.15} cur={inc} best={best} xLabel="Price increase x ($)" yLabel="Revenue" fmtY={compactMoney} />
      </div>
      <Slider id="qo-inc" label="Price increase" value={inc} min={0} max={Math.floor(xMax)} step={1} onChange={setInc} format={(v) => `+$${v} → $${base + v}`} />
      <details className="rounded-lg border border-border bg-card px-3 py-2 text-sm">
        <summary className="cursor-pointer font-semibold text-foreground">Change the scenario</summary>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <Slider id="qo-b" label="Starting price" value={base} min={5} max={60} step={1} onChange={(v) => { setBase(v); setInc(0) }} format={(v) => `$${v}`} />
          <Slider id="qo-c" label="Starting crowd" value={crowd} min={100} max={1500} step={50} onChange={(v) => { setCrowd(v); setInc(0) }} />
          <Slider id="qo-d" label="People lost per $1" value={drop} min={5} max={50} step={1} onChange={(v) => { setDrop(v); setInc(0) }} />
        </div>
      </details>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Ticket price" value={fmtMoney(price)} />
        <Stat label="Attendance" value={people} />
        <Stat label="Revenue" value={fmtMoney(rev)} tone="accent" />
        <Stat label="Best possible" value={fmtMoney(bestRev)} tone="good" sub={`at $${(base + best).toFixed(2)}`} />
      </div>
      <Feedback tone={Math.abs(inc - best) < 0.5 ? "good" : "info"}>
        {Math.abs(inc - best) < 0.5
          ? `Maximum! The zeros of R are x = −${base} and x = ${xMax.toFixed(1)}; the vertex is halfway between them at x = ${best.toFixed(1)}.`
          : inc < best
            ? "Raising the price still earns more: the money from higher prices beats the people you lose."
            : "Too far: you're losing so many people that revenue is falling."}
      </Feedback>
    </div>
  )
}

function Fence() {
  const [L, setL] = useState(200)
  const [w, setW] = useState(30)
  const A = (x: number) => x * (L - 2 * x)
  const best = L / 4
  const len = L - 2 * w
  // drawing
  const sc = Math.min(300 / Math.max(len, 1), 160 / Math.max(w, 1))
  const rw = Math.max(len, 0) * sc
  const rh = w * sc
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A farmer has {L} m of fence to build a rectangular pen along a river. The river side needs no fence. With width x, the length is {L} − 2x, so area ={" "}
        <span className="font-mono text-foreground">x({L} − 2x)</span>.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox="0 0 340 200" className="h-auto w-full" role="img" aria-label={`Pen ${w} m wide and ${len} m long along a river`}>
            <rect x="0" y="0" width="340" height="22" fill="var(--viz-water)" />
            <text x="170" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-1)">river (no fence needed)</text>
            <rect x={170 - rw / 2} y="22" width={rw} height={Math.min(rh, 170)} fill="var(--viz-ground)" stroke="var(--viz-2)" strokeWidth="3" />
            <line x1={170 - rw / 2} x2={170 + rw / 2} y1="22" y2="22" stroke="var(--viz-water)" strokeWidth="4" />
            <text x="170" y={Math.min(22 + rh, 192) - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--foreground)">{len} m</text>
            <text x={170 - rw / 2 + 6} y={22 + Math.min(rh, 170) / 2} fontSize="11" fontWeight="700" fill="var(--foreground)">{w} m</text>
          </svg>
        </div>
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <Curve f={A} xMax={L / 2} yMax={A(best) * 1.15} cur={w} best={best} xLabel="Width x (m)" yLabel="Area (m²)" />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="fe-w" label="Width (each side away from the river)" value={w} min={1} max={Math.floor(L / 2) - 1} step={1} onChange={setW} format={(v) => `${v} m`} />
        <Slider id="fe-L" label="Total fence" value={L} min={40} max={400} step={20} onChange={(v) => { setL(v); setW(Math.round(v / 6)) }} format={(v) => `${v} m`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Length" value={`${len} m`} />
        <Stat label="Area" value={`${A(w).toLocaleString("en-CA")} m²`} tone="accent" />
        <Stat label="Maximum area" value={`${A(best).toLocaleString("en-CA")} m²`} tone="good" sub={`width ${best} m`} />
      </div>
      <Feedback tone={w === best ? "good" : "info"}>
        {w === best
          ? `Maximum: width ${best} m and length ${L / 2} m. With a river on one side, the best pen is twice as long as it is wide, not a square.`
          : `The zeros of A(x) = x(${L} − 2x) are 0 and ${L / 2}. The vertex is halfway, at x = ${best}.`}
      </Feedback>
    </div>
  )
}

export default function QuadraticOptimizer(cfg: WidgetConfigMap["quadratic-optimizer"]) {
  const [tab, setTab] = useState<"tickets" | "fence">(cfg.startTab ?? "tickets")
  return (
    <div className="space-y-4">
      <Segmented
        label="Optimization problem"
        value={tab}
        onChange={setTab}
        options={[
          { value: "tickets", label: "Concert ticket pricing" },
          { value: "fence", label: "Fence along a river" },
        ]}
      />
      {tab === "tickets" ? <Tickets /> : <Fence />}
    </div>
  )
}
