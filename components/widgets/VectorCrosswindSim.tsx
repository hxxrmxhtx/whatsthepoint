"use client"

import { Plane, Play, RotateCcw } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Slider, Stat, Swatch } from "./primitives"

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI
const norm360 = (d: number) => ((d % 360) + 360) % 360

/** Bearing (clockwise from North) + magnitude → (east, north) components. */
const fromBearing = (bearing: number, mag: number) => ({ e: mag * Math.sin(rad(bearing)), n: mag * Math.cos(rad(bearing)) })
const toBearing = (e: number, n: number) => norm360(deg(Math.atan2(e, n)))

const RUNWAY_DIST = 450 // km due North

export default function VectorCrosswindSim({ windSpeed: w0 = 80, windFromDeg: wf0 = 270, airspeed: a0 = 400 }: WidgetConfigMap["vector-crosswind-sim"]) {
  const [airspeed, setAirspeed] = useState(a0)
  const [heading, setHeading] = useState(0)
  const [windSpeed, setWindSpeed] = useState(w0)
  const [windFrom, setWindFrom] = useState(wf0)
  const [t, setT] = useState<number | null>(null) // animation progress 0..1
  const raf = useRef<number | null>(null)

  const air = fromBearing(heading, airspeed)
  const wind = fromBearing(norm360(windFrom + 180), windSpeed) // wind blows TOWARD from+180
  const ground = { e: air.e + wind.e, n: air.n + wind.n }
  const groundSpeed = Math.hypot(ground.e, ground.n)
  const track = toBearing(ground.e, ground.n)
  const drift = ((track - heading + 540) % 360) - 180
  const trackErr = ((track + 540) % 360) - 180 // deviation from 000°

  // Ideal heading to hold a 000° track: sin(correction) = -crosswind / airspeed
  const crossE = wind.e
  const ideal = Math.abs(crossE) < airspeed ? norm360(-deg(Math.asin(crossE / airspeed))) : null

  // where the plane is after flying long enough to cover the north distance
  const tFinish = ground.n > 0 ? RUNWAY_DIST / ground.n : Infinity
  const landEast = Number.isFinite(tFinish) ? ground.e * tFinish : Infinity
  const success = Number.isFinite(landEast) && Math.abs(landEast) <= 4

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current)
  }, [])

  const fly = () => {
    if (raf.current) cancelAnimationFrame(raf.current)
    const start = performance.now()
    const dur = 2200
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      setT(p)
      if (p < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }

  // ---------- Map scene (left) ----------
  const MW = 300
  const MH = 340
  const kmScale = (MH - 60) / RUNWAY_DIST
  const mx = (e: number) => MW / 2 + e * kmScale
  const my = (n: number) => MH - 30 - n * kmScale
  const progressHours = t !== null && Number.isFinite(tFinish) ? t * tFinish : 0
  const planeE = ground.e * progressHours
  const planeN = ground.n * progressHours

  // ---------- Vector diagram (right) ----------
  const VW = 300
  const VH = 340
  const vScale = 200 / Math.max(airspeed, 1)
  const ox = VW / 2
  const oy = VH - 40
  const arrow = (fromE: number, fromN: number, toE: number, toN: number, color: string, label: string) => {
    const x1 = ox + fromE * vScale
    const y1 = oy - fromN * vScale
    const x2 = ox + toE * vScale
    const y2 = oy - toN * vScale
    const ang = Math.atan2(y2 - y1, x2 - x1)
    const h = 10
    return (
      <g>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} />
        <polygon
          points={`${x2},${y2} ${x2 - h * Math.cos(ang - 0.4)},${y2 - h * Math.sin(ang - 0.4)} ${x2 - h * Math.cos(ang + 0.4)},${y2 - h * Math.sin(ang + 0.4)}`}
          fill={color}
        />
        <text x={(x1 + x2) / 2 + 8} y={(y1 + y2) / 2} fontSize="16" fontWeight="800" fill={color}>
          {label}
        </text>
      </g>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {/* Map */}
          <div className="rounded-xl border border-border bg-viz-surface p-1.5">
            <svg viewBox={`0 0 ${MW} ${MH}`} className="mx-auto h-auto max-h-[380px] w-full" role="img" aria-label="Flight map toward runway due north">
              <text x={MW / 2} y={14} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--viz-axis)">
                N ↑ Flight map
              </text>
              {/* runway */}
              <rect x={mx(0) - 6} y={my(RUNWAY_DIST) - 16} width={12} height={32} fill="var(--viz-axis)" rx={2} />
              <rect x={mx(-4)} y={my(RUNWAY_DIST) - 18} width={(8 * kmScale) || 2} height={36} fill="var(--success)" opacity={0.25} />
              <text x={mx(0) + 12} y={my(RUNWAY_DIST) + 4} fontSize="13" fill="var(--foreground)" fontWeight="600">
                Runway
              </text>
              {/* intended track */}
              <line x1={mx(0)} y1={my(0)} x2={mx(0)} y2={my(RUNWAY_DIST)} stroke="var(--viz-axis)" strokeDasharray="4 5" />
              {/* actual path so far */}
              {t !== null && <line x1={mx(0)} y1={my(0)} x2={mx(planeE)} y2={my(planeN)} stroke={success ? "var(--success)" : "var(--viz-5)"} strokeWidth={2.5} />}
              {/* plane */}
              <g transform={`translate(${mx(planeE)} ${my(planeN)}) rotate(${heading})`}>
                <path d="M0,-11 L3,-3 L11,2 L11,4 L3,2 L2,8 L5,11 L-5,11 L-2,8 L-3,2 L-11,4 L-11,2 L-3,-3 Z" fill="var(--viz-1)" />
              </g>
              {/* wind sock arrow */}
              <g transform={`translate(${MW - 34} 40) rotate(${norm360(windFrom + 180)})`}>
                <line x1={0} y1={14} x2={0} y2={-14} stroke="var(--viz-2)" strokeWidth={3} />
                <polygon points="0,-18 -6,-8 6,-8" fill="var(--viz-2)" />
              </g>
              <text x={MW - 34} y={72} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--viz-2)">
                wind
              </text>
            </svg>
          </div>
          {/* Vector diagram */}
          <div className="rounded-xl border border-border bg-viz-surface p-1.5">
            <svg viewBox={`0 0 ${VW} ${VH}`} className="mx-auto h-auto max-h-[380px] w-full" role="img" aria-label="Tip-to-tail vector diagram">
              <text x={VW / 2} y={14} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--viz-axis)">
                Tip-to-tail vectors
              </text>
              <line x1={ox} y1={20} x2={ox} y2={VH - 10} stroke="var(--viz-grid)" />
              <line x1={10} y1={oy} x2={VW - 10} y2={oy} stroke="var(--viz-grid)" />
              {arrow(0, 0, air.e, air.n, "var(--viz-1)", "a")}
              {arrow(air.e, air.n, ground.e, ground.n, "var(--viz-2)", "w")}
              {arrow(0, 0, ground.e, ground.n, "var(--viz-3)", "r")}
              <circle cx={ox} cy={oy} r={3} fill="var(--foreground)" />
            </svg>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Slider id="v-h" label="Your heading (where the nose points)" value={heading} min={-40} max={40} step={0.5} onChange={(v) => { setHeading(v); setT(null) }} format={(v) => `${norm360(v).toFixed(1).padStart(5, "0")}°`} />
          <Slider id="v-a" label="Airspeed |a|" value={airspeed} min={150} max={900} step={10} onChange={(v) => { setAirspeed(v); setT(null) }} format={(v) => `${v} km/h`} />
          <Slider id="v-w" label="Wind speed |w|" value={windSpeed} min={0} max={200} step={5} onChange={(v) => { setWindSpeed(v); setT(null) }} format={(v) => `${v} km/h`} />
          <Slider id="v-wf" label="Wind blowing FROM (bearing)" value={windFrom} min={0} max={359} step={1} onChange={(v) => { setWindFrom(v); setT(null) }} format={(v) => `${String(v).padStart(3, "0")}°`} hint="270° = a west wind, pushing you east." />
          <div className="flex flex-wrap items-end gap-2 md:col-span-2">
            <Btn onClick={fly}>
              <Play className="h-4 w-4" aria-hidden="true" /> Fly it
            </Btn>
            <Btn variant="secondary" onClick={() => { setHeading(0); setT(null) }}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Point nose north
            </Btn>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 px-1">
        <Swatch color="var(--viz-1)" label="a = air velocity" />
        <Swatch color="var(--viz-2)" label="w = wind velocity" />
        <Swatch color="var(--viz-3)" label="r = a + w (ground velocity)" />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Ground speed |r|" value={`${groundSpeed.toFixed(0)} km/h`} tone="accent" />
        <Stat label="Actual track" value={`${track.toFixed(1)}°`} tone={Math.abs(trackErr) < 0.5 ? "good" : "default"} />
        <Stat label="Drift angle" value={`${drift >= 0 ? "+" : ""}${drift.toFixed(1)}°`} />
        <Stat label="Time to runway" value={Number.isFinite(tFinish) ? `${Math.floor(tFinish)} h ${Math.round((tFinish % 1) * 60)} min` : "—"} />
      </div>

      <div className="rounded-xl border border-border bg-muted/50 p-3 font-mono text-xs leading-relaxed text-muted-foreground">
        a = [{air.e.toFixed(1)}, {air.n.toFixed(1)}] &nbsp;+&nbsp; w = [{wind.e.toFixed(1)}, {wind.n.toFixed(1)}] &nbsp;=&nbsp; r = [{ground.e.toFixed(1)}, {ground.n.toFixed(1)}] &nbsp;(east, north km/h)
      </div>

      {t === 1 ? (
        success ? (
          <Feedback tone="good">
            <span className="inline-flex items-center gap-1.5">
              <Plane className="h-4 w-4" aria-hidden="true" /> Touchdown! You crabbed into the wind at {norm360(heading).toFixed(1)}° and tracked straight up the runway.
            </span>
          </Feedback>
        ) : (
          <Feedback tone="bad">
            Missed by {Number.isFinite(landEast) ? `${Math.abs(landEast).toFixed(1)} km ${landEast > 0 ? "east" : "west"}` : "a long way"}. The wind's sideways component pushed you off course: point the nose INTO the wind.
          </Feedback>
        )
      ) : (
        <Feedback tone="info">
          Mission: land on the runway {RUNWAY_DIST} km due North. Choose a heading so the resultant r points exactly at 000°.
          {ideal !== null && Math.abs(trackErr) < 0.5 ? " Your track is dead-on. Hit Fly it!" : ""}
        </Feedback>
      )}
    </div>
  )
}
