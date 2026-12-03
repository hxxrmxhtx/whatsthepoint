"use client"

import { useEffect, useRef, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

type PresetId = "car" | "ball" | "spring"

interface Preset {
  label: string
  story: string
  s: (t: number) => number
  v: (t: number) => number
  a: (t: number) => number
  sText: string
  vText: string
  aText: string
  tMax: number
  sRange: [number, number]
  vRange: [number, number]
  aRange: [number, number]
  unit: string
}

const PRESETS: Record<PresetId, Preset> = {
  car: {
    label: "Car on a straight road",
    story: "A car's position along a straight road (positive = east of a stop sign).",
    s: (t) => t ** 3 - 9 * t * t + 24 * t,
    v: (t) => 3 * t * t - 18 * t + 24,
    a: (t) => 6 * t - 18,
    sText: "s(t) = t³ − 9t² + 24t",
    vText: "v(t) = 3t² − 18t + 24",
    aText: "a(t) = 6t − 18",
    tMax: 6,
    sRange: [-2, 40],
    vRange: [-6, 26],
    aRange: [-20, 20],
    unit: "m",
  },
  ball: {
    label: "Ball thrown up",
    story: "A ball thrown straight up from 2 m at 20 m/s (height above the ground).",
    s: (t) => -4.9 * t * t + 20 * t + 2,
    v: (t) => -9.8 * t + 20,
    a: () => -9.8,
    sText: "h(t) = −4.9t² + 20t + 2",
    vText: "v(t) = −9.8t + 20",
    aText: "a(t) = −9.8",
    tMax: 4.17,
    sRange: [-2, 25],
    vRange: [-22, 22],
    aRange: [-12, 4],
    unit: "m",
  },
  spring: {
    label: "Mass on a spring",
    story: "A mass bouncing on a spring (displacement from its rest position).",
    s: (t) => 5 * Math.cos(Math.PI * t),
    v: (t) => -5 * Math.PI * Math.sin(Math.PI * t),
    a: (t) => -5 * Math.PI * Math.PI * Math.cos(Math.PI * t),
    sText: "s(t) = 5cos(πt)",
    vText: "v(t) = −5π sin(πt)",
    aText: "a(t) = −5π² cos(πt)",
    tMax: 4,
    sRange: [-6, 6],
    vRange: [-17, 17],
    aRange: [-52, 52],
    unit: "cm",
  },
}

const f2 = (v: number) => (Math.abs(v) < 0.005 ? "0.00" : v.toFixed(2)).replace("-", "−")

function distance(P: Preset, t: number) {
  let total = 0
  const n = 400
  for (let i = 0; i < n; i++) {
    const t0 = (t * i) / n
    const t1 = (t * (i + 1)) / n
    total += Math.abs(P.s(t1) - P.s(t0))
  }
  return total
}

export default function MotionLab(cfg: WidgetConfigMap["motion-lab"]) {
  const [id, setId] = useState<PresetId>(cfg.preset ?? "car")
  const P = PRESETS[id]
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(false)
  const raf = useRef<number | null>(null)
  const last = useRef<number | null>(null)

  useEffect(() => {
    if (!playing) return
    const step = (now: number) => {
      if (last.current !== null) {
        const dt = (now - last.current) / 1000
        setT((prev) => {
          const next = prev + dt * 0.8
          if (next >= P.tMax) {
            setPlaying(false)
            return P.tMax
          }
          return next
        })
      }
      last.current = now
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
      last.current = null
    }
  }, [playing, P.tMax])

  const s = P.s(t)
  const v = P.v(t)
  const a = P.a(t)
  const speeding = Math.abs(v) > 1e-6 && Math.abs(a) > 1e-6 ? v * a > 0 : null
  const [lo, hi] = P.sRange
  const X = (val: number) => 20 + ((val - lo) / (hi - lo)) * 520

  const mini = (f: (t: number) => number, range: [number, number], label: string, color: string) => (
    <Plane box={{ xMin: 0, xMax: P.tMax, yMin: range[0], yMax: range[1], h: 150 }} label={label} yLabel={label} xLabel="t">
      {(sc) => (
        <>
          <path d={curvePath(f, sc)} fill="none" stroke={color} strokeWidth="2.5" />
          <line x1={sc.x(t)} x2={sc.x(t)} y1={sc.y(range[0])} y2={sc.y(range[1])} stroke="var(--viz-axis)" strokeDasharray="3 3" />
          <circle cx={sc.x(t)} cy={sc.y(f(t))} r="5" fill={color} />
        </>
      )}
    </Plane>
  )

  return (
    <div className="space-y-4">
      <Segmented
        label="Motion"
        value={id}
        onChange={(v2) => {
          setId(v2)
          setT(0)
          setPlaying(false)
        }}
        options={(Object.keys(PRESETS) as PresetId[]).map((k) => ({ value: k, label: PRESETS[k].label }))}
      />
      <p className="text-sm text-muted-foreground">
        {P.story} Velocity is the derivative of position, and acceleration is the derivative of velocity:{" "}
        <span className="font-mono text-foreground">
          {P.sText}, {P.vText}, {P.aText}
        </span>
        .
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 90" className="h-auto w-full" role="img" aria-label="Particle on a line with velocity and acceleration arrows">
          <defs>
            <marker id="ml-arrow-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--viz-2)" />
            </marker>
            <marker id="ml-arrow-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--viz-3)" />
            </marker>
          </defs>
          <line x1={20} x2={540} y1={55} y2={55} stroke="var(--viz-axis)" strokeWidth="1.5" />
          <line x1={X(0)} x2={X(0)} y1={48} y2={62} stroke="var(--viz-axis)" strokeWidth="1.5" />
          <text x={X(0)} y={78} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
            0
          </text>
          {Math.abs(v) > 0.05 && (
            <line x1={X(s)} x2={X(s) + Math.sign(v) * Math.min(120, 10 + Math.abs(v) * 4)} y1={30} y2={30} stroke="var(--viz-2)" strokeWidth="3" markerEnd="url(#ml-arrow-v)" />
          )}
          {Math.abs(a) > 0.05 && (
            <line x1={X(s)} x2={X(s) + Math.sign(a) * Math.min(120, 10 + Math.abs(a) * 3)} y1={16} y2={16} stroke="var(--viz-3)" strokeWidth="3" markerEnd="url(#ml-arrow-a)" />
          )}
          <circle cx={X(s)} cy={55} r="9" fill="var(--viz-1)" stroke="var(--card)" strokeWidth="2" />
        </svg>
      </div>
      <div className="grid gap-2 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-viz-surface p-1">{mini(P.s, P.sRange, "s", "var(--viz-1)")}</div>
        <div className="rounded-xl border border-border bg-viz-surface p-1">{mini(P.v, P.vRange, "v", "var(--viz-2)")}</div>
        <div className="rounded-xl border border-border bg-viz-surface p-1">{mini(P.a, P.aRange, "a", "var(--viz-3)")}</div>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[14rem] flex-1">
          <Slider id="ml-t" label="Time t" value={t} min={0} max={P.tMax} step={0.01} onChange={(val) => { setT(val); setPlaying(false) }} format={(val) => `${val.toFixed(2)} s`} />
        </div>
        <Btn onClick={() => { if (t >= P.tMax) setT(0); setPlaying((p) => !p) }}>{playing ? "Pause" : "Play"}</Btn>
        <Btn variant="ghost" onClick={() => { setT(0); setPlaying(false) }}>Reset</Btn>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
        <Stat label="Position" value={`${f2(s)} ${P.unit}`} />
        <Stat label="Velocity" value={`${f2(v)} ${P.unit}/s`} tone="accent" />
        <Stat label="Acceleration" value={`${f2(a)} ${P.unit}/s²`} />
        <Stat label="Speed is…" value={speeding === null ? "steady" : speeding ? "increasing" : "decreasing"} tone={speeding ? "good" : speeding === false ? "bad" : "default"} />
        <Stat label="Distance travelled" value={`${f2(distance(P, t))} ${P.unit}`} />
      </div>
      <Feedback tone="info">
        {Math.abs(v) < 0.15
          ? "The velocity is about 0: the object is momentarily at rest, often a turning point where it changes direction."
          : `Moving ${v > 0 ? "in the positive direction" : "in the negative direction"}. Velocity and acceleration have ${v * a > 0 ? "the same sign, so it's speeding up" : "opposite signs, so it's slowing down"}.`}
      </Feedback>
    </div>
  )
}
