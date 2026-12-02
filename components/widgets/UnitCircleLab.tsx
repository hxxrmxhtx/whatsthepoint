"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const rad = (d: number) => (d * Math.PI) / 180

/** Exact values for special angles (multiples of 30° and 45° from 0° to 330°). */
const EXACT: Record<number, { sin: string; cos: string; tan: string }> = (() => {
  const base: Record<number, { s: string; c: string; t: string }> = {
    30: { s: "1/2", c: "√3/2", t: "1/√3" },
    45: { s: "√2/2", c: "√2/2", t: "1" },
    60: { s: "√3/2", c: "1/2", t: "√3" },
  }
  const out: Record<number, { sin: string; cos: string; tan: string }> = {
    0: { sin: "0", cos: "1", tan: "0" },
    90: { sin: "1", cos: "0", tan: "undefined" },
    180: { sin: "0", cos: "−1", tan: "0" },
    270: { sin: "−1", cos: "0", tan: "undefined" },
  }
  const sign = (v: string, pos: boolean) => (pos ? v : `−${v}`)
  for (let a = 0; a < 360; a += 15) {
    if (a % 90 === 0 || (a % 30 !== 0 && a % 45 !== 0)) continue
    const q = Math.floor(a / 90) + 1
    const ref = q === 1 ? a : q === 2 ? 180 - a : q === 3 ? a - 180 : 360 - a
    const b = base[ref]
    const sPos = q <= 2
    const cPos = q === 1 || q === 4
    out[a] = { sin: sign(b.s, sPos), cos: sign(b.c, cPos), tan: sign(b.t, sPos === cPos) }
  }
  return out
})()

const radStr = (d: number) => {
  const g = (a: number, b: number): number => (b ? g(b, a % b) : a)
  if (d === 0) return "0"
  const k = g(d, 180)
  const num = d / k
  const den = 180 / k
  return `${num === 1 ? "" : num}π${den === 1 ? "" : `/${den}`}`
}

function quadrantOf(d: number) {
  const a = ((d % 360) + 360) % 360
  if (a === 0 || a === 90 || a === 180 || a === 270) return 0
  return Math.floor(a / 90) + 1
}

function Circle({ deg, showRef }: { deg: number; showRef?: boolean }) {
  const R = 120
  const cx = 160
  const cy = 150
  const x = cx + R * Math.cos(rad(deg))
  const y = cy - R * Math.sin(rad(deg))
  const q = quadrantOf(deg)
  const cast = [
    { q: 1, l: "A", x: cx + 80, y: cy - 80, note: "All +" },
    { q: 2, l: "S", x: cx - 80, y: cy - 80, note: "sin +" },
    { q: 3, l: "T", x: cx - 80, y: cy + 90, note: "tan +" },
    { q: 4, l: "C", x: cx + 80, y: cy + 90, note: "cos +" },
  ]
  const large = deg > 180 ? 1 : 0
  return (
    <svg viewBox="0 0 320 300" className="h-auto w-full" role="img" aria-label={`Angle ${deg} degrees in standard position`}>
      {cast.map((c) => (
        <g key={c.l} opacity={q === c.q ? 1 : 0.25}>
          <text x={c.x} y={c.y} textAnchor="middle" fontSize="30" fontWeight="900" fill="var(--viz-2)">{c.l}</text>
          <text x={c.x} y={c.y + 16} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--viz-2)">{c.note}</text>
        </g>
      ))}
      <line x1="20" x2="300" y1={cy} y2={cy} stroke="var(--viz-axis)" />
      <line x1={cx} x2={cx} y1="10" y2="290" stroke="var(--viz-axis)" />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--viz-axis)" strokeWidth="1.5" />
      {deg > 0 && (
        <path d={`M ${cx + 26} ${cy} A 26 26 0 ${large} 0 ${cx + 26 * Math.cos(rad(deg))} ${cy - 26 * Math.sin(rad(deg))}`} fill="none" stroke="var(--viz-4)" strokeWidth="2.5" />
      )}
      <line x1={x} x2={x} y1={y} y2={cy} stroke="var(--viz-3)" strokeWidth="3" />
      <line x1={cx} x2={x} y1={cy} y2={cy} stroke="var(--viz-1)" strokeWidth="3" />
      <line x1={cx} x2={x} y1={cy} y2={y} stroke="var(--foreground)" strokeWidth="3" />
      {showRef && q > 0 && <text x={(cx + x) / 2} y={cy + (y > cy ? -8 : 16)} textAnchor="middle" fontSize="10" fill="var(--viz-1)" fontWeight="700">cos</text>}
      {showRef && q > 0 && <text x={x + (x > cx ? 6 : -6)} y={(cy + y) / 2} textAnchor={x > cx ? "start" : "end"} fontSize="10" fill="var(--viz-3)" fontWeight="700">sin</text>}
      <circle cx={x} cy={y} r="7" fill="var(--viz-2)" />
    </svg>
  )
}

function Dial({ radians }: { radians?: boolean }) {
  const [deg, setDeg] = useState(150)
  const q = quadrantOf(deg)
  const refA = q === 1 ? deg : q === 2 ? 180 - deg : q === 3 ? deg - 180 : q === 4 ? 360 - deg : null
  const exact = EXACT[deg]
  const c = Math.cos(rad(deg))
  const s = Math.sin(rad(deg))
  const fx = (v: number) => (Math.abs(v) < 1e-10 ? "0.000" : v.toFixed(3))
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Spin the terminal arm. On a circle of radius 1, the point is <strong className="text-foreground">(cos θ, sin θ)</strong>. The CAST letter that lights up tells you
        which ratios are positive in that quadrant.
      </p>
      <div className="grid gap-4 md:grid-cols-[minmax(0,340px)_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <Circle deg={deg} showRef />
        </div>
        <div className="space-y-3">
          <Slider id="uc-deg" label="Angle θ in standard position" value={deg} min={0} max={359} step={1} onChange={setDeg} format={(v) => `${v}°${radians ? ` = ${radStr(v)} rad` : ""}`} />
          <div className="flex flex-wrap gap-1.5">
            {[30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330].map((a) => (
              <button key={a} type="button" onClick={() => setDeg(a)} className={cn("rounded-md border px-2 py-1 font-mono text-xs font-bold", deg === a ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted")}>
                {a}°
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Quadrant" value={q === 0 ? "on an axis" : `Q${q}`} />
            <Stat label="Reference angle" value={refA === null ? "—" : `${refA}°`} />
            <Stat label="cos θ" value={exact ? exact.cos : fx(c)} sub={exact ? `≈ ${fx(c)}` : undefined} tone="accent" />
            <Stat label="sin θ" value={exact ? exact.sin : fx(s)} sub={exact ? `≈ ${fx(s)}` : undefined} tone="accent" />
          </div>
        </div>
      </div>
      <Feedback tone="info">
        {q === 0
          ? "On an axis, one coordinate is 0 and the other is ±1."
          : `θ = ${deg}° is in quadrant ${q}, with reference angle ${refA}°. Its sin and cos have the same size as for ${refA}°; only the signs change. In Q${q}, ${["", "all three ratios are", "only sine is", "only tangent is", "only cosine is"][q]} positive.`}
      </Feedback>
    </div>
  )
}

const OPTIONS = ["0", "1/2", "√2/2", "√3/2", "1", "−1/2", "−√2/2", "−√3/2", "−1", "√3", "1/√3", "−√3", "−1/√3", "undefined"]
const ANGLES = Object.keys(EXACT).map(Number)

function Quiz() {
  const pick = () => ({ a: ANGLES[Math.floor(Math.random() * ANGLES.length)], f: (["sin", "cos", "tan"] as const)[Math.floor(Math.random() * 3)] })
  const [qz, setQz] = useState(pick)
  const [ans, setAns] = useState<string | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0 })
  const correct = EXACT[qz.a][qz.f]
  const choose = (o: string) => {
    if (ans) return
    setAns(o)
    setScore((s) => ({ right: s.right + (o === correct ? 1 : 0), total: s.total + 1 }))
  }
  const opts = qz.f === "tan" ? OPTIONS : OPTIONS.filter((o) => !["√3", "1/√3", "−√3", "−1/√3", "undefined"].includes(o))
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-[minmax(0,300px)_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <Circle deg={qz.a} />
        </div>
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Exact value, no calculator</p>
          <p className="font-mono text-3xl font-black text-foreground">
            {qz.f} {qz.a}° = ?
          </p>
          <div className="flex flex-wrap gap-1.5">
            {opts.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => choose(o)}
                className={cn(
                  "min-w-14 rounded-lg border px-3 py-2 font-mono text-sm font-bold",
                  ans && o === correct ? "border-success bg-success/15 text-success" : ans === o ? "border-danger bg-danger/10 text-danger" : "border-border bg-card text-foreground hover:bg-muted",
                )}
              >
                {o}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Btn onClick={() => { setQz(pick()); setAns(null) }}>Next angle</Btn>
            <span className="text-sm font-semibold text-foreground">Score: {score.right}/{score.total}</span>
          </div>
        </div>
      </div>
      {ans && (
        <Feedback tone={ans === correct ? "good" : "bad"}>
          {ans === correct ? "Correct! " : `It's ${correct}. `}
          {quadrantOf(qz.a) > 0
            ? `Reference angle ${[0, qz.a, 180 - qz.a, qz.a - 180, 360 - qz.a][quadrantOf(qz.a)]}° gives the size; quadrant ${quadrantOf(qz.a)} gives the sign (CAST).`
            : "On an axis the point is (±1, 0) or (0, ±1)."}
        </Feedback>
      )}
    </div>
  )
}

export default function UnitCircleLab(cfg: WidgetConfigMap["unit-circle-lab"]) {
  const [tab, setTab] = useState<"dial" | "quiz">(cfg.startTab ?? "dial")
  return (
    <div className="space-y-4">
      <Segmented
        label="Unit circle mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "dial", label: "Radar dial" },
          { value: "quiz", label: "Exact-value challenge" },
        ]}
      />
      {tab === "dial" ? <Dial radians={cfg.radians} /> : <Quiz />}
    </div>
  )
}
