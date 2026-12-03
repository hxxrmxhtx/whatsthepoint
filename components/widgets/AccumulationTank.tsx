"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane } from "./plane"
import { Btn, Feedback, Slider, Stat, Swatch } from "./primitives"

const SEG = 2 // minutes per segment
const N = 6
const CAP = 200

const PRESETS: { label: string; rates: number[] }[] = [
  { label: "Fill, pause, drain", rates: [15, 15, 0, 0, -10, -10] },
  { label: "Steady fill", rates: [8, 8, 8, 8, 8, 8] },
  { label: "Leaky bathtub", rates: [20, 12, 4, -4, -8, -12] },
]

export default function AccumulationTank(cfg: WidgetConfigMap["accumulation-tank"]) {
  const [rates, setRates] = useState<number[]>(PRESETS[0].rates)
  const [V0, setV0] = useState(cfg.start ?? 40)
  const [t, setT] = useState(6)
  const T = SEG * N
  const vol = (time: number) => {
    let v = V0
    for (let i = 0; i < N; i++) {
      const a = i * SEG
      const dt = Math.max(0, Math.min(SEG, time - a))
      v += rates[i] * dt
    }
    return v
  }
  const knots = Array.from({ length: N + 1 }, (_, i) => [i * SEG, vol(i * SEG)] as [number, number])
  const vmin = Math.min(0, ...knots.map((k) => k[1]))
  const vmax = Math.max(CAP, ...knots.map((k) => k[1]))
  const seg = Math.min(N - 1, Math.floor(t / SEG))
  const rateNow = rates[seg]
  const vNow = vol(t)
  const net = vol(T) - V0
  const overflow = knots.some((k) => k[1] > CAP)
  const empty = knots.some((k) => k[1] < 0)
  const setRate = (i: number, v: number) => setRates((r) => r.map((x, j) => (j === i ? v : x)))
  const fill = Math.max(0, Math.min(1, vNow / CAP))
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        You control a tap that can fill (+) or drain (−) a {CAP} L tank. Set the flow rate for each 2-minute block. The top graph is the <strong>rate</strong>; the bottom graph is
        the <strong>amount</strong> in the tank. The slope of the bottom graph is the height of the top one, and the shaded area on top is the change below.
      </p>
      <div className="grid gap-4 lg:grid-cols-[1fr_150px]">
        <div className="space-y-2">
          <div className="rounded-xl border border-border bg-viz-surface p-2">
            <Plane box={{ xMin: 0, xMax: T, yMin: -22, yMax: 22, h: 190 }} label="Accumulation tank flow rate" xLabel="Time (min)" yLabel="Rate (L/min)">
              {(s) => (
                <>
                  {rates.map((r, i) => (
                    <rect
                      key={i}
                      x={s.x(i * SEG)}
                      y={s.y(Math.max(r, 0))}
                      width={s.x(SEG) - s.x(0)}
                      height={Math.abs(s.y(r) - s.y(0))}
                      fill={r >= 0 ? "var(--viz-1)" : "var(--viz-2)"}
                      opacity={0.35}
                    />
                  ))}
                  <polyline
                    points={rates.flatMap((r, i) => [`${s.x(i * SEG)},${s.y(r)}`, `${s.x((i + 1) * SEG)},${s.y(r)}`]).join(" ")}
                    fill="none"
                    stroke="var(--viz-1)"
                    strokeWidth="3"
                  />
                  <line x1={s.x(t)} x2={s.x(t)} y1={s.y(22)} y2={s.y(-22)} stroke="var(--viz-3)" strokeWidth="2" />
                </>
              )}
            </Plane>
          </div>
          <div className="rounded-xl border border-border bg-viz-surface p-2">
            <Plane box={{ xMin: 0, xMax: T, yMin: vmin - 10, yMax: vmax + 10, h: 190 }} label="Accumulation tank volume" xLabel="Time (min)" yLabel="Water (L)">
              {(s) => (
                <>
                  <line x1={s.x(0)} x2={s.x(T)} y1={s.y(CAP)} y2={s.y(CAP)} stroke="var(--danger)" strokeDasharray="6 4" />
                  <polyline points={knots.map(([x, y]) => `${s.x(x)},${s.y(y)}`).join(" ")} fill="none" stroke="var(--viz-4)" strokeWidth="3" />
                  <circle cx={s.x(t)} cy={s.y(vNow)} r="6" fill="var(--viz-3)" />
                </>
              )}
            </Plane>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 120 260" className="h-auto w-full max-w-[150px]" role="img" aria-label={`Tank holding ${vNow.toFixed(0)} litres`}>
            <rect x={20} y={20} width={80} height={220} rx={6} fill="var(--card)" stroke="var(--viz-axis)" strokeWidth="2" />
            <rect x={22} y={238 - 216 * fill} width={76} height={216 * fill} fill="var(--viz-water)" />
            <text x={60} y={14} textAnchor="middle" fontSize="11" fill="var(--viz-axis)">
              {CAP} L
            </text>
            <text x={60} y={256} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">
              {vNow.toFixed(0)} L
            </text>
          </svg>
          <p className="text-center text-xs text-muted-foreground">
            Tap: {rateNow > 0 ? "filling" : rateNow < 0 ? "draining" : "off"} at {Math.abs(rateNow)} L/min
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Filling (positive area)" />
        <Swatch color="var(--viz-2)" label="Draining (negative area)" />
        <Swatch color="var(--viz-4)" label="Water in tank" />
        <Swatch color="var(--danger)" label="Tank capacity" dashed />
      </div>
      <Slider id="at-t" label="Time" value={t} min={0} max={T} step={0.25} onChange={setT} format={(v) => `${v} min`} />
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {rates.map((r, i) => (
          <Slider key={i} id={`at-r${i}`} label={`Rate, minutes ${i * SEG}–${(i + 1) * SEG}`} value={r} min={-20} max={20} step={1} onChange={(v) => setRate(i, v)} format={(v) => `${v > 0 ? "+" : ""}${v} L/min`} />
        ))}
      </div>
      <Slider id="at-v0" label="Water at the start" value={V0} min={0} max={150} step={5} onChange={setV0} format={(v) => `${v} L`} />
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Btn key={p.label} variant="secondary" onClick={() => setRates(p.rates)}>
            {p.label}
          </Btn>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Rate right now" value={`${rateNow} L/min`} sub="= slope of the amount graph" />
        <Stat label="Water right now" value={`${vNow.toFixed(1)} L`} />
        <Stat label="Net change (total area)" value={`${net > 0 ? "+" : ""}${net} L`} tone="accent" sub={rates.map((r) => `${r}×2`).join(" + ")} />
        <Stat label="Water at 12 min" value={`${vol(T)} L`} tone={overflow || empty ? "bad" : "good"} />
      </div>
      <Feedback tone={overflow || empty ? "bad" : "info"}>
        {overflow
          ? "The tank overflows: the amount graph crosses the 200 L line. Lower an early fill rate."
          : empty
            ? "The tank would go below empty. A real tank stops draining at 0 L, so the model breaks here."
            : `Net change = sum of rate × time for each block = ${net} L. The amount graph is steepest where the rate is biggest and flat where the rate is 0. That's the link between derivatives (rate) and integrals (accumulation).`}
      </Feedback>
    </div>
  )
}
