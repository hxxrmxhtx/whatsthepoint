"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { fmtMoney } from "@/lib/utils"
import { Axes, compactMoney, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

type Tab = NonNullable<WidgetConfigMap["compound-interest-lab"]["startTab"]>
type Freq = 1 | 4 | 12 | 365

const FREQS: { value: string; label: string; n: Freq }[] = [
  { value: "1", label: "Annually", n: 1 },
  { value: "4", label: "Quarterly", n: 4 },
  { value: "12", label: "Monthly", n: 12 },
  { value: "365", label: "Daily", n: 365 },
]

/** Value after each whole year with compounding n/yr and an end-of-month contribution. */
function simulateGrowth(P: number, ratePct: number, years: number, n: Freq, monthly: number) {
  const out: { year: number; compound: number; simple: number; contributed: number }[] = []
  let bal = P
  const r = ratePct / 100
  // step monthly; convert compounding to an equivalent monthly rate
  const monthlyRate = (1 + r / n) ** (n / 12) - 1
  let contributed = P
  out.push({ year: 0, compound: P, simple: P, contributed: P })
  for (let m = 1; m <= years * 12; m++) {
    bal = bal * (1 + monthlyRate) + monthly
    contributed += monthly
    if (m % 12 === 0) {
      const t = m / 12
      // simple interest: principal earns P·r·t; each contribution earns r on its own time in account
      let simple = P * (1 + r * t)
      for (let k = 1; k <= m; k++) simple += monthly * (1 + r * ((m - k) / 12))
      out.push({ year: t, compound: bal, simple, contributed })
    }
  }
  return out
}

function GrowthTab(cfg: WidgetConfigMap["compound-interest-lab"]) {
  const [P, setP] = useState(cfg.principal ?? 1000)
  const [rate, setRate] = useState(cfg.ratePercent ?? 6)
  const [years, setYears] = useState(cfg.years ?? 30)
  const [freq, setFreq] = useState<string>("12")
  const [monthly, setMonthly] = useState(cfg.monthlyContribution ?? 0)
  const n = FREQS.find((f) => f.value === freq)!.n

  const data = useMemo(() => simulateGrowth(P, rate, years, n, monthly), [P, rate, years, n, monthly])
  const last = data[data.length - 1]
  const yMax = Math.max(last.compound, last.simple) * 1.08
  const frame: Frame = { w: 560, h: 280, m: { t: 12, r: 14, b: 38, l: 58 }, xMax: years, yMin: 0, yMax }
  const s = makeScales(frame)
  const path = (k: "compound" | "simple" | "contributed") => data.map((d, i) => `${i ? "L" : "M"}${s.x(d.year)},${s.y(d[k])}`).join(" ")
  const area = `${path("compound")} L${s.x(years)},${s.y(0)} L${s.x(0)},${s.y(0)} Z`
  const doubling = rate > 0 ? 72 / rate : Infinity

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,560px)]">
      <div className="space-y-4">
        <Slider id="ci-p" label="Starting amount (P)" value={P} min={0} max={20000} step={100} onChange={setP} format={(v) => fmtMoney(v)} />
        <Slider id="ci-r" label="Annual interest rate" value={rate} min={0} max={15} step={0.25} onChange={setRate} format={(v) => `${v.toFixed(2)}%`} hint="Savings ≈ 3–4%, long-run stock index ≈ 7%, credit card ≈ 20%" />
        <Slider id="ci-t" label="Years" value={years} min={1} max={50} step={1} onChange={setYears} />
        <Slider id="ci-m" label="Monthly contribution" value={monthly} min={0} max={1000} step={25} onChange={setMonthly} format={(v) => fmtMoney(v)} />
        <div>
          <p className="mb-1.5 text-sm font-medium">Compounding frequency</p>
          <Segmented label="Compounding frequency" value={freq} onChange={setFreq} options={FREQS.map((f) => ({ value: f.value, label: f.label }))} />
        </div>
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Compound versus simple interest growth chart">
            <Axes frame={frame} xTicks={niceTicks(years, 6)} yTicks={niceTicks(yMax, 5)} xLabel="Years" yLabel="Balance" fmtY={compactMoney} />
            <path d={area} fill="var(--viz-3)" opacity={0.14} />
            <path d={path("contributed")} stroke="var(--viz-axis)" strokeWidth={2} strokeDasharray="5 4" fill="none" />
            <path d={path("simple")} stroke="var(--viz-2)" strokeWidth={2.5} fill="none" />
            <path d={path("compound")} stroke="var(--viz-3)" strokeWidth={3} fill="none" />
          </svg>
        </div>
        <div className="flex flex-wrap gap-4 px-1">
          <Swatch color="var(--viz-3)" label="Compound interest" />
          <Swatch color="var(--viz-2)" label="Simple interest" />
          <Swatch color="var(--viz-axis)" label="Money you put in" dashed />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Stat label="Compound total" value={fmtMoney(last.compound)} tone="good" />
          <Stat label="Simple total" value={fmtMoney(last.simple)} />
          <Stat label="You contributed" value={fmtMoney(last.contributed)} />
          <Stat label="Free money (interest)" value={fmtMoney(last.compound - last.contributed)} tone="accent" sub={Number.isFinite(doubling) ? `Rule of 72: doubles every ≈ ${doubling.toFixed(1)} yrs` : undefined} />
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          A = P(1 + r/n)<sup>nt</sup> = {fmtMoney(P)}(1 + {(rate / 100).toFixed(4)}/{n})<sup>{n}×{years}</sup>
          {monthly > 0 ? " + monthly deposits" : ""}
        </p>
      </div>
    </div>
  )
}

function EarlyLateTab() {
  const [monthly, setMonthly] = useState(100)
  const [rate, setRate] = useState(7)
  const ageEnd = 65
  const i = rate / 100 / 12
  // Priya: invests ages 16–25 (10 yrs) then stops. Marcus: invests ages 26–65 (40 yrs).
  const series = useMemo(() => {
    const pts: { age: number; priya: number; marcus: number }[] = []
    let a = 0
    let b = 0
    pts.push({ age: 16, priya: 0, marcus: 0 })
    for (let age = 16; age < ageEnd; age++) {
      for (let m = 0; m < 12; m++) {
        a = a * (1 + i) + (age < 26 ? monthly : 0)
        b = b * (1 + i) + (age >= 26 ? monthly : 0)
      }
      pts.push({ age: age + 1, priya: a, marcus: b })
    }
    return pts
  }, [monthly, i])
  const last = series[series.length - 1]
  const priyaIn = monthly * 12 * 10
  const marcusIn = monthly * 12 * 39
  const yMax = Math.max(last.priya, last.marcus) * 1.08
  const frame: Frame = { w: 560, h: 280, m: { t: 12, r: 14, b: 38, l: 58 }, xMax: ageEnd - 16, yMin: 0, yMax }
  const s = makeScales(frame)
  const path = (k: "priya" | "marcus") => series.map((d, j) => `${j ? "L" : "M"}${s.x(d.age - 16)},${s.y(d[k])}`).join(" ")
  const winner = last.priya >= last.marcus ? "Priya" : "Marcus"

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,560px)]">
      <div className="space-y-4">
        <div className="rounded-xl border border-border bg-card p-3 text-sm text-muted-foreground">
          <p>
            <strong className="text-viz-1">Priya</strong> invests every month from age <strong className="text-foreground">16 to 25</strong>, then never adds another cent.
          </p>
          <p className="mt-1.5">
            <strong className="text-viz-2">Marcus</strong> waits, then invests every month from age <strong className="text-foreground">26 to 65</strong>, four times as long.
          </p>
        </div>
        <Slider id="el-m" label="Monthly amount (both)" value={monthly} min={25} max={500} step={25} onChange={setMonthly} format={(v) => fmtMoney(v)} />
        <Slider id="el-r" label="Annual return" value={rate} min={1} max={12} step={0.5} onChange={setRate} format={(v) => `${v.toFixed(1)}%`} />
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Early versus late investor comparison">
            <Axes frame={frame} xTicks={[0, 10, 20, 30, 40, 49]} yTicks={niceTicks(yMax, 5)} xLabel="Age" yLabel="Balance" fmtX={(v) => String(v + 16)} fmtY={compactMoney} />
            <line x1={s.x(10)} x2={s.x(10)} y1={frame.m.t} y2={frame.h - frame.m.b} stroke="var(--viz-axis)" strokeDasharray="3 4" />
            <path d={path("priya")} stroke="var(--viz-1)" strokeWidth={3} fill="none" />
            <path d={path("marcus")} stroke="var(--viz-2)" strokeWidth={3} fill="none" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Priya at 65" value={fmtMoney(last.priya)} tone={winner === "Priya" ? "good" : "default"} sub={`put in ${fmtMoney(priyaIn)}`} />
          <Stat label="Marcus at 65" value={fmtMoney(last.marcus)} tone={winner === "Marcus" ? "good" : "default"} sub={`put in ${fmtMoney(marcusIn)}`} />
        </div>
        <Feedback tone="info">
          {winner === "Priya"
            ? `Priya contributed ${fmtMoney(marcusIn - priyaIn)} less and still finishes ${fmtMoney(last.priya - last.marcus)} ahead. Her money had extra decades to compound.`
            : `At ${rate}% Marcus catches up. Slide the rate up and find the break-even rate where starting early wins.`}
        </Feedback>
      </div>
    </div>
  )
}

function DebtTab() {
  const [balance, setBalance] = useState(2500)
  const [apr, setApr] = useState(19.99)
  const [extra, setExtra] = useState(100)
  const i = apr / 100 / 12

  const payoff = (fixed: number | null) => {
    let b = balance
    let months = 0
    let interest = 0
    while (b > 0.005 && months < 1200) {
      const int = b * i
      interest += int
      b += int
      const minPay = Math.max(10, b * 0.03)
      const pay = Math.min(b, fixed ?? minPay)
      if (pay <= int && fixed !== null) return { months: Infinity, interest: Infinity }
      b -= pay
      months++
    }
    return { months, interest }
  }
  const minOnly = useMemo(() => payoff(null), [balance, i]) // eslint-disable-line react-hooks/exhaustive-deps
  const fixedPlan = useMemo(() => payoff(extra), [balance, i, extra]) // eslint-disable-line react-hooks/exhaustive-deps
  const fmtTime = (m: number) => (Number.isFinite(m) ? `${Math.floor(m / 12)} yr ${m % 12} mo` : "never")

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Slider id="d-b" label="Credit card balance" value={balance} min={500} max={10000} step={100} onChange={setBalance} format={(v) => fmtMoney(v)} />
        <Slider id="d-a" label="APR (annual interest)" value={apr} min={0} max={29.99} step={0.5} onChange={setApr} format={(v) => `${v.toFixed(2)}%`} hint="Most Canadian credit cards charge 19.99%–22.99%." />
        <Slider id="d-x" label="Your fixed monthly payment" value={extra} min={25} max={1000} step={25} onChange={setExtra} format={(v) => fmtMoney(v)} />
      </div>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Minimum payments only" value={fmtTime(minOnly.months)} tone="bad" sub={`interest paid: ${fmtMoney(minOnly.interest)}`} />
          <Stat label={`Paying ${fmtMoney(extra)}/mo`} value={fmtTime(fixedPlan.months)} tone={Number.isFinite(fixedPlan.months) ? "good" : "bad"} sub={Number.isFinite(fixedPlan.interest) ? `interest paid: ${fmtMoney(fixedPlan.interest)}` : "payment < monthly interest"} />
        </div>
        <Feedback tone={Number.isFinite(fixedPlan.interest) ? "good" : "bad"}>
          {Number.isFinite(fixedPlan.interest)
            ? `Paying ${fmtMoney(extra)} a month instead of the minimum (3% or $10) saves ${fmtMoney(minOnly.interest - fixedPlan.interest)} in interest.`
            : `Monthly interest is ${fmtMoney(balance * i, 2)}. A payment at or below that never touches the balance.`}
        </Feedback>
        <p className="font-mono text-xs text-muted-foreground">
          Monthly rate i = {apr.toFixed(2)}% ÷ 12 = {(i * 100).toFixed(3)}% · interest this month = {fmtMoney(balance * i, 2)}
        </p>
      </div>
    </div>
  )
}

export default function CompoundInterestLab(cfg: WidgetConfigMap["compound-interest-lab"]) {
  const [tab, setTab] = useState<Tab>(cfg.startTab ?? "growth")
  return (
    <div className="space-y-4">
      <Segmented
        label="Lab mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "growth", label: "Simple vs Compound" },
          { value: "early-vs-late", label: "Start Early vs Late" },
          { value: "debt", label: "Credit Card Trap" },
        ]}
      />
      {tab === "growth" && <GrowthTab {...cfg} />}
      {tab === "early-vs-late" && <EarlyLateTab />}
      {tab === "debt" && <DebtTab />}
    </div>
  )
}
