"use client"

import { Check, RotateCcw, Target } from "lucide-react"
import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

type Mode = NonNullable<WidgetConfigMap["trig-height-clinometer"]["mode"]>

const TARGETS = [
  { name: "School flagpole", min: 9, max: 14 },
  { name: "Maple tree", min: 14, max: 22 },
  { name: "Grain silo", min: 22, max: 32 },
  { name: "Office tower", min: 40, max: 70 },
]

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI
const rand = (a: number, b: number) => Math.round((a + Math.random() * (b - a)) * 10) / 10

function newElevation() {
  const t = TARGETS[Math.floor(Math.random() * TARGETS.length)]
  return { name: t.name, height: rand(t.min, t.max), distance: rand(15, 45) }
}
function newDepression() {
  return { name: "Lighthouse", height: rand(28, 60), distance: rand(60, 180) }
}

export default function TrigHeightClinometer({ mode: initialMode = "elevation", targetName }: WidgetConfigMap["trig-height-clinometer"]) {
  const [mode, setMode] = useState<Mode>(initialMode)
  const [elev, setElev] = useState(() => ({ ...newElevation(), ...(targetName ? { name: targetName } : {}) }))
  const [dep, setDep] = useState(newDepression)
  const [eye, setEye] = useState(1.6)
  const [dist, setDist] = useState(30)
  const [angle, setAngle] = useState(25)
  const [guess, setGuess] = useState("")
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null)

  // -------- Elevation mode: tower at fixed distance, student walks (changes dist) and aims angle --------
  const H = mode === "elevation" ? elev.height : dep.height
  const boatX = mode === "depression" ? dep.distance : 0

  const sightTop = mode === "elevation" ? eye + dist * Math.tan(rad(angle)) : 0
  const locked = mode === "elevation" ? Math.abs(sightTop - H) < Math.max(0.35, H * 0.012) : false

  // depression: observer on top of lighthouse at height H, angle of depression to boat
  const trueDep = deg(Math.atan(H / boatX))
  const depLocked = mode === "depression" && Math.abs(angle - trueDep) < 0.6

  const reset = () => {
    setResult(null)
    setGuess("")
    if (mode === "elevation") setElev(newElevation())
    else setDep(newDepression())
  }

  const check = () => {
    const g = Number(guess)
    if (!Number.isFinite(g) || guess.trim() === "") {
      setResult({ ok: false, text: "Enter a number first." })
      return
    }
    if (mode === "elevation") {
      const computed = eye + dist * Math.tan(rad(angle))
      const err = Math.abs(g - H) / H
      setResult(
        err <= 0.03
          ? { ok: true, text: `Correct! True height is ${H.toFixed(1)} m. Your reading: h = ${eye} + ${dist}·tan(${angle}°) = ${computed.toFixed(2)} m.` }
          : { ok: false, text: `Not quite: you're ${(err * 100).toFixed(0)}% off. Lock the sightline on the top first, then use h = eye height + d·tan θ.` },
      )
    } else {
      const err = Math.abs(g - boatX) / boatX
      setResult(
        err <= 0.03
          ? { ok: true, text: `Correct! The boat is ${boatX.toFixed(1)} m from the base. d = ${H} ÷ tan(${angle.toFixed(1)}°).` }
          : { ok: false, text: `Off by ${(err * 100).toFixed(0)}%. The angle of depression equals the angle of elevation from the boat (alternate angles), so d = h ÷ tan θ.` },
      )
    }
  }

  // ---------------- SVG scene ----------------
  const W = 600
  const Hs = 340
  const ground = Hs - 40
  const worldW = mode === "elevation" ? Math.max(dist + 12, 30) : boatX + 25
  const worldH = mode === "elevation" ? Math.max(H * 1.25, 12) : H * 1.35
  const scale = Math.min((W - 60) / worldW, (ground - 20) / worldH)
  const X = (m: number) => 30 + m * scale
  const Y = (m: number) => ground - m * scale

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Measurement mode"
          value={mode}
          onChange={(m) => {
            setMode(m)
            setResult(null)
            setGuess("")
            setAngle(m === "elevation" ? 25 : 20)
          }}
          options={[
            { value: "elevation", label: "Angle of elevation" },
            { value: "depression", label: "Angle of depression" },
          ]}
        />
        <Btn variant="secondary" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> New target
        </Btn>
      </div>

      <div className="rounded-xl border border-border bg-viz-sky p-2">
        <svg viewBox={`0 0 ${W} ${Hs}`} className="h-auto w-full" role="img" aria-label="Clinometer measurement scene">
          {/* ground / water */}
          {mode === "elevation" ? (
            <rect x={0} y={ground} width={W} height={Hs - ground} fill="var(--viz-ground)" />
          ) : (
            <>
              <rect x={0} y={ground} width={X(4)} height={Hs - ground} fill="var(--viz-ground)" />
              <rect x={X(4)} y={ground} width={W} height={Hs - ground} fill="var(--viz-water)" />
            </>
          )}

          {mode === "elevation" ? (
            <g>
              {/* target structure at x = dist */}
              <rect x={X(dist) - 7} y={Y(H)} width={14} height={H * scale} fill="var(--viz-axis)" rx={2} />
              <circle cx={X(dist)} cy={Y(H)} r={5} fill={locked ? "var(--success)" : "var(--viz-5)"} />
              <text x={X(dist) + 10} y={Y(H) + 4} fontSize="12" fontWeight="600" fill="var(--foreground)">
                {elev.name} — h = ?
              </text>
              {/* person */}
              <line x1={X(0)} y1={ground} x2={X(0)} y2={Y(eye)} stroke="var(--foreground)" strokeWidth={3} strokeLinecap="round" />
              <circle cx={X(0)} cy={Y(eye) - 4} r={5} fill="var(--foreground)" />
              {/* horizontal + right triangle */}
              <line x1={X(0)} y1={Y(eye)} x2={X(dist)} y2={Y(eye)} stroke="var(--viz-1)" strokeWidth={2} strokeDasharray="6 4" />
              <line x1={X(dist)} y1={Y(eye)} x2={X(dist)} y2={Y(Math.min(sightTop, worldH))} stroke="var(--viz-3)" strokeWidth={2} strokeDasharray="6 4" />
              {/* sightline */}
              <line x1={X(0)} y1={Y(eye)} x2={X(dist)} y2={Y(Math.min(sightTop, worldH))} stroke={locked ? "var(--success)" : "var(--viz-2)"} strokeWidth={2.5} />
              {/* angle arc */}
              <path
                d={`M ${X(0) + 34} ${Y(eye)} A 34 34 0 0 0 ${X(0) + 34 * Math.cos(rad(angle))} ${Y(eye) - 34 * Math.sin(rad(angle))}`}
                fill="none"
                stroke="var(--viz-2)"
                strokeWidth={2}
              />
              <text x={X(0) + 40} y={Y(eye) - 8} fontSize="12" fontWeight="700" fill="var(--viz-2)">
                θ = {angle}°
              </text>
              <text x={(X(0) + X(dist)) / 2} y={Y(eye) + 16} fontSize="11" textAnchor="middle" fill="var(--viz-1)" fontWeight="600">
                adjacent d = {dist} m
              </text>
              <text x={X(dist) - 10} y={(Y(eye) + Y(Math.min(sightTop, worldH))) / 2} fontSize="11" textAnchor="end" fill="var(--viz-3)" fontWeight="600">
                opposite
              </text>
              <text x={X(0) - 4} y={(ground + Y(eye)) / 2 + 4} fontSize="10" textAnchor="end" fill="var(--viz-axis)">
                {eye} m
              </text>
            </g>
          ) : (
            <g>
              {/* lighthouse at x=0 */}
              <polygon points={`${X(0) - 10},${ground} ${X(0) + 10},${ground} ${X(0) + 6},${Y(H)} ${X(0) - 6},${Y(H)}`} fill="var(--viz-axis)" />
              <rect x={X(0) - 8} y={Y(H) - 10} width={16} height={10} fill="var(--viz-5)" />
              {/* boat */}
              <path d={`M ${X(boatX) - 14} ${ground - 2} L ${X(boatX) + 14} ${ground - 2} L ${X(boatX) + 8} ${ground + 6} L ${X(boatX) - 8} ${ground + 6} Z`} fill="var(--viz-2)" />
              <text x={X(boatX)} y={ground + 24} fontSize="12" textAnchor="middle" fontWeight="600" fill="var(--foreground)">
                boat — d = ?
              </text>
              {/* horizontal line from top */}
              <line x1={X(0)} y1={Y(H)} x2={X(boatX) + 20} y2={Y(H)} stroke="var(--viz-1)" strokeWidth={2} strokeDasharray="6 4" />
              {/* line of sight at chosen depression angle */}
              {(() => {
                const reach = H / Math.tan(rad(angle))
                const endX = Math.min(reach, worldW)
                const endY = H - endX * Math.tan(rad(angle))
                return (
                  <line x1={X(0)} y1={Y(H)} x2={X(endX)} y2={Y(Math.max(endY, 0))} stroke={depLocked ? "var(--success)" : "var(--viz-2)"} strokeWidth={2.5} />
                )
              })()}
              <path
                d={`M ${X(0) + 40} ${Y(H)} A 40 40 0 0 1 ${X(0) + 40 * Math.cos(rad(angle))} ${Y(H) + 40 * Math.sin(rad(angle))}`}
                fill="none"
                stroke="var(--viz-2)"
                strokeWidth={2}
              />
              <text x={X(0) + 48} y={Y(H) + 18} fontSize="12" fontWeight="700" fill="var(--viz-2)">
                θ = {angle.toFixed(1)}°
              </text>
              <text x={X(0) - 14} y={(Y(H) + ground) / 2} fontSize="11" textAnchor="end" fontWeight="600" fill="var(--viz-3)">
                h = {H} m
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-4">
          {mode === "elevation" ? (
            <>
              <Slider id="cl-d" label="Distance from the base (d)" value={dist} min={5} max={60} step={0.5} onChange={setDist} format={(v) => `${v} m`} />
              <Slider id="cl-a" label="Clinometer angle (θ)" value={angle} min={1} max={80} step={0.5} onChange={setAngle} format={(v) => `${v}°`} hint="Tilt until the sightline turns green on the top." />
              <Slider id="cl-e" label="Your eye height" value={eye} min={1.2} max={2} step={0.05} onChange={setEye} format={(v) => `${v.toFixed(2)} m`} />
            </>
          ) : (
            <Slider id="cl-a2" label="Angle of depression (θ)" value={angle} min={3} max={60} step={0.1} onChange={setAngle} format={(v) => `${v.toFixed(1)}°`} hint="Tilt down until the line of sight lands on the boat." />
          )}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Stat label="tan θ" value={Math.tan(rad(angle)).toFixed(4)} />
            {mode === "elevation" ? (
              <Stat label="Sightline status" value={locked ? "Locked" : "Searching"} tone={locked ? "good" : "default"} />
            ) : (
              <Stat label="Sightline status" value={depLocked ? "On target" : "Searching"} tone={depLocked ? "good" : "default"} />
            )}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              check()
            }}
          >
            <input
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              inputMode="decimal"
              placeholder={mode === "elevation" ? "Height in metres" : "Distance in metres"}
              aria-label={mode === "elevation" ? "Your height calculation" : "Your distance calculation"}
              className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm text-foreground"
            />
            <Btn type="submit">
              <Check className="h-4 w-4" aria-hidden="true" /> Check
            </Btn>
          </form>
          {result ? (
            <Feedback tone={result.ok ? "good" : "bad"}>{result.text}</Feedback>
          ) : (
            <Feedback tone="info">
              <span className="inline-flex items-center gap-1.5">
                <Target className="h-4 w-4" aria-hidden="true" />
                {mode === "elevation"
                  ? "Lock the sightline on the top, then calculate the height: h = eye height + d·tan θ."
                  : "Aim at the boat, then calculate its distance from the base: d = h ÷ tan θ."}
              </span>
            </Feedback>
          )}
        </div>
      </div>
    </div>
  )
}
