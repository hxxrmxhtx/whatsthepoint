"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Axes, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Segmented, Slider, Stat } from "./primitives"

function Plot({
  f,
  xMax,
  yMax,
  marker,
  xLabel,
  yLabel,
  fmtX,
  hLine,
}: {
  f: (x: number) => number
  xMax: number
  yMax: number
  marker?: [number, number]
  xLabel: string
  yLabel: string
  fmtX?: (v: number) => string
  hLine?: number
}) {
  const frame: Frame = { w: 560, h: 250, m: { t: 14, r: 16, b: 36, l: 52 }, xMax, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts: string[] = []
  for (let i = 0; i <= 240; i++) {
    const x = (xMax * i) / 240
    pts.push(`${s.x(x)},${s.y(Math.min(f(x), yMax))}`)
  }
  return (
    <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label={`${yLabel} over ${xLabel}`}>
      <Axes frame={frame} xTicks={niceTicks(xMax, 8)} yTicks={niceTicks(yMax, 5)} xLabel={xLabel} yLabel={yLabel} fmtX={fmtX} />
      {hLine !== undefined && <line x1={s.x(0)} x2={s.x(xMax)} y1={s.y(hLine)} y2={s.y(hLine)} stroke="var(--viz-2)" strokeDasharray="6 4" strokeWidth="1.5" />}
      <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
      {marker && (
        <>
          <line x1={s.x(marker[0])} x2={s.x(marker[0])} y1={s.y(0)} y2={s.y(marker[1])} stroke="var(--viz-2)" strokeDasharray="4 3" />
          <circle cx={s.x(marker[0])} cy={s.y(Math.min(marker[1], yMax))} r="6" fill="var(--viz-2)" />
        </>
      )}
    </svg>
  )
}

const clock = (h: number) => {
  const hh = ((Math.floor(h) % 24) + 24) % 24
  const mm = Math.round((h - Math.floor(h)) * 60)
  const ampm = hh >= 12 ? "p.m." : "a.m."
  const h12 = hh % 12 === 0 ? 12 : hh % 12
  return `${h12}:${String(mm).padStart(2, "0")} ${ampm}`
}

function Caffeine() {
  const [dose, setDose] = useState(160)
  const [half, setHalf] = useState(5)
  const [drink, setDrink] = useState(15)
  const [bed, setBed] = useState(23)
  const A = (hoursAfter: number) => (hoursAfter < 0 ? 0 : dose * 0.5 ** (hoursAfter / half))
  const atBed = A(bed - drink)
  // x axis: hours after noon (0 = 12 p.m.) to 2 a.m. (14)
  const f = (x: number) => A(x + 12 - drink)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Caffeine leaves your body exponentially: every half-life, half of what's left is gone. An iced coffee in the afternoon may still be working when you try to sleep.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plot f={f} xMax={14} yMax={Math.max(dose * 1.1, 50)} marker={[bed - 12, atBed]} xLabel="Time of day" yLabel="Caffeine (mg)" fmtX={(v) => clock(v + 12).replace(":00", "")} />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="ca-d" label="Caffeine in the drink" value={dose} min={50} max={300} step={10} onChange={setDose} format={(v) => `${v} mg`} />
        <Slider id="ca-h" label="Half-life (varies by person)" value={half} min={3} max={7} step={0.5} onChange={setHalf} format={(v) => `${v} h`} />
        <Slider id="ca-t" label="Drink time" value={drink} min={12} max={20} step={0.5} onChange={setDrink} format={clock} />
        <Slider id="ca-b" label="Bedtime" value={bed} min={21} max={26} step={0.5} onChange={setBed} format={clock} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Model" value={`A = ${dose}(½)^(t/${half})`} />
        <Stat label="At bedtime" value={`${atBed.toFixed(0)} mg`} tone={atBed > 50 ? "bad" : "good"} />
        <Stat label="Still active" value={`${((atBed / dose) * 100).toFixed(0)}%`} />
      </div>
      <Feedback tone={atBed > 50 ? "bad" : "info"}>
        {`${(bed - drink).toFixed(1)} h after drinking is ${((bed - drink) / half).toFixed(2)} half-lives, so ${dose} × (½)^${((bed - drink) / half).toFixed(2)} ≈ ${atBed.toFixed(0)} mg is still in your body at bedtime.`}
      </Feedback>
    </div>
  )
}

const C14 = 5730

function Carbon() {
  const [pct, setPct] = useState(25)
  const age = C14 * Math.log2(100 / pct)
  const xMax = 40000
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Living things keep a steady level of carbon-14. After death it decays with a half-life of about {C14.toLocaleString("en-CA")} years. Measure what's left and the
        exponential model gives the age.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plot f={(t) => 100 * 0.5 ** (t / C14)} xMax={xMax} yMax={100} marker={[Math.min(age, xMax), pct]} hLine={pct} xLabel="Years since death" yLabel="C-14 remaining (%)" fmtX={(v) => `${v / 1000}k`} />
      </div>
      <Slider id="c14" label="C-14 remaining in the sample" value={pct} min={1} max={100} step={0.5} onChange={setPct} format={(v) => `${v}%`} />
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Half-lives passed" value={Math.log2(100 / pct).toFixed(2)} />
        <Stat label="Estimated age" value={`${Math.round(age).toLocaleString("en-CA")} yr`} tone="accent" />
        <Stat label="Model" value="P = 100(½)^(t/5730)" />
      </div>
      <Feedback tone="info">
        {pct === 50
          ? "Exactly one half-life: about 5730 years."
          : `Solve ${pct} = 100(½)^(t/5730): ${(pct / 100).toFixed(3)} = (½)^n gives n ≈ ${Math.log2(100 / pct).toFixed(2)} half-lives, so t ≈ ${Math.round(age).toLocaleString("en-CA")} years.`}
      </Feedback>
    </div>
  )
}

function Doubling() {
  const [t, setT] = useState(20)
  const N0 = 1000
  const N = N0 * 2 ** (t / 60)
  const frac = (() => {
    const g = (a: number, b: number): number => (b ? g(b, a % b) : a)
    const d = g(t, 60)
    return t % 60 === 0 ? `${t / 60}` : `${t / d}/${60 / d}`
  })()
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A bacteria culture starts with {N0.toLocaleString("en-CA")} cells and doubles every hour. What does a fractional exponent like 2^(1/3) mean? It's the growth
        factor for one-third of an hour: 20 minutes.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plot f={(m) => N0 * 2 ** (m / 60)} xMax={240} yMax={17000} marker={[t, N]} xLabel="Minutes" yLabel="Bacteria" />
      </div>
      <Slider id="db-t" label="Time elapsed" value={t} min={0} max={240} step={5} onChange={setT} format={(v) => `${v} min`} />
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Exponent t ÷ 60" value={frac} />
        <Stat label="Growth factor" value={`2^(${frac}) ≈ ${(2 ** (t / 60)).toFixed(4)}`} />
        <Stat label="Bacteria" value={Math.round(N).toLocaleString("en-CA")} tone="accent" />
      </div>
      <Feedback tone="info">
        {t === 20
          ? "After 20 minutes the factor is 2^(1/3) = ∛2 ≈ 1.26. Three of those 20-minute steps multiply to 2: (∛2)³ = 2."
          : t === 30
            ? "After 30 minutes the factor is 2^(1/2) = √2 ≈ 1.414. Two half-hours make one doubling: (√2)² = 2."
            : `N = ${N0} × 2^(${frac}) ≈ ${Math.round(N).toLocaleString("en-CA")}. Rational exponents fill in the times between whole doublings.`}
      </Feedback>
    </div>
  )
}

export default function DecayLab(cfg: WidgetConfigMap["decay-lab"]) {
  const [tab, setTab] = useState<"caffeine" | "carbon" | "doubling">(cfg.startTab ?? "caffeine")
  return (
    <div className="space-y-4">
      <Segmented
        label="Exponential model"
        value={tab}
        onChange={setTab}
        options={[
          { value: "caffeine", label: "Caffeine half-life" },
          { value: "carbon", label: "Carbon-14 dating" },
          { value: "doubling", label: "Doubling bacteria" },
        ]}
      />
      {tab === "caffeine" ? <Caffeine /> : tab === "carbon" ? <Carbon /> : <Doubling />}
    </div>
  )
}
