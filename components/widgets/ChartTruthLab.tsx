"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Feedback, Segmented, Slider, Stat } from "./primitives"

/* ---------------- Tab 1: the truncated y-axis trick ---------------- */

function AxisTrick() {
  const a = 92
  const b = 95
  const [start, setStart] = useState(0)
  const H = 220
  const top = 100
  const hA = ((a - start) / (top - start)) * H
  const hB = ((b - start) / (top - start)) * H
  const looksLike = hB / hA
  const trueRatio = b / a
  const ticks = Array.from({ length: 6 }, (_, k) => start + ((top - start) * k) / 5)

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        An ad says: <strong className="text-foreground">“Brand B: customers LOVE us more!”</strong> Brand A scored 92% satisfaction and Brand B scored 95%. Drag where the
        y-axis starts and watch the same two numbers tell a different story.
      </p>
      <div className="grid gap-4 md:grid-cols-[minmax(0,380px)_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox="0 0 380 280" className="h-auto w-full" role="img" aria-label={`Bar chart with y-axis starting at ${start}%`}>
            {ticks.map((t) => {
              const y = 240 - ((t - start) / (top - start)) * H
              return (
                <g key={t}>
                  <line x1="50" x2="360" y1={y} y2={y} stroke="var(--viz-grid)" />
                  <text x="44" y={y + 4} fontSize="11" textAnchor="end" fill="var(--viz-axis)">
                    {t.toFixed(t % 1 ? 1 : 0)}%
                  </text>
                </g>
              )
            })}
            <rect x="90" y={240 - hA} width="90" height={hA} rx="4" fill="var(--viz-2)" />
            <rect x="230" y={240 - hB} width="90" height={hB} rx="4" fill="var(--viz-1)" />
            <text x="135" y="260" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">Brand A · 92%</text>
            <text x="275" y="260" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">Brand B · 95%</text>
            <line x1="50" x2="50" y1="20" y2="240" stroke="var(--viz-axis)" strokeWidth="1.25" />
            <line x1="50" x2="360" y1="240" y2="240" stroke="var(--viz-axis)" strokeWidth="1.25" />
            {start > 0 && (
              <text x="56" y="236" fontSize="10" fill="var(--danger)" fontWeight="700">
                axis starts at {start}%, not 0!
              </text>
            )}
          </svg>
        </div>
        <div className="space-y-4">
          <Slider id="axis-start" label="Y-axis starts at" value={start} min={0} max={90} step={1} onChange={setStart} format={(v) => `${v}%`} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="B's bar looks" value={`${looksLike.toFixed(1)}× taller`} tone={looksLike > 1.5 ? "bad" : "default"} />
            <Stat label="Real difference" value={`${trueRatio.toFixed(2)}×`} tone="good" sub="95 ÷ 92" />
          </div>
          <Feedback tone={start === 0 ? "good" : looksLike > 1.5 ? "bad" : "info"}>
            {start === 0
              ? "Honest chart: with the axis at 0, bar heights are proportional to the values. B is only about 3% higher."
              : `With the axis cut at ${start}%, Brand B's bar is ${looksLike.toFixed(1)}× taller even though 95% is only ${((trueRatio - 1) * 100).toFixed(1)}% more than 92%.`}
          </Feedback>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Tab 2: pick the right chart ---------------- */

type ChartType = "bar" | "circle" | "line" | "histogram" | "scatter"
const TYPES: { value: ChartType; label: string }[] = [
  { value: "bar", label: "Bar graph" },
  { value: "circle", label: "Circle graph" },
  { value: "line", label: "Line graph" },
  { value: "histogram", label: "Histogram" },
  { value: "scatter", label: "Scatter plot" },
]

interface DataSet {
  key: string
  title: string
  describe: string
  best: ChartType[]
  why: string
  wrong: Partial<Record<ChartType, string>>
}

const SETS: DataSet[] = [
  {
    key: "commute",
    title: "How 30 students get to school",
    describe: "Bus 12 · Walk 8 · Car 6 · Bike 4",
    best: ["bar", "circle"],
    why: "Categories that make up one whole (30 students): a circle graph shows each share of the whole, and a bar graph compares the categories.",
    wrong: {
      line: "A line implies something changes continuously from Bus to Walk to Car. These are separate categories with no order.",
      histogram: "Histograms are for numeric data grouped into intervals (like heights 150–155 cm). “Bus” is not a number.",
      scatter: "A scatter plot needs two numeric variables for each person. Here there is only one category per student.",
    },
  },
  {
    key: "temps",
    title: "Toronto average temperature by month",
    describe: "Jan −5.5 · Feb −4.5 · Mar 0.0 · Apr 7.1 · May 13.1 · Jun 18.6 · Jul 21.5 · Aug 20.6 · Sep 16.6 · Oct 9.9 · Nov 3.9 · Dec −1.9 (°C, approx.)",
    best: ["line"],
    why: "A value measured over time: a line graph shows the trend, so you see the rise to July and the drop into winter.",
    wrong: {
      circle: "Circle graphs show parts of a whole. Monthly temperatures don't add up to anything meaningful, and they can be negative.",
      histogram: "A histogram counts how many values fall in each interval. You'd lose the month order, which is the whole story.",
      scatter: "It could work, but connecting the points in time order (a line graph) makes the seasonal pattern much clearer.",
      bar: "A bar graph works, but a line graph shows the trend over time more clearly. Temperature changes continuously between months.",
    },
  },
  {
    key: "heights",
    title: "Heights of 30 Grade 9 students",
    describe: "30 measurements from 148 cm to 186 cm",
    best: ["histogram"],
    why: "One continuous numeric variable: a histogram groups heights into intervals (150–155, 155–160…) and shows the shape of the distribution.",
    wrong: {
      bar: "A bar per student (30 bars) is unreadable. Group the continuous values into intervals: that's a histogram.",
      circle: "Heights aren't parts of a whole. 30 slices of a pie would tell you nothing.",
      line: "There's no time order between students, so connecting them with a line is meaningless.",
      scatter: "A scatter plot needs a second variable (like arm span) for each student.",
    },
  },
  {
    key: "sleep",
    title: "Hours of sleep vs test mark (25 students)",
    describe: "Each student has two numbers: hours slept and mark (%)",
    best: ["scatter"],
    why: "Two numeric variables per person: a scatter plot shows whether they're related, and you can draw a line of best fit.",
    wrong: {
      bar: "Bars can't show the relationship between two numbers for the same person.",
      circle: "Nothing here is a part of a whole.",
      line: "Joining students in a line implies an order that doesn't exist. Plot the points and look for a trend instead.",
      histogram: "A histogram shows one variable. You'd lose the connection between sleep and mark.",
    },
  },
]

function ChartPicker() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<ChartType | null>(null)
  const [score, setScore] = useState<Record<string, boolean>>({})
  const d = SETS[i]
  const correct = pick ? d.best.includes(pick) : null

  const choose = (t: ChartType) => {
    setPick(t)
    setScore((s) => (d.key in s ? s : { ...s, [d.key]: d.best.includes(t) }))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">
          Dataset {i + 1} of {SETS.length}
        </p>
        <p className="text-sm text-muted-foreground">
          First-try score: {Object.values(score).filter(Boolean).length}/{Object.keys(score).length}
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card p-4">
        <p className="text-lg font-bold text-card-foreground">{d.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{d.describe}</p>
      </div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Chart type">
        {TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={pick === t.value}
            onClick={() => choose(t.value)}
            className={cn(
              "rounded-lg border px-3 py-2 text-sm font-semibold transition-colors",
              pick === t.value
                ? d.best.includes(t.value)
                  ? "border-success bg-success/10 text-success"
                  : "border-danger bg-danger/10 text-danger"
                : "border-border bg-card text-foreground hover:bg-muted",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {pick && (
        <Feedback tone={correct ? "good" : "bad"}>
          {correct ? `Yes. ${d.why}` : `${d.wrong[pick] ?? "Not the best choice."} Try again.`}
        </Feedback>
      )}
      <div className="flex gap-2">
        <button
          type="button"
          disabled={i === 0}
          onClick={() => { setI(i - 1); setPick(null) }}
          className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted disabled:opacity-40"
        >
          ← Previous
        </button>
        <button
          type="button"
          disabled={i === SETS.length - 1}
          onClick={() => { setI(i + 1); setPick(null) }}
          className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-40"
        >
          Next dataset →
        </button>
      </div>
    </div>
  )
}

export default function ChartTruthLab(cfg: WidgetConfigMap["chart-truth-lab"]) {
  const [tab, setTab] = useState<"axis" | "type">(cfg.startTab ?? "axis")
  return (
    <div className="space-y-4">
      <Segmented
        label="Lab mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "axis", label: "Misleading axis" },
          { value: "type", label: "Pick the right chart" },
        ]}
      />
      {tab === "axis" ? <AxisTrick /> : <ChartPicker />}
    </div>
  )
}
