"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

/* ---------------- Statue scaler ---------------- */

function Figure({ x, base, k, color }: { x: number; base: number; k: number; color: string }) {
  const u = 14 * k
  return (
    <g transform={`translate(${x}, ${base})`}>
      <circle cx={0} cy={-u * 6.6} r={u * 0.9} fill={color} />
      <rect x={-u * 1.1} y={-u * 5.6} width={u * 2.2} height={u * 2.8} rx={u * 0.4} fill={color} />
      <rect x={-u * 1.9} y={-u * 5.4} width={u * 0.7} height={u * 2.4} rx={u * 0.3} fill={color} />
      <rect x={u * 1.2} y={-u * 5.4} width={u * 0.7} height={u * 2.4} rx={u * 0.3} fill={color} />
      <rect x={-u * 1.0} y={-u * 2.8} width={u * 0.8} height={u * 2.8} rx={u * 0.3} fill={color} />
      <rect x={u * 0.2} y={-u * 2.8} width={u * 0.8} height={u * 2.8} rx={u * 0.3} fill={color} />
    </g>
  )
}

function Statue() {
  const [k, setK] = useState(2)
  const H = 1.5
  const A = 3.2
  const M = 90
  const fmt = (v: number) => (v >= 1000 ? Math.round(v).toLocaleString("en-CA") : Number(v.toFixed(2)).toString())
  const maxBar = Math.max(k ** 3, 8)
  const bars = [
    { label: "Height", factor: k, color: "var(--viz-1)", note: "× k" },
    { label: "Paint (surface area)", factor: k ** 2, color: "var(--viz-3)", note: "× k²" },
    { label: "Bronze (volume, mass)", factor: k ** 3, color: "var(--viz-2)", note: "× k³" },
  ]
  const drawK = Math.min(k, 2.6)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A sculptor's model is {H} m tall, needs {A} m² of paint and contains {M} kg of bronze. The city wants a giant version scaled by a factor of k. Lengths scale by k, but
        areas and volumes don't.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label={`Original figure next to a copy scaled by ${k}`}>
          <line x1={20} x2={540} y1={280} y2={280} stroke="var(--viz-axis)" />
          <Figure x={110} base={280} k={1} color="var(--viz-4)" />
          <Figure x={360} base={280} k={drawK} color="var(--viz-1)" />
          <text x={110} y={296} textAnchor="middle" fontSize="11" fill="var(--viz-axis)">
            model, {H} m
          </text>
          <text x={360} y={296} textAnchor="middle" fontSize="11" fill="var(--viz-axis)">
            scaled ×{k}
            {k > drawK ? " (drawn smaller to fit)" : ""}, {fmt(H * k)} m
          </text>
        </svg>
      </div>
      <Slider id="sf-k" label="Scale factor k" value={k} min={0.5} max={10} step={0.5} onChange={setK} format={(v) => `× ${v}`} />
      <div className="flex flex-wrap gap-2">
        {[2, 3, 10].map((v) => (
          <Btn key={v} variant={k === v ? "primary" : "secondary"} onClick={() => setK(v)}>
            k = {v}
          </Btn>
        ))}
      </div>
      <div className="space-y-2 rounded-xl border border-border bg-card p-3">
        {bars.map((b) => (
          <div key={b.label} className="grid grid-cols-[10rem_1fr_5rem] items-center gap-2 text-sm">
            <span className="font-semibold text-foreground">{b.label}</span>
            <div className="h-4 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full" style={{ width: `${Math.max(1, (b.factor / maxBar) * 100)}%`, background: b.color }} />
            </div>
            <span className="text-right font-mono tabular-nums text-foreground">
              ×{fmt(b.factor)} <span className="text-xs text-muted-foreground">{b.note}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Height" value={`${fmt(H * k)} m`} />
        <Stat label="Paint" value={`${fmt(A * k * k)} m²`} />
        <Stat label="Bronze" value={`${fmt(M * k ** 3)} kg`} tone="accent" />
        <Stat label="Stress on legs" value={`×${fmt(k)}`} tone={k >= 5 ? "bad" : "default"} sub="weight k³ ÷ leg area k²" />
      </div>
      <Feedback tone={k >= 5 ? "bad" : "info"}>
        {`Scaling by ${k}: paint is ×${fmt(k * k)} and bronze is ×${fmt(k ** 3)}. The legs' cross-section grows by k² but the weight they carry grows by k³, so the pressure on each leg grows by k = ${k}. `}
        {k >= 5 ? "That's why giant statues need steel frames, and why real giants and King-Kong-sized gorillas couldn't stand up." : "Try k = 10 to see why giants can't exist."}
      </Feedback>
    </div>
  )
}

/* ---------------- Pizza value ---------------- */

function Pizza() {
  const [d1, setD1] = useState(25)
  const [p1, setP1] = useState(12)
  const [d2, setD2] = useState(40)
  const [p2, setP2] = useState(24)
  const a1 = Math.PI * (d1 / 2) ** 2
  const a2 = Math.PI * (d2 / 2) ** 2
  const v1 = (p1 / a1) * 100
  const v2 = (p2 / a2) * 100
  const better = v1 < v2 ? "small" : "large"
  const S = 4.2
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A pizzeria sells a small and a large pizza. The diameter ratio is the scale factor, so the area (how much pizza you actually eat) grows by its square. Which is the
        better deal per square centimetre?
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 240" className="h-auto w-full" role="img" aria-label="Two pizzas drawn to scale">
          <circle cx={140} cy={120} r={(d1 / 2) * S} fill="var(--viz-3)" opacity={0.8} stroke="var(--viz-2)" strokeWidth="4" />
          <circle cx={390} cy={120} r={(d2 / 2) * S} fill="var(--viz-3)" opacity={0.8} stroke="var(--viz-2)" strokeWidth="4" />
          <text x={140} y={124} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--foreground)">
            {d1} cm · ${p1}
          </text>
          <text x={390} y={124} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--foreground)">
            {d2} cm · ${p2}
          </text>
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-3)" label="Drawn to the same scale" />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="pz-d1" label="Small diameter" value={d1} min={15} max={35} onChange={setD1} format={(v) => `${v} cm`} />
        <Slider id="pz-p1" label="Small price" value={p1} min={5} max={25} step={0.5} onChange={setP1} format={(v) => `$${v}`} />
        <Slider id="pz-d2" label="Large diameter" value={d2} min={30} max={50} onChange={setD2} format={(v) => `${v} cm`} />
        <Slider id="pz-p2" label="Large price" value={p2} min={10} max={45} step={0.5} onChange={setP2} format={(v) => `$${v}`} />
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Scale factor" value={`×${(d2 / d1).toFixed(2)}`} />
        <Stat label="Area ratio" value={`×${(a2 / a1).toFixed(2)}`} tone="accent" sub="(scale factor)²" />
        <Stat label="Small: $ per 100 cm²" value={`$${v1.toFixed(2)}`} tone={better === "small" ? "good" : "default"} />
        <Stat label="Large: $ per 100 cm²" value={`$${v2.toFixed(2)}`} tone={better === "large" ? "good" : "default"} />
      </div>
      <Feedback tone="info">
        {`The large is ${(d2 / d1).toFixed(2)}× as wide but ${(a2 / a1).toFixed(2)}× the pizza, for ${(p2 / p1).toFixed(2)}× the price. The ${better} pizza is the better deal per square centimetre.`}
      </Feedback>
    </div>
  )
}

export default function ScaleFactorLab(cfg: WidgetConfigMap["scale-factor-lab"]) {
  const [tab, setTab] = useState<"statue" | "pizza">(cfg.startTab ?? "statue")
  return (
    <div className="space-y-4">
      <Segmented
        label="Scale factor lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "statue", label: "Giant statue" },
          { value: "pizza", label: "Pizza deal" },
        ]}
      />
      {tab === "statue" ? <Statue /> : <Pizza />}
    </div>
  )
}
