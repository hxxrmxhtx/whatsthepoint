"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

const f1 = (v: number) => v.toFixed(1)

function Box() {
  const [W, setW] = useState(20)
  const [L, setL] = useState(30)
  const [x, setX] = useState(2)
  const maxCut = Math.min(W, L) / 2
  const cut = Math.min(x, maxCut - 0.1)
  const V = (c: number) => (c <= 0 || c >= maxCut ? NaN : c * (L - 2 * c) * (W - 2 * c))
  const best = (W + L - Math.sqrt((W + L) ** 2 - 3 * W * L)) / 6
  const Vbest = V(best)
  const dV = 12 * cut * cut - 4 * (W + L) * cut + W * L
  const scale = 220 / Math.max(W, L)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Cut equal squares from the corners of a {W} × {L} cm sheet and fold up the sides. Volume{" "}
        <span className="font-mono">V(x) = x({L} − 2x)({W} − 2x)</span>. Calculus finds the best cut: set V′(x) = 0.
      </p>
      <div className="grid gap-3 md:grid-cols-[auto_1fr]">
        <div className="flex items-center justify-center rounded-xl border border-border bg-viz-surface p-3">
          <svg width={L * scale + 20} height={W * scale + 20} role="img" aria-label="Cardboard sheet with corner cuts">
            <rect x={10} y={10} width={L * scale} height={W * scale} fill="var(--viz-grid)" stroke="var(--viz-axis)" />
            <rect x={10 + cut * scale} y={10 + cut * scale} width={(L - 2 * cut) * scale} height={(W - 2 * cut) * scale} fill="var(--primary-soft)" stroke="var(--primary)" strokeDasharray="5 3" />
            {[
              [0, 0],
              [L - cut, 0],
              [0, W - cut],
              [L - cut, W - cut],
            ].map(([cx, cy], i) => (
              <rect key={i} x={10 + cx * scale} y={10 + cy * scale} width={cut * scale} height={cut * scale} fill="var(--danger)" opacity="0.55" />
            ))}
          </svg>
        </div>
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <Plane box={{ xMin: 0, xMax: maxCut, yMin: 0, yMax: Math.ceil((Vbest * 1.15) / 100) * 100, h: 230 }} label="Volume against cut size" xLabel="x (cm)" yLabel="V (cm³)">
            {(s) => (
              <>
                <path d={curvePath(V, s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
                <path d={curvePath((t) => V(cut) + dV * (t - cut), s)} fill="none" stroke="var(--viz-2)" strokeWidth="2" strokeDasharray="6 4" />
                <circle cx={s.x(best)} cy={s.y(Vbest)} r="6" fill="var(--viz-3)" />
                <circle cx={s.x(cut)} cy={s.y(V(cut))} r="6" fill="var(--viz-2)" stroke="var(--card)" strokeWidth="2" />
              </>
            )}
          </Plane>
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="V(x)" />
        <Swatch color="var(--viz-2)" label="Tangent at your cut (slope V′)" dashed />
        <Swatch color="var(--viz-3)" label="Maximum (V′ = 0)" />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="os-w" label="Sheet width" value={W} min={10} max={40} step={1} onChange={setW} format={(v) => `${v} cm`} />
        <Slider id="os-l" label="Sheet length" value={L} min={10} max={40} step={1} onChange={setL} format={(v) => `${v} cm`} />
        <Slider id="os-x" label="Cut size x" value={cut} min={0.2} max={Math.max(0.3, maxCut - 0.2)} step={0.05} onChange={setX} format={(v) => `${v.toFixed(2)} cm`} />
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Your volume" value={`${Math.round(V(cut))} cm³`} />
        <Stat label="V′(x) at your cut" value={dV.toFixed(1)} tone={Math.abs(dV) < 5 ? "good" : "default"} />
        <Stat label="Best cut" value={`${best.toFixed(2)} cm`} tone="accent" />
        <Stat label="Maximum volume" value={`${Math.round(Vbest)} cm³`} tone="accent" />
      </div>
      <Feedback tone={Math.abs(cut - best) < 0.06 ? "good" : "info"}>
        {Math.abs(cut - best) < 0.06
          ? `You found it: the tangent is flat, V′ ≈ 0, and the volume is the maximum, about ${Math.round(Vbest)} cm³.`
          : `V′(x) = 12x² − ${4 * (W + L)}x + ${W * L}. ${dV > 0 ? "V′ > 0: a bigger cut still increases the volume." : "V′ < 0: you've cut too much; the volume is falling."}`}
      </Feedback>
    </div>
  )
}

function Pipeline() {
  const [w, setW] = useState(2)
  const [d, setD] = useState(8)
  const [cw, setCw] = useState(5)
  const [cl, setCl] = useState(3)
  const [x, setX] = useState(4)
  const C = (t: number) => (t < 0 || t > d ? NaN : cw * Math.sqrt(w * w + t * t) + cl * (d - t))
  const opt = cw > cl ? Math.min(d, (w * cl) / Math.sqrt(cw * cw - cl * cl)) : d
  const xs = Math.min(x, d)
  const sc = 260 / (d + 1)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A pipeline runs from a pumping station across a {w} km river, then along the far shore to a refinery {d} km downstream. Underwater pipe costs ${cw}M per km;
        land pipe costs ${cl}M per km. Where should the pipe come ashore?
      </p>
      <div className="grid gap-3 md:grid-cols-[auto_1fr]">
        <div className="flex items-center justify-center rounded-xl border border-border bg-viz-surface p-3">
          <svg width={(d + 1) * sc + 20} height={w * sc + 60} role="img" aria-label="Pipeline route across a river">
            <rect x={10} y={30} width={(d + 1) * sc} height={w * sc} fill="var(--viz-water)" opacity="0.5" />
            <circle cx={10} cy={30 + w * sc} r="6" fill="var(--viz-1)" />
            <text x={14} y={48 + w * sc} fontSize="10" fill="var(--viz-axis)">
              pump
            </text>
            <circle cx={10 + d * sc} cy={30} r="6" fill="var(--viz-2)" />
            <text x={10 + d * sc - 20} y={22} fontSize="10" fill="var(--viz-axis)">
              refinery
            </text>
            <line x1={10} y1={30 + w * sc} x2={10 + xs * sc} y2={30} stroke="var(--viz-1)" strokeWidth="3" />
            <line x1={10 + xs * sc} y1={30} x2={10 + d * sc} y2={30} stroke="var(--viz-3)" strokeWidth="3" />
          </svg>
        </div>
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <Plane box={{ xMin: 0, xMax: d, yMin: 0, yMax: Math.ceil(Math.max(C(0), C(d)) * 1.1), h: 230 }} label="Total pipeline cost" xLabel="x (km)" yLabel="$M">
            {(s) => (
              <>
                <path d={curvePath(C, s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
                <circle cx={s.x(opt)} cy={s.y(C(opt))} r="6" fill="var(--viz-3)" />
                <circle cx={s.x(xs)} cy={s.y(C(xs))} r="6" fill="var(--viz-2)" stroke="var(--card)" strokeWidth="2" />
              </>
            )}
          </Plane>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="pl-x" label="Landing point x (km downstream)" value={xs} min={0} max={d} step={0.05} onChange={setX} format={(v) => `${v.toFixed(2)} km`} />
        <Slider id="pl-cw" label="Underwater cost" value={cw} min={2} max={10} step={0.5} onChange={setCw} format={(v) => `$${v}M/km`} />
        <Slider id="pl-cl" label="Land cost" value={cl} min={1} max={8} step={0.5} onChange={setCl} format={(v) => `$${v}M/km`} />
        <Slider id="pl-w" label="River width" value={w} min={1} max={5} step={0.5} onChange={setW} format={(v) => `${v} km`} />
        <Slider id="pl-d" label="Refinery distance" value={d} min={3} max={15} step={1} onChange={setD} format={(v) => `${v} km`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Your cost" value={`$${f1(C(xs))}M`} />
        <Stat label="Best landing point" value={`${opt.toFixed(2)} km`} tone="accent" />
        <Stat label="Minimum cost" value={`$${f1(C(opt))}M`} tone="good" />
      </div>
      <Feedback tone="info">
        {cw > cl
          ? `C(x) = ${cw}√(${w}² + x²) + ${cl}(${d} − x). Setting C′(x) = ${cw}x ÷ √(${w * w} + x²) − ${cl} = 0 gives x = ${opt.toFixed(2)} km, saving $${f1(C(xs) - C(opt))}M compared with your route.`
          : "Underwater pipe is no more expensive than land pipe, so the cheapest route goes straight to the refinery underwater."}
      </Feedback>
    </div>
  )
}

export default function OptimizationStudio(cfg: WidgetConfigMap["optimization-studio"]) {
  const [tab, setTab] = useState<"box" | "pipeline">(cfg.startTab ?? "box")
  return (
    <div className="space-y-4">
      <Segmented
        label="Optimization problem"
        value={tab}
        onChange={setTab}
        options={[
          { value: "box", label: "Biggest box" },
          { value: "pipeline", label: "Cheapest pipeline" },
        ]}
      />
      {tab === "box" ? <Box /> : <Pipeline />}
    </div>
  )
}
