"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Axes, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Slider, Stat } from "./primitives"

/** Approximate aluminium mass per cm² of can surface (thin walls, thicker ends), for a "real-world" readout. */
const GRAMS_PER_CM2 = 0.04

export default function CanDesignStudio(cfg: WidgetConfigMap["can-design-studio"]) {
  const V = cfg.volume ?? 355
  const [r, setR] = useState(3.3)
  const h = V / (Math.PI * r * r)
  const SA = 2 * Math.PI * r * r + 2 * Math.PI * r * h
  const rBest = Math.cbrt(V / (2 * Math.PI))
  const hBest = V / (Math.PI * rBest * rBest)
  const SAbest = 2 * Math.PI * rBest * rBest + 2 * Math.PI * rBest * hBest
  const extraPct = (SA / SAbest - 1) * 100
  const tonnesPerBillion = ((SA - SAbest) * GRAMS_PER_CM2 * 1e9) / 1e6

  // SA vs radius chart
  const rMin = 1.5
  const rMax = 8
  const saAt = (x: number) => 2 * Math.PI * x * x + (2 * V) / x
  const yMax = 600
  const frame: Frame = { w: 520, h: 240, m: { t: 12, r: 14, b: 36, l: 50 }, xMax: rMax, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts: string[] = []
  for (let x = rMin; x <= rMax + 1e-9; x += 0.05) pts.push(`${s.x(x)},${s.y(Math.min(saAt(x), yMax))}`)

  // Can drawing, scaled so the tallest option fits
  const scale = 14 // px per cm
  const cw = 2 * r * scale
  const ch = Math.min(h * scale, 300)
  const cx = 110
  const base = 320

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Every can must hold exactly <strong className="text-foreground">{V} mL ({V} cm³)</strong>. Change the radius: the height adjusts automatically to keep the volume
        fixed. Aluminium costs money, so the goal is the smallest surface area.
      </p>
      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox="0 0 220 340" className="h-auto w-full" role="img" aria-label={`Can with radius ${r.toFixed(1)} cm and height ${h.toFixed(1)} cm`}>
            <rect x={cx - cw / 2} y={base - ch} width={cw} height={ch} fill="var(--viz-1)" opacity={0.25} stroke="var(--viz-1)" strokeWidth="2" />
            <ellipse cx={cx} cy={base - ch} rx={cw / 2} ry={Math.max(4, cw / 8)} fill="var(--card)" stroke="var(--viz-1)" strokeWidth="2" />
            <ellipse cx={cx} cy={base} rx={cw / 2} ry={Math.max(4, cw / 8)} fill="none" stroke="var(--viz-1)" strokeWidth="2" />
            <text x={cx} y={base - ch / 2} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">
              h = {h.toFixed(1)} cm
            </text>
            <text x={cx} y={base + 16} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">
              r = {r.toFixed(2)} cm
            </text>
            {h * scale > 300 && (
              <text x={cx} y="14" textAnchor="middle" fontSize="10" fill="var(--danger)">
                (too tall to draw to scale)
              </text>
            )}
          </svg>
        </div>
        <div className="space-y-3">
          <Slider id="can-r" label="Radius" value={r} min={rMin} max={rMax} step={0.05} onChange={setR} format={(v) => `${v.toFixed(2)} cm`} />
          <div className="rounded-xl border border-border bg-viz-surface p-2">
            <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Surface area versus radius">
              <Axes frame={frame} xTicks={niceTicks(rMax, 8)} yTicks={niceTicks(yMax, 6)} xLabel="Radius r (cm)" yLabel="Surface area (cm²)" />
              <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="2.5" />
              <circle cx={s.x(rBest)} cy={s.y(SAbest)} r="5" fill="var(--success)" />
              <circle cx={s.x(r)} cy={s.y(Math.min(SA, yMax))} r="7" fill="var(--card)" stroke="var(--viz-2)" strokeWidth="3" />
            </svg>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Height" value={`${h.toFixed(2)} cm`} sub="h = V ÷ (πr²)" />
        <Stat label="Surface area" value={`${SA.toFixed(1)} cm²`} tone="accent" sub="2πr² + 2πrh" />
        <Stat label="Minimum possible" value={`${SAbest.toFixed(1)} cm²`} tone="good" sub={`at r ≈ ${rBest.toFixed(2)} cm`} />
        <Stat label="Extra metal" value={`${extraPct.toFixed(1)}%`} tone={extraPct < 1 ? "good" : "bad"} />
      </div>
      <Feedback tone={extraPct < 1 ? "good" : "info"}>
        {extraPct < 1
          ? `Near-perfect! The cheapest can has height ≈ ${hBest.toFixed(1)} cm, exactly twice the radius (h = 2r), so it's as tall as it is wide.`
          : `This design uses ${extraPct.toFixed(1)}% more aluminium than the best one. Across 1 billion cans, that's roughly ${tonnesPerBillion.toFixed(0)} tonnes of extra metal (at about ${GRAMS_PER_CM2} g per cm²).`}
      </Feedback>
    </div>
  )
}
