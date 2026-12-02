"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { fmtMoney } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length
const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

/** Dot plot on a fixed axis; values beyond the axis are shown as an arrow. */
function DotPlot({ values, max, mean: mu, median: md, fmt, unit }: { values: number[]; max: number; mean: number; median: number; fmt: (v: number) => string; unit: string }) {
  const W = 560
  const L = 30
  const R = 40
  const x = (v: number) => L + (Math.min(v, max) / max) * (W - L - R)
  const sorted = [...values].sort((a, b) => a - b)
  const stack: Record<number, number> = {}
  return (
    <svg viewBox={`0 0 ${W} 170`} className="h-auto w-full" role="img" aria-label={`Dot plot. Mean ${fmt(mu)}, median ${fmt(md)}`}>
      <line x1={L} x2={W - R} y1="120" y2="120" stroke="var(--viz-axis)" strokeWidth="1.25" />
      {Array.from({ length: 6 }, (_, k) => (k * max) / 5).map((t) => (
        <text key={t} x={x(t)} y="138" textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
          {fmt(t)}
        </text>
      ))}
      <text x={(W - R + L) / 2} y="160" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--viz-axis)">
        {unit}
      </text>
      {sorted.map((v, i) => {
        const off = v > max
        const key = Math.round(x(v) / 12)
        stack[key] = (stack[key] ?? 0) + 1
        const cy = 112 - (stack[key] - 1) * 13
        return off ? (
          <g key={i}>
            <path d={`M${W - R + 2},${cy} l14,0 m-5,-5 l5,5 l-5,5`} stroke="var(--danger)" strokeWidth="2.5" fill="none" />
            <text x={W - R - 4} y={cy - 10} fontSize="10" fontWeight="700" textAnchor="end" fill="var(--danger)">
              {fmt(v)} →
            </text>
          </g>
        ) : (
          <circle key={i} cx={x(v)} cy={cy} r="5.5" fill="var(--viz-1)" />
        )
      })}
      <g>
        <line x1={x(md)} x2={x(md)} y1="20" y2="120" stroke="var(--viz-3)" strokeWidth="2.5" />
        <text x={x(md)} y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-3)">
          median
        </text>
      </g>
      <g>
        <line x1={x(mu)} x2={x(mu)} y1="34" y2="120" stroke="var(--viz-2)" strokeWidth="2.5" strokeDasharray="5 3" />
        <text x={Math.min(x(mu), W - R - 10)} y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-2)">
          {mu > max ? "mean →" : "mean"}
        </text>
      </g>
    </svg>
  )
}

const CAFE = [32, 38, 41, 45, 48, 52, 55, 58, 63, 70].map((k) => k * 1000)

function Salaries() {
  const [billionaire, setBillionaire] = useState(false)
  const [newcomer, setNewcomer] = useState<number | null>(null)
  const vals = [...CAFE, ...(newcomer !== null ? [newcomer] : []), ...(billionaire ? [1_000_000_000] : [])]
  const mu = mean(vals)
  const md = median(vals)
  const range = Math.max(...vals) - Math.min(...vals)
  const k = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(v >= 1e8 ? 0 : 1)}M` : `$${Math.round(v / 1000)}k`)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Ten people in a café, with their yearly salaries. Then someone very rich walks in.</p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <DotPlot values={vals} max={100_000} mean={mu} median={md} fmt={k} unit="Yearly salary" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn variant={billionaire ? "secondary" : "primary"} onClick={() => setBillionaire((b) => !b)}>
          {billionaire ? "Billionaire leaves" : "A billionaire walks in ($1B)"}
        </Btn>
        <Btn variant="secondary" onClick={() => setNewcomer((n) => (n === null ? 45_000 : null))}>
          {newcomer === null ? "Add one more customer" : "Remove that customer"}
        </Btn>
      </div>
      {newcomer !== null && (
        <Slider id="mm-new" label="New customer's salary" value={newcomer} min={0} max={100_000} step={1000} onChange={setNewcomer} format={(v) => fmtMoney(v)} />
      )}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Mean" value={fmtMoney(mu)} tone={billionaire ? "bad" : "accent"} />
        <Stat label="Median" value={fmtMoney(md)} tone="good" />
        <Stat label="Range" value={fmtMoney(range)} />
        <Stat label="People" value={vals.length} />
      </div>
      <Feedback tone={billionaire ? "bad" : "info"}>
        {billionaire
          ? `The “average” person in the café now earns ${fmtMoney(mu)}, yet everyone else in the room earns $100 000 or less. The median (${fmtMoney(md)}) barely moved. One extreme value (an outlier) drags the mean; the median resists it.`
          : `Mean ${fmtMoney(mu)} and median ${fmtMoney(md)} are almost the same because there are no extreme values.`}
      </Feedback>
    </div>
  )
}

const MARKS = [82, 78, 91, 85, 74]

function Grades() {
  const [missed, setMissed] = useState(true)
  const [nines, setNines] = useState(0)
  const vals = [...MARKS, ...(missed ? [0] : []), ...Array(nines).fill(95)]
  const mu = mean(vals)
  const md = median(vals)
  const original = mean(MARKS)
  const recovered = mu >= original - 1e-9
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Jordan's quiz marks are 82, 78, 91, 85 and 74 (mean {original}%). Then Jordan misses a quiz and gets 0. How many 95% quizzes does it take to win back the
        average?
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <DotPlot values={vals} max={100} mean={mu} median={md} fmt={(v) => `${Math.round(v)}`} unit="Quiz mark (%)" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Btn variant="secondary" onClick={() => setMissed((m) => !m)}>
          {missed ? "Remove the 0% (teacher excuses it)" : "Add the missed quiz (0%)"}
        </Btn>
      </div>
      <Slider id="mm-95" label="Extra quizzes scoring 95%" value={nines} min={0} max={12} step={1} onChange={setNines} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Mean" value={`${mu.toFixed(1)}%`} tone={recovered ? "good" : "bad"} />
        <Stat label="Median" value={`${md.toFixed(1)}%`} />
        <Stat label="Target (original mean)" value={`${original.toFixed(1)}%`} tone="accent" />
        <Stat label="Quizzes counted" value={vals.length} />
      </div>
      <Feedback tone={recovered ? "good" : "info"}>
        {recovered
          ? `Back to ${mu.toFixed(1)}%. Notice how much work one zero costs: each 95% only pulls the mean up a little because it's averaged with everything else.`
          : `Still below ${original}%. The single 0 is an outlier that pulls the mean down hard. The median (${md.toFixed(1)}%) hardly cares about it.`}
      </Feedback>
    </div>
  )
}

export default function MeanMedianLab(cfg: WidgetConfigMap["mean-median-lab"]) {
  const [tab, setTab] = useState<"salaries" | "grades">(cfg.startTab ?? "salaries")
  return (
    <div className="space-y-4">
      <Segmented
        label="Scenario"
        value={tab}
        onChange={setTab}
        options={[
          { value: "salaries", label: "Billionaire enters the café" },
          { value: "grades", label: "Grade saver" },
        ]}
      />
      {tab === "salaries" ? <Salaries /> : <Grades />}
    </div>
  )
}
