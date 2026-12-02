"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Axes, makeScales, niceTicks, type Frame } from "./chart"
import { Btn, Feedback, Slider, Stat } from "./primitives"

const G = 9.8
const rad = (d: number) => (d * Math.PI) / 180
const r1 = (v: number) => Math.round(v * 10) / 10

function newTarget() {
  return { d: Math.round(10 + Math.random() * 22), h: r1(1 + Math.random() * 3) }
}

export default function ProjectileLaunch(cfg: WidgetConfigMap["projectile-launch"]) {
  const [v, setV] = useState(cfg.speed ?? 15)
  const [ang, setAng] = useState(cfg.angle ?? 45)
  const [h0, setH0] = useState(cfg.height ?? 1)
  const [target, setTarget] = useState(newTarget)
  const [shots, setShots] = useState(0)
  const [hits, setHits] = useState(0)
  const [last, setLast] = useState<{ ok: boolean; miss: number } | null>(null)

  // Path as a quadratic in horizontal distance x: y = a x² + b x + c
  const cos = Math.cos(rad(ang))
  const a = -G / (2 * v * v * cos * cos)
  const b = Math.tan(rad(ang))
  const c = h0
  const xv = -b / (2 * a)
  const yv = c - (b * b) / (4 * a)
  const disc = b * b - 4 * a * c
  const xLand = (-b - Math.sqrt(disc)) / (2 * a) // a < 0, so this is the positive root
  const yAt = (x: number) => a * x * x + b * x + c

  const xMax = Math.max(10, Math.ceil((Math.max(xLand, target.d) + 3) / 5) * 5)
  const yMax = Math.max(6, Math.ceil((Math.max(yv, target.h) + 1.5) / 2) * 2)
  const frame: Frame = { w: 600, h: 300, m: { t: 14, r: 16, b: 36, l: 44 }, xMax, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts: string[] = []
  const N = 120
  for (let i = 0; i <= N; i++) {
    const x = (xLand * i) / N
    pts.push(`${s.x(x)},${s.y(Math.max(0, yAt(x)))}`)
  }

  const fire = () => {
    const miss = yAt(target.d) - target.h
    const ok = target.d <= xLand && Math.abs(miss) <= 0.25
    setShots((n) => n + 1)
    if (ok) setHits((n) => n + 1)
    setLast({ ok, miss: target.d > xLand ? NaN : miss })
  }

  const fmt = (n: number, d = 2) => (n < 0 ? `− ${Math.abs(n).toFixed(d)}` : `+ ${n.toFixed(d)}`)

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Launch a ball at the target hoop. The path is a parabola: watch its <strong className="text-foreground">vertex</strong> (max height),{" "}
        <strong className="text-foreground">axis of symmetry</strong>, <strong className="text-foreground">y-intercept</strong> (launch height) and{" "}
        <strong className="text-foreground">zero</strong> (landing spot) update as you aim.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Projectile path with vertex, axis of symmetry and zero">
          <Axes frame={frame} xTicks={niceTicks(xMax, 8)} yTicks={niceTicks(yMax, 5)} xLabel="Horizontal distance x (m)" yLabel="Height y (m)" />
          <line x1={s.x(xv)} x2={s.x(xv)} y1={s.y(0)} y2={s.y(yv)} stroke="var(--viz-4)" strokeWidth="1.5" strokeDasharray="5 4" />
          <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
          {/* target hoop */}
          <line x1={s.x(target.d)} x2={s.x(target.d)} y1={s.y(0)} y2={s.y(target.h)} stroke="var(--viz-axis)" strokeWidth="3" />
          <ellipse cx={s.x(target.d) - 8} cy={s.y(target.h)} rx="9" ry="3.5" fill="none" stroke="var(--viz-2)" strokeWidth="3" />
          <text x={s.x(target.d)} y={s.y(target.h) - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-2)">
            target ({target.d}, {target.h})
          </text>
          <circle cx={s.x(0)} cy={s.y(c)} r="5" fill="var(--viz-3)" />
          <circle cx={s.x(xv)} cy={s.y(yv)} r="6" fill="var(--viz-4)" />
          <text x={s.x(xv)} y={s.y(yv) - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-4)">
            vertex ({xv.toFixed(1)}, {yv.toFixed(1)})
          </text>
          <circle cx={s.x(xLand)} cy={s.y(0)} r="6" fill="var(--danger)" />
          <text x={s.x(xLand)} y={s.y(0) - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
            zero x ≈ {xLand.toFixed(1)}
          </text>
        </svg>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Slider id="pl-v" label="Launch speed" value={v} min={5} max={25} step={0.5} onChange={setV} format={(x) => `${x} m/s`} />
        <Slider id="pl-a" label="Launch angle" value={ang} min={10} max={80} step={1} onChange={setAng} format={(x) => `${x}°`} />
        <Slider id="pl-h" label="Launch height" value={h0} min={0} max={3} step={0.1} onChange={setH0} format={(x) => `${x.toFixed(1)} m`} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={fire}>Fire at the target</Btn>
        <Btn variant="secondary" onClick={() => { setTarget(newTarget()); setLast(null) }}>
          New target
        </Btn>
      </div>
      <div className="rounded-xl border border-border bg-card px-4 py-3 font-mono text-sm text-foreground">
        y = {a.toFixed(4)}x² {fmt(b, 3)}x {fmt(c, 1)}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Max height (vertex)" value={`${yv.toFixed(2)} m`} tone="accent" />
        <Stat label="Axis of symmetry" value={`x = ${xv.toFixed(2)}`} />
        <Stat label="Lands at (zero)" value={`${xLand.toFixed(2)} m`} />
        <Stat label="Hits" value={`${hits} / ${shots}`} tone={hits ? "good" : "default"} />
      </div>
      {last && (
        <Feedback tone={last.ok ? "good" : "bad"}>
          {last.ok
            ? "Swish! The parabola passes through the target point."
            : Number.isNaN(last.miss)
              ? `The ball lands at x ≈ ${xLand.toFixed(1)} m, before reaching the target at ${target.d} m. Increase the speed or change the angle.`
              : `At x = ${target.d} m the ball is at ${yAt(target.d).toFixed(2)} m: ${last.miss > 0 ? "too high" : "too low"} by ${Math.abs(last.miss).toFixed(2)} m.`}
        </Feedback>
      )}
    </div>
  )
}
