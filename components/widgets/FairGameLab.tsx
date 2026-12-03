"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Axes, makeScales, niceTicks, type Frame } from "./chart"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

const money = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}`

/* ---------------- Carnival wheel designer ---------------- */

function Wheel({ big, small, spin }: { big: number; small: number; spin: number | null }) {
  const R = 90
  const sectors = Array.from({ length: 12 }, (_, i) => (i < big ? "big" : i < big + small ? "small" : "lose"))
  const color = { big: "var(--viz-3)", small: "var(--viz-1)", lose: "var(--muted)" } as const
  const arc = (i: number) => {
    const a0 = (i / 12) * 2 * Math.PI - Math.PI / 2
    const a1 = ((i + 1) / 12) * 2 * Math.PI - Math.PI / 2
    return `M100,100 L${100 + R * Math.cos(a0)},${100 + R * Math.sin(a0)} A${R},${R} 0 0 1 ${100 + R * Math.cos(a1)},${100 + R * Math.sin(a1)} Z`
  }
  const ang = spin === null ? 0 : ((spin + 0.5) / 12) * 360
  return (
    <svg viewBox="0 0 200 210" className="mx-auto h-auto w-full max-w-[220px]" role="img" aria-label={`Spinner with ${big} jackpot, ${small} small-prize and ${12 - big - small} losing sectors`}>
      {sectors.map((s, i) => (
        <path key={i} d={arc(i)} fill={color[s]} stroke="var(--card)" strokeWidth="2" opacity={spin === null || spin === i ? 1 : 0.45} />
      ))}
      <circle cx="100" cy="100" r="10" fill="var(--card)" stroke="var(--viz-axis)" />
      <g transform={`rotate(${ang} 100 100)`} style={{ transition: "transform 0.5s ease-out" }}>
        <line x1="100" y1="100" x2="100" y2="22" stroke="var(--foreground)" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function RunningChart({ series, ev }: { series: number[]; ev: number }) {
  const n = series.length
  const lim = Math.max(2, Math.ceil(Math.max(...series.map(Math.abs), Math.abs(ev)) + 0.5))
  const frame: Frame = { w: 560, h: 220, m: { t: 12, r: 14, b: 34, l: 48 }, xMax: Math.max(n, 10), yMin: -lim, yMax: lim }
  const s = makeScales(frame)
  const step = Math.max(1, Math.floor(n / 400))
  const pts: string[] = []
  for (let i = 0; i < n; i += step) pts.push(`${s.x(i + 1)},${s.y(series[i])}`)
  if (n) pts.push(`${s.x(n)},${s.y(series[n - 1])}`)
  const yt = niceTicks(lim, 3)
  return (
    <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Running average winnings per play compared with the expected value">
      <Axes frame={frame} xTicks={niceTicks(frame.xMax, 6)} yTicks={[...yt.map((t) => -t).reverse(), ...yt.slice(1)]} xLabel="Number of plays" yLabel="Avg net $ per play" fmtY={(v) => `$${v}`} />
      <line x1={s.x(0)} x2={s.x(frame.xMax)} y1={s.y(ev)} y2={s.y(ev)} stroke="var(--danger)" strokeWidth="2" strokeDasharray="6 4" />
      {n > 0 && <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="2.5" />}
    </svg>
  )
}

function Carnival() {
  const [big, setBig] = useState(1)
  const [B, setB] = useState(20)
  const [small, setSmall] = useState(3)
  const [S, setS] = useState(4)
  const [T, setT] = useState(3)
  const [series, setSeries] = useState<number[]>([])
  const [total, setTotal] = useState(0)
  const [spin, setSpin] = useState<number | null>(null)
  const ev = (big / 12) * B + (small / 12) * S - T
  const reset = () => {
    setSeries([])
    setTotal(0)
    setSpin(null)
  }
  const play = (k: number) => {
    let tot = total
    const out = [...series]
    let last = 0
    for (let i = 0; i < k; i++) {
      last = Math.floor(Math.random() * 12)
      const win = last < big ? B : last < big + small ? S : 0
      tot += win - T
      out.push(tot / (out.length + 1))
    }
    setSpin(last)
    setTotal(tot)
    setSeries(out)
  }
  const fair = Math.abs(ev) < 0.005
  const set = (f: (v: number) => void) => (v: number) => {
    f(v)
    reset()
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        You're designing the prize wheel for the school fun fair. The wheel has 12 equal sectors. Choose the prizes and the ticket price, then predict what a player wins
        <em> on average</em>, and test it.
      </p>
      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <div className="space-y-2">
          <Wheel big={big} small={small} spin={spin} />
          <div className="flex flex-wrap justify-center gap-3">
            <Swatch color="var(--viz-3)" label={`Jackpot $${B}`} />
            <Swatch color="var(--viz-1)" label={`Small $${S}`} />
            <Swatch color="var(--muted-foreground)" label="Nothing" />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Slider id="fg-k1" label="Jackpot sectors" value={big} min={0} max={4} onChange={set((v) => { setBig(v); if (v + small > 12) setSmall(12 - v) })} format={(v) => `${v} of 12`} />
          <Slider id="fg-b" label="Jackpot prize" value={B} min={0} max={50} onChange={set(setB)} format={(v) => `$${v}`} />
          <Slider id="fg-k2" label="Small-prize sectors" value={small} min={0} max={12 - big} onChange={set(setSmall)} format={(v) => `${v} of 12`} />
          <Slider id="fg-s" label="Small prize" value={S} min={0} max={10} onChange={set(setS)} format={(v) => `$${v}`} />
          <Slider id="fg-t" label="Ticket price" value={T} min={1} max={10} step={0.5} onChange={set(setT)} format={(v) => `$${v.toFixed(2)}`} />
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-3 font-mono text-sm text-foreground">
        E(net) = ({big}/12)(${B}) + ({small}/12)(${S}) + ({12 - big - small}/12)($0) − ${T.toFixed(2)} = <strong className="text-primary">{money(ev)}</strong> per play
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => play(1)}>Spin once</Btn>
        <Btn variant="secondary" onClick={() => play(100)}>Spin 100×</Btn>
        <Btn variant="secondary" onClick={() => play(1000)}>Spin 1000×</Btn>
        <Btn variant="ghost" onClick={reset}>Reset</Btn>
      </div>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <RunningChart series={series} ev={ev} />
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Player's average net per play so far" />
        <Swatch color="var(--danger)" label="Expected value" dashed />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Expected value (player)" value={money(ev)} tone={fair ? "good" : ev > 0 ? "bad" : "accent"} />
        <Stat label="Plays so far" value={series.length.toLocaleString("en-CA")} />
        <Stat label="Player's actual average" value={series.length ? money(series[series.length - 1]) : "—"} />
      </div>
      <Feedback tone={fair ? "good" : ev > 0 ? "bad" : "info"}>
        {fair
          ? "A fair game: the expected value is $0, so in the long run neither the player nor the school comes out ahead."
          : ev > 0
            ? `Players gain ${money(ev)} per spin on average. Over 500 spins at the fair, the school expects to lose about ${money(ev * 500)}.`
            : `The school keeps ${money(-ev)} per spin on average: about ${money(-ev * 500)} profit over 500 spins. Single players still win sometimes; the average is what's predictable.`}
      </Feedback>
    </div>
  )
}

/* ---------------- Phone insurance: expected cost ---------------- */

function Insurance() {
  const [p, setP] = useState(0.12)
  const [phone, setPhone] = useState(1100)
  const [plan, setPlan] = useState(13)
  const [ded, setDed] = useState(99)
  const yearly = plan * 12
  const without = p * phone
  const withIns = yearly + p * ded
  const breakEven = yearly / (phone - ded)
  const frame: Frame = { w: 560, h: 220, m: { t: 12, r: 14, b: 34, l: 54 }, xMax: 0.5, yMin: 0, yMax: Math.max(600, Math.ceil((0.5 * phone) / 100) * 100) }
  const s = makeScales(frame)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A store offers phone protection for ${plan}/month with a ${ded} deductible per claim. Is it worth it? Compare the <strong>expected yearly cost</strong> of each choice
        for one breakage chance per year.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Expected cost with and without insurance against the probability of breaking the phone">
          <Axes frame={frame} xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} yTicks={niceTicks(frame.yMax, 5)} xLabel="Chance you break the phone this year" yLabel="Expected cost ($)" fmtX={(v) => `${Math.round(v * 100)}%`} fmtY={(v) => `$${v}`} />
          <line x1={s.x(0)} y1={s.y(0)} x2={s.x(0.5)} y2={s.y(0.5 * phone)} stroke="var(--viz-2)" strokeWidth="3" />
          <line x1={s.x(0)} y1={s.y(yearly)} x2={s.x(0.5)} y2={s.y(yearly + 0.5 * ded)} stroke="var(--viz-1)" strokeWidth="3" />
          {breakEven <= 0.5 && <line x1={s.x(breakEven)} x2={s.x(breakEven)} y1={s.y(0)} y2={s.y(frame.yMax)} stroke="var(--viz-axis)" strokeDasharray="4 4" />}
          <line x1={s.x(p)} x2={s.x(p)} y1={s.y(0)} y2={s.y(frame.yMax)} stroke="var(--viz-3)" strokeWidth="2" />
          <circle cx={s.x(p)} cy={s.y(without)} r="5" fill="var(--viz-2)" />
          <circle cx={s.x(p)} cy={s.y(withIns)} r="5" fill="var(--viz-1)" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-2)" label="No insurance: p × phone price" />
        <Swatch color="var(--viz-1)" label="Insurance: premiums + p × deductible" />
        <Swatch color="var(--viz-axis)" label="Break-even chance" dashed />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="fi-p" label="Your chance of breaking it this year" value={p} min={0} max={0.5} step={0.01} onChange={setP} format={(v) => `${Math.round(v * 100)}%`} />
        <Slider id="fi-ph" label="Replacement cost" value={phone} min={300} max={1600} step={50} onChange={setPhone} format={(v) => `$${v}`} />
        <Slider id="fi-pl" label="Monthly premium" value={plan} min={5} max={25} onChange={setPlan} format={(v) => `$${v}/mo`} />
        <Slider id="fi-d" label="Deductible" value={ded} min={0} max={300} step={1} onChange={setDed} format={(v) => `$${v}`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="E(cost) without" value={money(without)} tone={without < withIns ? "good" : "default"} />
        <Stat label="E(cost) with plan" value={money(withIns)} tone={withIns < without ? "good" : "default"} />
        <Stat label="Break-even chance" value={breakEven > 1 ? "never" : `${(breakEven * 100).toFixed(1)}%`} tone="accent" />
      </div>
      <Feedback tone="info">
        Break-even: {yearly} + p({ded}) = p({phone}) → p = {yearly} ÷ {phone - ded} ≈ {(breakEven * 100).toFixed(1)}%.{" "}
        {p < breakEven
          ? `At ${Math.round(p * 100)}%, skipping the plan is cheaper on average by ${money(withIns - without)} a year. Insurers price plans so most customers are on this side.`
          : `At ${Math.round(p * 100)}%, the plan is cheaper on average by ${money(without - withIns)} a year. If you're this clumsy, the insurer is losing money on you.`}
      </Feedback>
    </div>
  )
}

export default function FairGameLab(cfg: WidgetConfigMap["fair-game-lab"]) {
  const [tab, setTab] = useState<"carnival" | "insurance">(cfg.startTab ?? "carnival")
  return (
    <div className="space-y-4">
      <Segmented
        label="Expected value lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "carnival", label: "Fun-fair wheel" },
          { value: "insurance", label: "Phone insurance" },
        ]}
      />
      {tab === "carnival" ? <Carnival /> : <Insurance />}
    </div>
  )
}
