"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Feedback, Segmented, Slider, Stat } from "./primitives"

interface Mark {
  v: number
  label: string
}

/** A horizontal logarithmic scale with reference marks and up to two highlighted readings. */
function Ruler({ min, max, marks, a, b, unit }: { min: number; max: number; marks: Mark[]; a: number; b?: number; unit: string }) {
  const W = 560
  const L = 20
  const R = 20
  const x = (v: number) => L + ((v - min) / (max - min)) * (W - L - R)
  const ticks: number[] = []
  for (let t = Math.ceil(min); t <= max; t++) ticks.push(t)
  return (
    <svg viewBox={`0 0 ${W} 150`} className="h-auto w-full" role="img" aria-label={`Logarithmic ${unit} scale`}>
      <rect x={L} y={62} width={W - L - R} height={14} rx={7} fill="var(--viz-grid)" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={58} y2={80} stroke="var(--viz-axis)" />
          <text x={x(t)} y={94} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
            {t}
          </text>
        </g>
      ))}
      {marks.map((m, i) => (
        <g key={m.label}>
          <line x1={x(m.v)} x2={x(m.v)} y1={i % 2 ? 80 : 40} y2={i % 2 ? 108 : 62} stroke="var(--viz-axis)" strokeDasharray="2 2" />
          <text x={x(m.v)} y={i % 2 ? 120 : 34} textAnchor="middle" fontSize="9.5" fill="var(--muted-foreground)">
            {m.label}
          </text>
        </g>
      ))}
      <circle cx={x(a)} cy={69} r={9} fill="var(--viz-1)" stroke="var(--card)" strokeWidth={2} />
      <text x={x(a)} y={73} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--card)">
        A
      </text>
      {b !== undefined && (
        <>
          <circle cx={x(b)} cy={69} r={9} fill="var(--viz-2)" stroke="var(--card)" strokeWidth={2} />
          <text x={x(b)} y={73} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--card)">
            B
          </text>
        </>
      )}
      <text x={W / 2} y={145} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--viz-axis)">
        {`Each step to the right = ×10 (${unit})`}
      </text>
    </svg>
  )
}

const big = (v: number) => {
  if (v >= 1e6) return v.toExponential(2).replace("e+", " × 10^")
  if (v >= 100) return Math.round(v).toLocaleString("en-CA")
  if (v >= 1) return v.toFixed(2)
  return v.toPrecision(3)
}

const QUAKES: Mark[] = [
  { v: 3, label: "felt indoors" },
  { v: 5, label: "Val-des-Bois 2010" },
  { v: 7, label: "Haiti 2010" },
  { v: 9, label: "Japan 2011" },
]

function Richter() {
  const [m1, setM1] = useState(5)
  const [m2, setM2] = useState(7)
  const d = m2 - m1
  const amp = 10 ** d
  const energy = 10 ** (1.5 * d)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Earthquake magnitude is a logarithm: M = log(A ÷ A₀), where A is the shaking amplitude on a seismograph. Each whole step means 10 times the shaking and about 32
        times the energy released.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Ruler min={1} max={10} marks={QUAKES} a={m1} b={m2} unit="shaking amplitude" />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="lg-m1" label="Quake A magnitude" value={m1} min={1} max={9.5} step={0.1} onChange={setM1} format={(v) => v.toFixed(1)} />
        <Slider id="lg-m2" label="Quake B magnitude" value={m2} min={1} max={9.5} step={0.1} onChange={setM2} format={(v) => v.toFixed(1)} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Difference" value={d.toFixed(1).replace("-", "−")} />
        <Stat label="B's shaking vs A's" value={`×${big(amp)}`} tone="accent" />
        <Stat label="B's energy vs A's" value={`×${big(energy)}`} tone="accent" />
      </div>
      <Feedback tone="info">
        {`log(A_B ÷ A_A) = ${m2.toFixed(1)} − ${m1.toFixed(1)} = ${d.toFixed(1)}, so A_B ÷ A_A = 10^${d.toFixed(1)} ≈ ${big(amp)}. If quake A drew a 1 mm wiggle, quake B would draw ${big(amp)} mm${amp >= 1000 ? ` (${big(amp / 1000)} m)` : ""}.`}
      </Feedback>
    </div>
  )
}

const SOUNDS: Mark[] = [
  { v: 3, label: "whisper 30" },
  { v: 6, label: "talking 60" },
  { v: 8.5, label: "heavy traffic 85" },
  { v: 11, label: "rock concert 110" },
  { v: 12, label: "pain 120" },
]

function Decibels() {
  const [L1, setL1] = useState(60)
  const [L2, setL2] = useState(85)
  const ratio = 10 ** ((L2 - L1) / 10)
  const combined = 10 * Math.log10(10 ** (L1 / 10) + 10 ** (L2 / 10))
  const safe = (L: number) => 8 / 2 ** ((L - 85) / 3)
  const fmtT = (h: number) => (h >= 24 ? "no limit" : h >= 1 ? `${h.toFixed(1)} h` : h * 60 >= 1 ? `${(h * 60).toFixed(0)} min` : `${(h * 3600).toFixed(0)} s`)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Loudness in decibels is L = 10 log(I ÷ I₀). Adding 10 dB means 10 times the sound intensity. Combining two sources uses the laws of logarithms: you add the
        intensities, not the decibels.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Ruler min={0} max={13} marks={SOUNDS} a={L1 / 10} b={L2 / 10} unit="sound intensity, shown in bels = dB ÷ 10" />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="lg-l1" label="Sound A" value={L1} min={0} max={130} step={1} onChange={setL1} format={(v) => `${v} dB`} />
        <Slider id="lg-l2" label="Sound B" value={L2} min={0} max={130} step={1} onChange={setL2} format={(v) => `${v} dB`} />
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="B's intensity vs A's" value={`×${big(ratio)}`} tone="accent" />
        <Stat label="A and B together" value={`${combined.toFixed(1)} dB`} />
        <Stat label="Safe daily time at B" value={fmtT(safe(L2))} tone={L2 > 85 ? "bad" : "good"} />
        <Stat label="Safe daily time at A" value={fmtT(safe(L1))} tone={L1 > 85 ? "bad" : "good"} />
      </div>
      <Feedback tone={L2 > 100 ? "bad" : "info"}>
        {`Together: 10 log(10^${(L1 / 10).toFixed(1)} + 10^${(L2 / 10).toFixed(1)}) ≈ ${combined.toFixed(1)} dB, not ${L1 + L2} dB. Hearing-safety rules allow 8 h at 85 dB and halve the time for every extra 3 dB, because +3 dB is double the intensity (10 log 2 ≈ 3).`}
      </Feedback>
    </div>
  )
}

const PH: Mark[] = [
  { v: 1, label: "battery acid ≈1" },
  { v: 2, label: "lemon juice ≈2" },
  { v: 5, label: "black coffee ≈5" },
  { v: 7, label: "pure water 7" },
  { v: 11.5, label: "ammonia ≈11.5" },
  { v: 12.6, label: "bleach ≈12.6" },
]

function PHScale() {
  const [pH, setPH] = useState(2)
  const H = 10 ** -pH
  const vsWater = 10 ** (7 - pH)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        pH = −log[H⁺], where [H⁺] is the hydrogen-ion concentration in mol/L. Lower pH means more acidic, and each step down means 10 times more hydrogen ions.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Ruler min={0} max={14} marks={PH} a={pH} unit="each step left is 10× more acidic" />
      </div>
      <Slider id="lg-ph" label="pH of the solution" value={pH} min={0} max={14} step={0.1} onChange={setPH} format={(v) => v.toFixed(1)} />
      <div className="grid grid-cols-3 gap-2">
        <Stat label="[H⁺]" value={`${H.toExponential(2).replace("e-", " × 10^−").replace("e+", " × 10^")} mol/L`} />
        <Stat label="Compared with pure water" value={vsWater >= 1 ? `×${big(vsWater)} more H⁺` : `×${big(1 / vsWater)} less H⁺`} tone="accent" />
        <Stat label="Type" value={pH < 7 ? "acidic" : pH > 7 ? "basic" : "neutral"} />
      </div>
      <Feedback tone="info">{`[H⁺] = 10^(−${pH.toFixed(1)}) ≈ ${H.toPrecision(3)} mol/L. Pure water has 10⁻⁷, so this is 10^(7 − ${pH.toFixed(1)}) ≈ ${big(vsWater >= 1 ? vsWater : 1 / vsWater)} times ${vsWater >= 1 ? "more" : "less"} acidic.`}</Feedback>
    </div>
  )
}

export default function LogScaleLab(cfg: WidgetConfigMap["log-scale-lab"]) {
  const [tab, setTab] = useState<"richter" | "decibel" | "ph">(cfg.startTab ?? "richter")
  return (
    <div className="space-y-4">
      <Segmented
        label="Logarithmic scale"
        value={tab}
        onChange={setTab}
        options={[
          { value: "richter", label: "Earthquakes" },
          { value: "decibel", label: "Decibels" },
          { value: "ph", label: "pH" },
        ]}
      />
      {tab === "richter" ? <Richter /> : tab === "decibel" ? <Decibels /> : <PHScale />}
    </div>
  )
}
