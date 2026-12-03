"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length
const sd = (a: number[], sample = false) => {
  const m = mean(a)
  return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - (sample ? 1 : 0)))
}
const median = (sorted: number[]) => {
  const n = sorted.length
  return n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2
}
/** Quartiles by the "median of each half" method (median excluded when n is odd), as taught in Ontario. */
export function fiveNumber(data: number[]) {
  const s = [...data].sort((a, b) => a - b)
  const n = s.length
  const lower = s.slice(0, Math.floor(n / 2))
  const upper = s.slice(Math.ceil(n / 2))
  return { min: s[0], q1: median(lower), med: median(s), q3: median(upper), max: s[n - 1], sorted: s }
}

/* ---------------- Deviation explorer ---------------- */

const PRESETS: Record<string, { label: string; data: number[] }> = {
  a: { label: "Route 52 bus", data: [24, 25, 25, 26, 26, 27, 29] },
  b: { label: "Route 7 bus", data: [15, 18, 22, 26, 30, 34, 37] },
}

function Deviation() {
  const [data, setData] = useState<number[]>(PRESETS.a.data)
  const [sel, setSel] = useState(0)
  const [preset, setPreset] = useState("a")
  const m = mean(data)
  const sig = sd(data)
  const s = sd(data, true)
  const X = (v: number) => 30 + (v / 50) * 500
  const sq = data.map((v) => (v - m) ** 2)
  const maxSq = Math.max(25, ...sq)
  const load = (k: string) => {
    setPreset(k)
    setData(PRESETS[k].data)
    setSel(0)
  }
  const move = (v: number) => {
    const d = [...data]
    d[sel] = v
    setData(d)
    setPreset("")
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Your commute time (minutes) on seven school days. Standard deviation measures the <strong>typical distance from the mean</strong>: square each deviation, average the
        squares, then square-root back to minutes. <strong>Click a dot</strong> and drag the slider to move it.
      </p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Btn key={k} variant={preset === k ? "primary" : "secondary"} onClick={() => load(k)}>
            {p.label}
          </Btn>
        ))}
      </div>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 250" className="h-auto w-full" role="img" aria-label="Dot plot of commute times with deviations from the mean and squared deviations">
          {[0, 10, 20, 30, 40, 50].map((t) => (
            <g key={t}>
              <line x1={X(t)} x2={X(t)} y1={20} y2={110} stroke="var(--viz-grid)" />
              <text x={X(t)} y={124} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
                {t} min
              </text>
            </g>
          ))}
          <rect x={X(m - sig)} y={22} width={X(m + sig) - X(m - sig)} height={86} fill="var(--primary)" opacity={0.1} />
          <line x1={X(m)} x2={X(m)} y1={16} y2={110} stroke="var(--danger)" strokeWidth="2.5" />
          <text x={X(m)} y={13} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
            mean {m.toFixed(1)}
          </text>
          {data.map((v, i) => {
            const y = 32 + i * 11
            return (
              <g key={i} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
                <line x1={X(m)} x2={X(v)} y1={y} y2={y} stroke={v >= m ? "var(--viz-1)" : "var(--viz-2)"} strokeWidth="2" />
                <circle cx={X(v)} cy={y} r={sel === i ? 7 : 5} fill={sel === i ? "var(--viz-3)" : "var(--card)"} stroke="var(--foreground)" strokeWidth="1.5" />
              </g>
            )
          })}
          <text x={30} y={148} fontSize="10" fontWeight="700" fill="var(--viz-axis)">
            Squared deviations (x − mean)²
          </text>
          {sq.map((q, i) => {
            const h = (q / maxSq) * 80
            return (
              <g key={i} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
                <rect x={40 + i * 72} y={240 - h} width={56} height={h} fill={sel === i ? "var(--viz-3)" : "var(--viz-4)"} rx="3" />
                <text x={68 + i * 72} y={236 - h} textAnchor="middle" fontSize="10" fill="var(--foreground)">
                  {q.toFixed(1)}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--danger)" label="Mean" />
        <Swatch color="var(--primary)" label="Mean ± 1σ band" />
        <Swatch color="var(--viz-1)" label="Above mean" />
        <Swatch color="var(--viz-2)" label="Below mean" />
      </div>
      <Slider id="sp-v" label={`Day ${sel + 1} commute (selected dot)`} value={data[sel]} min={0} max={50} onChange={move} format={(v) => `${v} min`} />
      <div className="flex flex-wrap gap-1 font-mono text-xs">
        {data.map((v, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSel(i)}
            className={cn("rounded px-2 py-1 ring-1", sel === i ? "bg-primary-soft text-primary ring-primary" : "bg-card text-foreground ring-border")}
          >
            Day {i + 1}: {v}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Mean" value={`${m.toFixed(2)} min`} />
        <Stat label="Sum of squares" value={sq.reduce((a, b) => a + b, 0).toFixed(1)} />
        <Stat label="Population σ (÷ n)" value={`${sig.toFixed(2)} min`} tone="accent" />
        <Stat label="Sample s (÷ n − 1)" value={`${s.toFixed(2)} min`} />
      </div>
      <Feedback tone={sig < 0.01 ? "good" : "info"}>
        {sig < 0.01
          ? "σ = 0: every value equals the mean, so there's no spread at all."
          : `σ² = ${(sig * sig).toFixed(2)} min², so σ = ${sig.toFixed(2)} min. A typical day is about ${sig.toFixed(1)} minutes away from the ${m.toFixed(1)}-minute mean. Big deviations count extra because they're squared.`}
      </Feedback>
    </div>
  )
}

/* ---------------- Histogram + box plot ---------------- */

const SCREEN = [1.5, 2, 2, 2.5, 3, 3, 3, 3.5, 3.5, 4, 4, 4, 4.5, 4.5, 5, 5, 5, 5.5, 5.5, 6, 6, 6.5, 7, 7, 7.5, 8, 8.5, 9, 10, 11.5]

function BoxPlot() {
  const [bin, setBin] = useState(1)
  const [extra, setExtra] = useState(false)
  const [pick, setPick] = useState(7)
  const data = extra ? [...SCREEN, 18] : SCREEN
  const f = fiveNumber(data)
  const iqr = f.q3 - f.q1
  const lo = f.q1 - 1.5 * iqr
  const hi = f.q3 + 1.5 * iqr
  const outliers = f.sorted.filter((v) => v < lo || v > hi)
  const inside = f.sorted.filter((v) => v >= lo && v <= hi)
  const maxX = 20
  const X = (v: number) => 40 + (v / maxX) * 500
  const bins: number[] = []
  for (let a = 0; a < maxX; a += bin) bins.push(data.filter((v) => v >= a && v < a + bin).length)
  const maxC = Math.max(...bins, 1)
  const below = data.filter((v) => v < pick).length
  const equal = data.filter((v) => v === pick).length
  const pr = ((below + 0.5 * equal) / data.length) * 100
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Daily screen time (hours) for a class of {data.length} students. The histogram and the box plot share the same axis: compare how each shows the centre, the spread
        and any unusual values.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="Histogram and box plot of daily screen time">
          {bins.map((c, i) => {
            const h = (c / maxC) * 150
            return c ? (
              <g key={i}>
                <rect x={X(i * bin)} y={170 - h} width={X(bin) - X(0) - 1} height={h} fill="var(--viz-1)" opacity={0.85} />
                <text x={X(i * bin + bin / 2)} y={165 - h} textAnchor="middle" fontSize="10" fill="var(--foreground)">
                  {c}
                </text>
              </g>
            ) : null
          })}
          <line x1={X(0)} x2={X(maxX)} y1={170} y2={170} stroke="var(--viz-axis)" />
          {Array.from({ length: 11 }, (_, i) => i * 2).map((t) => (
            <g key={t}>
              <line x1={X(t)} x2={X(t)} y1={170} y2={276} stroke="var(--viz-grid)" />
              <text x={X(t)} y={290} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
                {t} h
              </text>
            </g>
          ))}
          {/* box plot */}
          <line x1={X(inside[0])} x2={X(f.q1)} y1={230} y2={230} stroke="var(--foreground)" strokeWidth="2" />
          <line x1={X(f.q3)} x2={X(inside[inside.length - 1])} y1={230} y2={230} stroke="var(--foreground)" strokeWidth="2" />
          <line x1={X(inside[0])} x2={X(inside[0])} y1={220} y2={240} stroke="var(--foreground)" strokeWidth="2" />
          <line x1={X(inside[inside.length - 1])} x2={X(inside[inside.length - 1])} y1={220} y2={240} stroke="var(--foreground)" strokeWidth="2" />
          <rect x={X(f.q1)} y={208} width={X(f.q3) - X(f.q1)} height={44} fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth="2" />
          <line x1={X(f.med)} x2={X(f.med)} y1={208} y2={252} stroke="var(--danger)" strokeWidth="3" />
          {outliers.map((v, i) => (
            <g key={i}>
              <circle cx={X(v)} cy={230} r="6" fill="var(--viz-2)" />
              <text x={X(v)} y={214} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--viz-2)">
                outlier
              </text>
            </g>
          ))}
          <line x1={X(Math.max(0, lo))} x2={X(Math.max(0, lo))} y1={196} y2={264} stroke="var(--viz-axis)" strokeDasharray="3 3" />
          <line x1={X(Math.min(maxX, hi))} x2={X(Math.min(maxX, hi))} y1={196} y2={264} stroke="var(--viz-axis)" strokeDasharray="3 3" />
          <line x1={X(pick)} x2={X(pick)} y1={20} y2={276} stroke="var(--viz-3)" strokeWidth="2" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--primary)" label="Box = middle 50% (Q1 to Q3)" />
        <Swatch color="var(--danger)" label="Median" />
        <Swatch color="var(--viz-axis)" label="Outlier fences Q1 − 1.5·IQR, Q3 + 1.5·IQR" dashed />
        <Swatch color="var(--viz-3)" label="Your value" />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="sp-bin" label="Histogram bin width" value={bin} min={0.5} max={4} step={0.5} onChange={setBin} format={(v) => `${v} h`} />
        <Slider id="sp-pick" label="Percentile finder: pick a value" value={pick} min={0} max={20} step={0.5} onChange={setPick} format={(v) => `${v} h`} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn variant={extra ? "primary" : "secondary"} onClick={() => setExtra(!extra)}>
          {extra ? "Remove the 18-hour student" : "Add a student who reports 18 hours"}
        </Btn>
      </div>
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        <Stat label="Min" value={f.min} />
        <Stat label="Q1" value={f.q1} />
        <Stat label="Median" value={f.med} tone="accent" />
        <Stat label="Q3" value={f.q3} />
        <Stat label="Max" value={f.max} />
        <Stat label="IQR" value={iqr} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Mean" value={mean(data).toFixed(2)} />
        <Stat label="Upper fence" value={hi.toFixed(2)} />
        <Stat label={`Percentile rank of ${pick} h`} value={`${Math.round(pr)}th`} tone="accent" sub={`${below} below${equal ? `, ${equal} equal` : ""}`} />
      </div>
      <Feedback tone={outliers.length ? "bad" : "info"}>
        {outliers.length
          ? `${outliers.join(", ")} h is beyond the upper fence ${f.q3} + 1.5(${iqr}) = ${hi.toFixed(2)}, so it's flagged as an outlier. The median and IQR barely moved; the mean jumped. Check whether it's a real value or a typo before deleting it.`
          : `No outliers: every value is between ${lo.toFixed(2)} and ${hi.toFixed(2)}. Try a narrow bin width: too narrow and the histogram looks spiky, too wide and the shape disappears.`}
      </Feedback>
    </div>
  )
}

export default function SpreadLab(cfg: WidgetConfigMap["spread-lab"]) {
  const [tab, setTab] = useState<"deviation" | "boxplot">(cfg.startTab ?? "deviation")
  return (
    <div className="space-y-4">
      <Segmented
        label="Spread lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "deviation", label: "Standard deviation" },
          { value: "boxplot", label: "Histogram & box plot" },
        ]}
      />
      {tab === "deviation" ? <Deviation /> : <BoxPlot />}
    </div>
  )
}
