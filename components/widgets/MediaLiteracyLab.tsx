"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

/* ---------------- Headline flaw detector ---------------- */

const FLAWS = [
  "Truncated axis",
  "Biased sample",
  "Correlation ≠ causation",
  "Ignores the base rate",
  "Cherry-picked time window",
  "No control group",
  "Mean hides an outlier",
  "Relative risk, no absolute numbers",
] as const
type Flaw = (typeof FLAWS)[number]

const HEADLINES: { headline: string; detail: string; flaw: Flaw; why: string }[] = [
  {
    headline: "Gas prices SKYROCKET at Station B!",
    detail: "A bar chart shows Station A at $1.52/L and Station B at $1.58/L. The vertical axis runs from $1.50 to $1.60.",
    flaw: "Truncated axis",
    why: "Starting at $1.50 makes a 4% difference look like a bar four times taller. Drawn from $0, the bars are nearly equal.",
  },
  {
    headline: "97% of our customers are satisfied!",
    detail: "The survey was emailed only to customers who renewed their subscription this year.",
    flaw: "Biased sample",
    why: "Unhappy customers had already left, so they were never asked. The sample can't represent all customers.",
  },
  {
    headline: "Coffee drinkers live longer. Pour another cup!",
    detail: "An observational study of 50 000 adults found coffee drinkers had slightly lower death rates.",
    flaw: "Correlation ≠ causation",
    why: "Coffee drinkers may differ in income, health or habits. Without a randomized experiment, coffee can't be credited.",
  },
  {
    headline: "Most crashes happen within 10 km of home. Long trips are safer!",
    detail: "The statistic counts where crashes happened, not how much driving happens there.",
    flaw: "Ignores the base rate",
    why: "Most driving happens near home, so most crashes do too. You'd need crashes per kilometre driven to compare.",
  },
  {
    headline: "Stock up 40%: the best investment of the year!",
    detail: "The chart covers only the last three months. Over the previous year, the same stock fell by 70%.",
    flaw: "Cherry-picked time window",
    why: "Choosing a flattering window hides the bigger picture: up 40% after a 70% fall still leaves it 58% below where it started.",
  },
  {
    headline: "New supplement cures colds: 4 out of 5 users better within a week!",
    detail: "Five people with colds took the supplement. Nobody was given a placebo.",
    flaw: "No control group",
    why: "Most colds clear up within a week anyway. Without a placebo group (and with only 5 people), there's no evidence the supplement did anything.",
  },
  {
    headline: "Average salary at our startup: $150 000!",
    detail: "The CEO earns $1 050 000 and the other nine employees earn $50 000 each.",
    flaw: "Mean hides an outlier",
    why: "The mean is (1 050 000 + 9 × 50 000) ÷ 10 = $150 000, but the median, what a typical employee earns, is $50 000.",
  },
  {
    headline: "Eating this snack DOUBLES your risk of a rare disease!",
    detail: "The risk rose from 1 in 100 000 people to 2 in 100 000 people.",
    flaw: "Relative risk, no absolute numbers",
    why: "“Doubles” is true, but the absolute increase is 1 extra case per 100 000 people: tiny compared with everyday risks.",
  },
]

function Headlines() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<Flaw | null>(null)
  const [score, setScore] = useState<boolean[]>([])
  const h = HEADLINES[i]
  const choose = (f: Flaw) => {
    if (pick) return
    setPick(f)
    setScore((s) => [...s, f === h.flaw])
  }
  const next = () => {
    setI((k) => (k + 1) % HEADLINES.length)
    setPick(null)
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Each headline is built on true numbers, but something about how they're presented is misleading. Name the flaw.</p>
      <div className="rounded-xl border border-border bg-viz-surface p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Headline {i + 1} of {HEADLINES.length}
        </p>
        <p className="mt-2 text-xl font-extrabold text-foreground">“{h.headline}”</p>
        <p className="mt-2 text-sm text-muted-foreground">{h.detail}</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {FLAWS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => choose(f)}
            disabled={!!pick}
            className={cn(
              "rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors",
              !pick && "border-border bg-card text-foreground hover:bg-muted",
              pick && f === h.flaw && "border-success bg-success/10 text-success",
              pick && f === pick && f !== h.flaw && "border-danger bg-danger/10 text-danger",
              pick && f !== h.flaw && f !== pick && "border-border bg-card text-muted-foreground opacity-60",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      {pick && (
        <>
          <Feedback tone={pick === h.flaw ? "good" : "bad"}>
            {pick === h.flaw ? "Spotted it. " : `Not quite: it's “${h.flaw}”. `}
            {h.why}
          </Feedback>
          <Btn onClick={next}>Next headline</Btn>
        </>
      )}
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Headlines checked" value={score.length} />
        <Stat label="Flaws spotted" value={score.filter(Boolean).length} tone="good" />
      </div>
    </div>
  )
}

/* ---------------- Coin-flip "gurus" ---------------- */

function Gurus() {
  const [n, setN] = useState(1000)
  const [years, setYears] = useState(10)
  const [counts, setCounts] = useState<number[] | null>(null)
  const run = () => {
    const c = Array.from({ length: years + 1 }, () => 0)
    for (let g = 0; g < n; g++) {
      let right = 0
      for (let y = 0; y < years; y++) if (Math.random() < 0.5) right++
      c[right]++
    }
    setCounts(c)
  }
  const expectedPerfect = n / 2 ** years
  const perfect = counts ? counts[years] : 0
  const maxC = counts ? Math.max(...counts, 1) : 1
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {n.toLocaleString("en-CA")} “investment gurus” each predict whether the market goes up or down every year by secretly flipping a coin. After {years} years, some will have
        amazing records. Are they skilled?
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="gu-n" label="Number of gurus" value={n} min={100} max={10000} step={100} onChange={(v) => { setN(v); setCounts(null) }} />
        <Slider id="gu-y" label="Years of predictions" value={years} min={5} max={15} onChange={(v) => { setYears(v); setCounts(null) }} />
      </div>
      <Btn onClick={run}>Run the {years} years</Btn>
      {counts && (
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox="0 0 560 220" className="h-auto w-full" role="img" aria-label="Histogram of how many years each guru called correctly">
            {counts.map((c, k) => {
              const w = 500 / (years + 1)
              const h = (c / maxC) * 170
              return (
                <g key={k}>
                  <rect x={30 + k * w + 2} y={190 - h} width={w - 4} height={h} fill={k === years ? "var(--viz-2)" : "var(--viz-1)"} opacity={0.85} rx="2" />
                  <text x={30 + k * w + w / 2} y={205} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
                    {k}
                  </text>
                  {c > 0 && (
                    <text x={30 + k * w + w / 2} y={186 - h} textAnchor="middle" fontSize="9" fill="var(--foreground)">
                      {c}
                    </text>
                  )}
                </g>
              )
            })}
            <text x={280} y={218} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--viz-axis)">
              Years called correctly
            </text>
          </svg>
        </div>
      )}
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Perfect records (this run)" value={counts ? perfect : "—"} tone="accent" />
        <Stat label="Expected by pure luck" value={expectedPerfect.toFixed(2)} sub={`${n} ÷ 2^${years}`} />
        <Stat label="P(one guru is perfect)" value={`1 in ${(2 ** years).toLocaleString("en-CA")}`} />
      </div>
      {counts && (
        <Feedback tone="info">
          {perfect > 0
            ? `${perfect} guru${perfect > 1 ? "s" : ""} called every single year correctly, using a coin. With enough people guessing, someone is guaranteed to look like a genius. That's survivorship bias: we hear about the winners, not the ${(n - perfect).toLocaleString("en-CA")} who weren't perfect.`
            : `No perfect records this time (expected ${expectedPerfect.toFixed(2)}). Increase the number of gurus: with ${(2 ** years).toLocaleString("en-CA")} coin-flippers, you'd expect one perfect record by luck alone.`}
        </Feedback>
      )}
    </div>
  )
}

export default function MediaLiteracyLab(cfg: WidgetConfigMap["media-literacy-lab"]) {
  const [tab, setTab] = useState<"headlines" | "gurus">(cfg.startTab ?? "headlines")
  return (
    <div className="space-y-4">
      <Segmented
        label="Media literacy lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "headlines", label: "Headline flaw detector" },
          { value: "gurus", label: "Coin-flip gurus" },
        ]}
      />
      {tab === "headlines" ? <Headlines /> : <Gurus />}
    </div>
  )
}
