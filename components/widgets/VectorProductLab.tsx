"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane } from "./plane"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

const rad = (d: number) => (d * Math.PI) / 180
const f2 = (v: number) => (Math.abs(v) < 0.005 ? "0.00" : v.toFixed(2)).replace("-", "−")

function Arrow({ x1, y1, x2, y2, color, id, dashed }: { x1: number; y1: number; x2: number; y2: number; color: string; id: string; dashed?: boolean }) {
  return (
    <>
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={color} />
        </marker>
      </defs>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3" strokeDasharray={dashed ? "6 4" : undefined} markerEnd={`url(#${id})`} />
    </>
  )
}

function Dot() {
  const [F, setF] = useState(50)
  const [ang, setAng] = useState(30)
  const [d, setD] = useState(20)
  const Fx = F * Math.cos(rad(ang))
  const Fy = F * Math.sin(rad(ang))
  const W = Fx * d
  const box = { xMin: -10, xMax: 90, yMin: -10, yMax: 40, h: 260 }
  const k = 70 / 100 // scale force arrows so 100 N spans 70 units
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        You pull a sled with force F at angle θ above the ground while it moves a displacement d along the ground. Only the part of the force along the motion does
        work: <span className="font-mono text-foreground">W = F · d = |F||d|cos θ</span>.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={box} label="Force and displacement vectors">
          {(s) => (
            <>
              <rect x={s.x(-4)} y={s.y(3)} width={s.x(4) - s.x(-4)} height={s.y(-1) - s.y(3)} rx="3" fill="var(--viz-grid)" stroke="var(--viz-axis)" />
              <Arrow id="vp-arrow-d" x1={s.x(0)} y1={s.y(0)} x2={s.x(d * 3.5)} y2={s.y(0)} color="var(--viz-1)" />
              <Arrow id="vp-arrow-f" x1={s.x(0)} y1={s.y(0)} x2={s.x(Fx * k)} y2={s.y(Fy * k)} color="var(--viz-2)" />
              <line x1={s.x(Fx * k)} y1={s.y(Fy * k)} x2={s.x(Fx * k)} y2={s.y(0)} stroke="var(--viz-axis)" strokeDasharray="3 3" />
              <Arrow id="vp-arrow-p" x1={s.x(0)} y1={s.y(-4)} x2={s.x(Fx * k)} y2={s.y(-4)} color="var(--viz-3)" dashed />
            </>
          )}
        </Plane>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-2)" label="Force F" />
        <Swatch color="var(--viz-1)" label="Displacement d" />
        <Swatch color="var(--viz-3)" label="Projection of F onto d (does the work)" dashed />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="vp-F" label="Pull |F|" value={F} min={10} max={100} step={5} onChange={setF} format={(v) => `${v} N`} />
        <Slider id="vp-a" label="Angle θ" value={ang} min={0} max={180} step={5} onChange={setAng} format={(v) => `${v}°`} />
        <Slider id="vp-dd" label="Distance |d|" value={d} min={5} max={25} step={1} onChange={setD} format={(v) => `${v} m`} />
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="F in components" value={`[${f2(Fx)}, ${f2(Fy)}]`} />
        <Stat label="d in components" value={`[${d}, 0]`} />
        <Stat label="Work F · d" value={`${f2(W)} J`} tone={W > 0 ? "good" : W < 0 ? "bad" : "default"} />
        <Stat label="Projection length" value={`${f2(Fx)} N`} tone="accent" />
      </div>
      <Feedback tone="info">
        {`F · d = (${f2(Fx)})(${d}) + (${f2(Fy)})(0) = ${f2(W)} J, the same as ${F} × ${d} × cos ${ang}°. ${
          ang === 90 ? "At 90° the vectors are perpendicular: the dot product is 0 and no work is done." : ang > 90 ? "Beyond 90° the dot product is negative: you're working against the motion." : ""
        }`}
      </Feedback>
    </div>
  )
}

function Cross() {
  const [r, setR] = useState(0.3)
  const [F, setF] = useState(200)
  const [ang, setAng] = useState(90)
  const tau = r * F * Math.sin(rad(ang))
  const rx = r
  const Fx = F * Math.cos(rad(ang))
  const Fy = F * Math.sin(rad(ang))
  const k = 0.25 / 200
  const box = { xMin: -0.1, xMax: 0.9, yMin: -0.3, yMax: 0.3, h: 260 }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Turning a bolt with a wrench: the torque is the cross product <span className="font-mono text-foreground">τ = r × F</span>, with magnitude |r||F| sin θ. It's
        also the area of the parallelogram the two vectors span, and it points along the bolt (out of or into the page).
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={box} label="Wrench torque as a cross product">
          {(s) => (
            <>
              <polygon
                points={`${s.x(0)},${s.y(0)} ${s.x(rx)},${s.y(0)} ${s.x(rx + Fx * k)},${s.y(Fy * k)} ${s.x(Fx * k)},${s.y(Fy * k)}`}
                fill="var(--viz-3)"
                opacity="0.25"
              />
              <line x1={s.x(0)} y1={s.y(0)} x2={s.x(rx)} y2={s.y(0)} stroke="var(--viz-axis)" strokeWidth="12" strokeLinecap="round" opacity="0.35" />
              <circle cx={s.x(0)} cy={s.y(0)} r="10" fill="var(--viz-surface)" stroke="var(--viz-axis)" strokeWidth="3" />
              <Arrow id="vp-arrow-r" x1={s.x(0)} y1={s.y(0)} x2={s.x(rx)} y2={s.y(0)} color="var(--viz-1)" />
              <Arrow id="vp-arrow-f2" x1={s.x(rx)} y1={s.y(0)} x2={s.x(rx + Fx * k)} y2={s.y(Fy * k)} color="var(--viz-2)" />
              <text x={s.x(0) - 4} y={s.y(0) + 28} fontSize="12" fontWeight="700" fill="var(--foreground)">
                {tau > 0.01 ? "⊙ out" : tau < -0.01 ? "⊗ in" : "0"}
              </text>
            </>
          )}
        </Plane>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Lever arm r" />
        <Swatch color="var(--viz-2)" label="Force F" />
        <Swatch color="var(--viz-3)" label="Parallelogram area = |r × F|" />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="vp-r" label="Wrench length |r|" value={r} min={0.1} max={0.6} step={0.05} onChange={setR} format={(v) => `${v.toFixed(2)} m`} />
        <Slider id="vp-F2s" label="Force |F|" value={F} min={50} max={400} step={10} onChange={setF} format={(v) => `${v} N`} />
        <Slider id="vp-ang" label="Angle θ between r and F" value={ang} min={0} max={180} step={5} onChange={setAng} format={(v) => `${v}°`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="|τ| = |r||F| sin θ" value={`${f2(Math.abs(tau))} N·m`} tone="accent" />
        <Stat label="Direction" value={tau > 0.01 ? "out of page (loosens)" : tau < -0.01 ? "into page" : "none"} />
        <Stat label="Best angle" value="90°" />
      </div>
      <Feedback tone={ang === 0 || ang === 180 ? "bad" : "info"}>
        {ang === 0 || ang === 180
          ? "Pushing straight along the wrench gives sin θ = 0: no torque at all, and the parallelogram collapses to a line."
          : `|τ| = ${r.toFixed(2)} × ${F} × sin ${ang}° ≈ ${f2(Math.abs(tau))} N·m. A longer wrench or a push closer to 90° gives more turning force for the same effort.`}
      </Feedback>
    </div>
  )
}

export default function VectorProductLab(cfg: WidgetConfigMap["vector-product-lab"]) {
  const [tab, setTab] = useState<"dot" | "cross">(cfg.startTab ?? "dot")
  return (
    <div className="space-y-4">
      <Segmented
        label="Vector product"
        value={tab}
        onChange={setTab}
        options={[
          { value: "dot", label: "Dot product: work" },
          { value: "cross", label: "Cross product: torque" },
        ]}
      />
      {tab === "dot" ? <Dot /> : <Cross />}
    </div>
  )
}
