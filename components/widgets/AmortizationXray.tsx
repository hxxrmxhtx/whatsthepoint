"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { fmtMoney } from "@/lib/utils"
import { Axes, compactMoney, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

/** Canadian fixed-rate mortgages compound semi-annually; convert to an equivalent monthly rate. */
const monthlyRate = (annual: number) => (1 + annual / 2) ** (1 / 6) - 1

function simulate(P: number, i: number, pay: number, maxMonths = 600) {
  const bal: number[] = [P]
  let b = P
  let interest = 0
  let m = 0
  while (b > 0.005 && m < maxMonths) {
    const int = b * i
    interest += int
    b = b + int - pay
    m++
    bal.push(Math.max(b, 0))
  }
  return { bal, interest, months: m }
}

function Mortgage() {
  const [P, setP] = useState(500000)
  const [rate, setRate] = useState(5)
  const [years, setYears] = useState(25)
  const [extra, setExtra] = useState(0)
  const i = monthlyRate(rate / 100)
  const n = years * 12
  const pmt = (P * i) / (1 - (1 + i) ** -n)
  const base = useMemo(() => simulate(P, i, pmt), [P, i, pmt])
  const fast = useMemo(() => simulate(P, i, pmt + extra), [P, i, pmt, extra])
  const xMax = years
  const frame: Frame = { w: 560, h: 250, m: { t: 14, r: 16, b: 36, l: 60 }, xMax, yMin: 0, yMax: P }
  const s = makeScales(frame)
  const line = (arr: number[]) => arr.map((v, k) => `${s.x(k / 12)},${s.y(v)}`).join(" ")
  const saved = base.interest - fast.interest
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A mortgage is an annuity in reverse: the bank pays you now, and you pay it back in equal monthly payments. Early on, most of each payment is interest. See what
        extra payments do.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Mortgage balance over time">
          <Axes frame={frame} xTicks={niceTicks(xMax, 6)} yTicks={niceTicks(P, 5)} xLabel="Years" yLabel="Balance owing" fmtY={compactMoney} />
          <polyline points={line(base.bal)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
          {extra > 0 && <polyline points={line(fast.bal)} fill="none" stroke="var(--viz-3)" strokeWidth="3" strokeDasharray="7 4" />}
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Regular payments" />
        {extra > 0 && <Swatch color="var(--viz-3)" label={`+${fmtMoney(extra)}/month`} dashed />}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="mo-P" label="Amount borrowed" value={P} min={100000} max={1000000} step={10000} onChange={setP} format={(v) => fmtMoney(v)} />
        <Slider id="mo-r" label="Interest rate (compounded semi-annually)" value={rate} min={1} max={10} step={0.05} onChange={setRate} format={(v) => `${v.toFixed(2)}%`} />
        <Slider id="mo-y" label="Amortization period" value={years} min={10} max={30} step={5} onChange={setYears} format={(v) => `${v} years`} />
        <Slider id="mo-x" label="Extra payment each month" value={extra} min={0} max={1000} step={50} onChange={setExtra} format={(v) => fmtMoney(v)} />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Monthly payment" value={fmtMoney(pmt, 2)} tone="accent" />
        <Stat label="Total interest" value={fmtMoney(fast.interest)} tone="bad" />
        <Stat label="Paid off in" value={`${Math.floor(fast.months / 12)} y ${fast.months % 12} m`} />
        <Stat label="Interest saved" value={fmtMoney(saved)} tone={saved > 0 ? "good" : "default"} />
      </div>
      <Feedback tone={extra > 0 ? "good" : "info"}>
        {extra > 0
          ? `Paying ${fmtMoney(extra)} more each month cuts ${Math.floor((base.months - fast.months) / 12)} years ${(base.months - fast.months) % 12} months off the loan and saves ${fmtMoney(saved)} in interest.`
          : `Over ${years} years you'd pay ${fmtMoney(pmt * n)} in total: ${fmtMoney(P)} of principal plus ${fmtMoney(base.interest)} of interest. The monthly rate is (1 + ${(rate / 200).toFixed(4)})^(1/6) − 1 ≈ ${(i * 100).toFixed(4)}%.`}
      </Feedback>
    </div>
  )
}

function Salary() {
  const [a1, setA1] = useState(50000)
  const [d, setD] = useState(2000)
  const [b1, setB1] = useState(40000)
  const [r, setR] = useState(7)
  const [n, setN] = useState(20)
  const ari = (k: number) => a1 + (k - 1) * d
  const geo = (k: number) => b1 * (1 + r / 100) ** (k - 1)
  const Sa = (k: number) => (k / 2) * (2 * a1 + (k - 1) * d)
  const Sg = (k: number) => (r === 0 ? b1 * k : (b1 * ((1 + r / 100) ** k - 1)) / (r / 100))
  let crossYear: number | null = null
  let crossTotal: number | null = null
  for (let k = 1; k <= 40; k++) {
    if (crossYear === null && geo(k) > ari(k)) crossYear = k
    if (crossTotal === null && Sg(k) > Sa(k)) crossTotal = k
  }
  const yMax = Math.max(Sa(n), Sg(n)) * 1.08
  const frame: Frame = { w: 560, h: 250, m: { t: 14, r: 16, b: 36, l: 64 }, xMax: n, yMin: 0, yMax }
  const s = makeScales(frame)
  const pts = (f: (k: number) => number) => Array.from({ length: n + 1 }, (_, k) => `${s.x(k)},${s.y(k === 0 ? 0 : f(k))}`).join(" ")
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Offer A starts higher with a fixed raise each year (arithmetic). Offer B starts lower but rises by a percentage each year (geometric). Which earns more in total?
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Cumulative earnings of two offers">
          <Axes frame={frame} xTicks={niceTicks(n, 8)} yTicks={niceTicks(yMax, 5)} xLabel="Years worked" yLabel="Total earned" fmtY={compactMoney} />
          <polyline points={pts(Sa)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
          <polyline points={pts(Sg)} fill="none" stroke="var(--viz-2)" strokeWidth="3" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label={`A: ${fmtMoney(a1)} + ${fmtMoney(d)}/yr`} />
        <Swatch color="var(--viz-2)" label={`B: ${fmtMoney(b1)} + ${r}%/yr`} />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="sa-a" label="Offer A starting salary" value={a1} min={30000} max={90000} step={1000} onChange={setA1} format={(v) => fmtMoney(v)} />
        <Slider id="sa-d" label="Offer A raise per year" value={d} min={0} max={6000} step={250} onChange={setD} format={(v) => fmtMoney(v)} />
        <Slider id="sa-b" label="Offer B starting salary" value={b1} min={30000} max={90000} step={1000} onChange={setB1} format={(v) => fmtMoney(v)} />
        <Slider id="sa-r" label="Offer B raise per year" value={r} min={0} max={12} step={0.5} onChange={setR} format={(v) => `${v}%`} />
        <Slider id="sa-n" label="Years to compare" value={n} min={5} max={40} step={1} onChange={setN} />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label={`A total, ${n} yrs`} value={fmtMoney(Sa(n))} tone={Sa(n) >= Sg(n) ? "good" : "default"} />
        <Stat label={`B total, ${n} yrs`} value={fmtMoney(Sg(n))} tone={Sg(n) > Sa(n) ? "good" : "default"} />
        <Stat label="B's salary passes A's" value={crossYear ? `year ${crossYear}` : "never (≤ 40)"} />
        <Stat label="B's total passes A's" value={crossTotal ? `year ${crossTotal}` : "never (≤ 40)"} />
      </div>
      <Feedback tone="info">
        Sₙ(A) = n/2 [2({a1}) + (n − 1)({d})] and Sₙ(B) = {b1}({(1 + r / 100).toFixed(3)}ⁿ − 1) ÷ {(r / 100).toFixed(3)}. Arithmetic series grow steadily; geometric series eventually win if you stay long enough.
      </Feedback>
    </div>
  )
}

export default function AmortizationXray(cfg: WidgetConfigMap["amortization-xray"]) {
  const [tab, setTab] = useState<"mortgage" | "salary">(cfg.startTab ?? "mortgage")
  return (
    <div className="space-y-4">
      <Segmented
        label="Money model"
        value={tab}
        onChange={setTab}
        options={[
          { value: "mortgage", label: "Mortgage X-ray" },
          { value: "salary", label: "Salary showdown" },
        ]}
      />
      {tab === "mortgage" ? <Mortgage /> : <Salary />}
    </div>
  )
}
