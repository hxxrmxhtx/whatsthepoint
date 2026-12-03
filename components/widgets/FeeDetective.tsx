"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Axes, compactMoney, makeScales, niceTicks, type Frame } from "./chart"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

const money = (v: number) => `$${v.toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/* ---------------- Credit-card payoff ---------------- */

function payoff(B: number, apr: number, M: number) {
  const r = apr / 100 / 12
  const bal: number[] = [B]
  let b = B
  let interest = 0
  let months = 0
  if (M <= B * r) return { months: Infinity, interest: Infinity, bal }
  while (b > 0.005 && months < 600) {
    const i = b * r
    interest += i
    b = b + i - M
    months++
    bal.push(Math.max(0, b))
  }
  return { months, interest, bal }
}

function Card() {
  const [B, setB] = useState(1500)
  const [apr, setApr] = useState(20.99)
  const [M, setM] = useState(50)
  const res = payoff(B, apr, M)
  const fast = payoff(B, apr, Math.max(M, 150))
  const never = !Number.isFinite(res.months)
  const xMax = never ? 60 : Math.max(12, res.months)
  const frame: Frame = { w: 560, h: 220, m: { t: 12, r: 14, b: 34, l: 56 }, xMax, yMin: 0, yMax: Math.max(B * 1.1, ...res.bal.slice(0, xMax + 1)) }
  const s = makeScales(frame)
  const pts = res.bal.slice(0, xMax + 1).map((b, i) => `${s.x(i)},${s.y(b)}`)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        You put a {money(B)} laptop on a credit card charging {apr}% a year, then pay a fixed amount each month. Interest is charged monthly on whatever you still owe.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Credit card balance over time">
          <Axes frame={frame} xTicks={niceTicks(xMax, 6)} yTicks={niceTicks(frame.yMax, 4)} xLabel="Months" yLabel="Balance owed" fmtY={compactMoney} />
          <polyline points={pts.join(" ")} fill="none" stroke="var(--viz-2)" strokeWidth="3" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-2)" label="Balance still owed" />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="fd-b" label="Amount charged" value={B} min={200} max={5000} step={100} onChange={setB} format={(v) => `$${v}`} />
        <Slider id="fd-apr" label="Interest rate (APR)" value={apr} min={0} max={30} step={0.01} onChange={setApr} format={(v) => `${v.toFixed(2)}%`} />
        <Slider id="fd-m" label="Monthly payment" value={M} min={10} max={500} step={5} onChange={setM} format={(v) => `$${v}`} />
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Time to pay off" value={never ? "never" : `${res.months} months`} tone={never ? "bad" : "default"} sub={never ? "" : `≈ ${(res.months / 12).toFixed(1)} years`} />
        <Stat label="Interest paid" value={never ? "∞" : money(res.interest)} tone="bad" />
        <Stat label="Total paid" value={never ? "∞" : money(B + res.interest)} />
        <Stat label="If you paid $150/month" value={M >= 150 ? "—" : money(fast.interest)} sub={M >= 150 ? "" : `interest, ${fast.months} months`} tone="good" />
      </div>
      <Feedback tone={never ? "bad" : "info"}>
        {never
          ? `The first month's interest is ${money(B * (apr / 1200))}, which is at least your payment. The balance never goes down.`
          : `Paying ${money(M)} a month costs ${money(res.interest)} in interest (${((res.interest / B) * 100).toFixed(0)}% of the price). Interest is charged on the remaining balance each month, so paying more early saves the most.`}
      </Feedback>
    </div>
  )
}

/* ---------------- Fee → annual rate converter ---------------- */

const CASES = [
  { id: "payday", label: "Payday loan", fee: 14, base: 100, days: 14, note: "A payday lender charges $14 for every $100 borrowed for two weeks, the most Ontario allows." },
  { id: "bnpl", label: "BNPL late fee", fee: 10, base: 150, days: 14, note: "A buy-now-pay-later instalment of $150 is two weeks late and costs a $10 fee." },
  { id: "rent", label: "Rent-to-own TV", fee: 420, base: 700, days: 365, note: "A $700 TV costs $1 120 in weekly rent-to-own payments over one year: $420 extra." },
  { id: "card", label: "Credit card (compare)", fee: 0.805, base: 100, days: 14, note: "A 20.99% card charges about $0.81 on $100 for two weeks." },
]

function Fees() {
  const [cid, setCid] = useState(CASES[0].id)
  const c0 = CASES.find((x) => x.id === cid)!
  const [fee, setFee] = useState(c0.fee)
  const [base, setBase] = useState(c0.base)
  const [days, setDays] = useState(c0.days)
  const choose = (id: string) => {
    const c = CASES.find((x) => x.id === id)!
    setCid(id)
    setFee(c.fee)
    setBase(c.base)
    setDays(c.days)
  }
  const periodRate = fee / base
  const apr = periodRate * (365 / days) * 100
  const ear = ((1 + periodRate) ** (365 / days) - 1) * 100
  const fmtPct = (v: number) => (v >= 1000 ? `${Math.round(v).toLocaleString("en-CA")}%` : `${v.toFixed(1)}%`)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Fees sound small when they're quoted in dollars for a short time. Convert any fee into an annual rate to compare it fairly with a credit card or a loan.
      </p>
      <Segmented label="Case" value={cid} onChange={choose} options={CASES.map((x) => ({ value: x.id, label: x.label }))} />
      <p className="text-sm text-foreground">{c0.note}</p>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="fe-f" label="Fee" value={fee} min={0} max={500} step={0.5} onChange={setFee} format={(v) => `$${v}`} />
        <Slider id="fe-b" label="Amount borrowed or owed" value={base} min={50} max={1500} step={10} onChange={setBase} format={(v) => `$${v}`} />
        <Slider id="fe-d" label="Length of time" value={days} min={1} max={365} step={1} onChange={setDays} format={(v) => `${v} days`} />
      </div>
      <div className="rounded-xl border border-border bg-card p-3 font-mono text-sm text-foreground">
        rate per period = {fee} ÷ {base} = {(periodRate * 100).toFixed(2)}% for {days} days → annual rate = {(periodRate * 100).toFixed(2)}% × 365 ÷ {days} = {fmtPct(apr)}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Fee as % of amount" value={`${(periodRate * 100).toFixed(2)}%`} />
        <Stat label="Annual rate (simple)" value={fmtPct(apr)} tone={apr > 60 ? "bad" : "accent"} />
        <Stat label="Effective annual rate (compounded)" value={fmtPct(ear)} tone={ear > 60 ? "bad" : "default"} />
      </div>
      <Feedback tone={apr > 60 ? "bad" : "info"}>
        {apr > 60
          ? `${fmtPct(apr)} a year is many times a typical credit card's ~21%. Since 2025, Canada's Criminal Code caps most loans at 35% APR; licensed payday loans are exempt but limited to $14 per $100 borrowed.`
          : "That's in the normal range for consumer credit. Small fees on short time periods are the ones to watch."}
      </Feedback>
      <Btn variant="secondary" onClick={() => choose(cid)}>
        Reset this case
      </Btn>
    </div>
  )
}

export default function FeeDetective(cfg: WidgetConfigMap["fee-detective"]) {
  const [tab, setTab] = useState<"card" | "fees">(cfg.startTab ?? "card")
  return (
    <div className="space-y-4">
      <Segmented
        label="Borrowing lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "card", label: "Credit-card payoff" },
          { value: "fees", label: "Fee → annual rate" },
        ]}
      />
      {tab === "card" ? <Card /> : <Fees />}
    </div>
  )
}
