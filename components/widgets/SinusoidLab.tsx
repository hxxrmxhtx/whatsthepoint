"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Axes, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Segmented, Slider, Stat } from "./primitives"

function Ferris() {
  const [d, setD] = useState(50)
  const [board, setBoard] = useState(2)
  const [T, setT] = useState(8)
  const [t, setTime] = useState(2)
  const r = d / 2
  const c = board + r
  const h = (x: number) => c - r * Math.cos((2 * Math.PI * x) / T)
  const xMax = 2 * T
  const yMax = Math.ceil((board + d + 4) / 10) * 10
  const frame: Frame = { w: 560, h: 240, m: { t: 14, r: 16, b: 36, l: 44 }, xMax, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts: string[] = []
  for (let i = 0; i <= 300; i++) {
    const x = (xMax * i) / 300
    pts.push(`${s.x(x)},${s.y(h(x))}`)
  }
  // wheel drawing
  const W = 200
  const k = 160 / (board + d)
  const wcx = W / 2
  const groundY = 190
  const wcy = groundY - c * k
  const ang = (2 * Math.PI * t) / T
  const rx = wcx + r * k * Math.sin(ang)
  const ry = wcy + r * k * Math.cos(ang)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        You board a Ferris wheel at the bottom and ride two full turns. Your height over time is a sinusoid. Change the wheel and watch the amplitude, period and
        midline change.
      </p>
      <div className="grid gap-4 md:grid-cols-[200px_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox={`0 0 ${W} 200`} className="h-auto w-full" role="img" aria-label="Ferris wheel with rider">
            <rect x="0" y={groundY} width={W} height="10" fill="var(--viz-ground)" />
            <line x1={wcx} x2={wcx - 30} y1={wcy} y2={groundY} stroke="var(--viz-axis)" strokeWidth="3" />
            <line x1={wcx} x2={wcx + 30} y1={wcy} y2={groundY} stroke="var(--viz-axis)" strokeWidth="3" />
            <circle cx={wcx} cy={wcy} r={r * k} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
            <line x1={wcx} y1={wcy} x2={rx} y2={ry} stroke="var(--viz-1)" strokeWidth="1.5" />
            <circle cx={rx} cy={ry} r="7" fill="var(--viz-2)" />
            <line x1={wcx - r * k - 6} x2={wcx + r * k + 6} y1={wcy} y2={wcy} stroke="var(--viz-4)" strokeDasharray="4 3" />
          </svg>
        </div>
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Height versus time">
            <Axes frame={frame} xTicks={niceTicks(xMax, 8)} yTicks={niceTicks(yMax, 5)} xLabel="Time (min)" yLabel="Height (m)" />
            <line x1={s.x(0)} x2={s.x(xMax)} y1={s.y(c)} y2={s.y(c)} stroke="var(--viz-4)" strokeDasharray="5 4" />
            <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
            <circle cx={s.x(t)} cy={s.y(h(t))} r="6" fill="var(--viz-2)" />
          </svg>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="fw-d" label="Wheel diameter" value={d} min={10} max={60} step={1} onChange={setD} format={(v) => `${v} m`} />
        <Slider id="fw-b" label="Boarding height" value={board} min={0} max={10} step={0.5} onChange={setBoard} format={(v) => `${v} m`} />
        <Slider id="fw-T" label="Time for one turn (period)" value={T} min={2} max={20} step={0.5} onChange={setT} format={(v) => `${v} min`} />
        <Slider id="fw-t" label="Time since boarding" value={t} min={0} max={xMax} step={0.1} onChange={setTime} format={(v) => `${v.toFixed(1)} min`} />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Amplitude" value={`${r} m`} sub="radius" />
        <Stat label="Midline" value={`h = ${c}`} sub="axle height" />
        <Stat label="Period" value={`${T} min`} />
        <Stat label="Your height now" value={`${h(t).toFixed(1)} m`} tone="accent" />
      </div>
      <Feedback tone="info">
        h(t) = −{r} cos(360°t ÷ {T}) + {c}. The negative cosine starts you at the bottom ({board} m); you reach the top ({board + d} m) after half a turn, at t = {T / 2} min.
      </Feedback>
    </div>
  )
}

const fmtHr = (x: number) => {
  const hh = Math.floor(x)
  const mm = Math.round((x - hh) * 60)
  return `${hh}:${String(mm).padStart(2, "0")}`
}

function Tides() {
  const [A, setA] = useState(7)
  const [mean, setMean] = useState(8)
  const [high, setHigh] = useState(3)
  const [safe, setSafe] = useState(5)
  const P = 12.4
  const h = (x: number) => mean + A * Math.cos((2 * Math.PI * (x - high)) / P)
  const xMax = 24
  const yMax = Math.ceil((mean + A + 2) / 5) * 5
  const frame: Frame = { w: 560, h: 250, m: { t: 14, r: 16, b: 36, l: 44 }, xMax, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts: string[] = []
  const windows: [number, number][] = []
  let start: number | null = null
  for (let i = 0; i <= 480; i++) {
    const x = (xMax * i) / 480
    const y = h(x)
    pts.push(`${s.x(x)},${s.y(Math.max(0, y))}`)
    if (y < safe && start === null) start = x
    if ((y >= safe || i === 480) && start !== null) {
      windows.push([start, x])
      start = null
    }
  }
  const safeHours = windows.reduce((t, [a, b]) => t + (b - a), 0)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        The Bay of Fundy has some of the highest tides on Earth, and they repeat about every 12.4 hours. Sea caves are only safe to explore when the water is below a
        safe level. Model the tide and find the safe windows.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Tide height over a day with safe windows shaded">
          {windows.map(([a, b], i) => (
            <rect key={i} x={s.x(a)} width={s.x(b) - s.x(a)} y={frame.m.t} height={frame.h - frame.m.t - frame.m.b} fill="var(--success)" opacity={0.15} />
          ))}
          <Axes frame={frame} xTicks={niceTicks(xMax, 8)} yTicks={niceTicks(yMax, 5)} xLabel="Hour of the day" yLabel="Water depth (m)" />
          <line x1={s.x(0)} x2={s.x(xMax)} y1={s.y(safe)} y2={s.y(safe)} stroke="var(--success)" strokeDasharray="6 4" strokeWidth="2" />
          <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
        </svg>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="td-A" label="Amplitude (half the tidal range)" value={A} min={1} max={8} step={0.5} onChange={setA} format={(v) => `${v} m`} />
        <Slider id="td-m" label="Mean water depth" value={mean} min={A} max={15} step={0.5} onChange={setMean} format={(v) => `${v} m`} />
        <Slider id="td-h" label="Time of first high tide" value={high} min={0} max={12} step={0.25} onChange={setHigh} format={fmtHr} />
        <Slider id="td-s" label="Safe level for the caves" value={safe} min={0} max={15} step={0.5} onChange={setSafe} format={(v) => `${v} m`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Tidal range" value={`${2 * A} m`} />
        <Stat label="Period" value="12.4 h" />
        <Stat label="Safe time today" value={`${safeHours.toFixed(1)} h`} tone={safeHours > 0 ? "good" : "bad"} />
      </div>
      <Feedback tone={windows.length ? "good" : "bad"}>
        {windows.length
          ? `Safe windows: ${windows.map(([a, b]) => `${fmtHr(a)}–${fmtHr(b)}`).join(", ")}. Model: d(t) = ${A} cos(360°(t − ${high}) ÷ 12.4) + ${mean}.`
          : "The water never drops below the safe level today. Lower the threshold or wait for a smaller (neap) tide."}
      </Feedback>
    </div>
  )
}

export default function SinusoidLab(cfg: WidgetConfigMap["sinusoid-lab"]) {
  const [tab, setTab] = useState<"ferris" | "tides">(cfg.startTab ?? "ferris")
  return (
    <div className="space-y-4">
      <Segmented
        label="Periodic model"
        value={tab}
        onChange={setTab}
        options={[
          { value: "ferris", label: "Ferris wheel" },
          { value: "tides", label: "Bay of Fundy tides" },
        ]}
      />
      {tab === "ferris" ? <Ferris /> : <Tides />}
    </div>
  )
}
