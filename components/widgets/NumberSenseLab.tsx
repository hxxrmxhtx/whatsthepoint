"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

/* ---------------- Viral order-of-operations puzzles ---------------- */

const PUZZLES = [
  {
    id: "viral",
    expr: "6 ÷ 2(1 + 2)",
    ways: [
      { name: "BEDMAS: brackets, then × and ÷ left to right", steps: ["6 ÷ 2 × 3", "3 × 3", "9"], answer: 9, correct: true },
      { name: "Treat 2(1 + 2) as one block first", steps: ["6 ÷ (2 × 3)", "6 ÷ 6", "1"], answer: 1, correct: false },
    ],
    note: "Under the convention taught in Ontario (and used by most calculators and spreadsheets), × and ÷ have equal rank and go left to right, giving 9. The real lesson: the expression is badly written. A clear writer would use 6 ÷ (2(1 + 2)) or (6 ÷ 2)(1 + 2).",
  },
  {
    id: "subtract",
    expr: "8 − 3 + 2",
    ways: [
      { name: "Left to right", steps: ["5 + 2", "7"], answer: 7, correct: true },
      { name: "Addition before subtraction (a common myth)", steps: ["8 − 5", "3"], answer: 3, correct: false },
    ],
    note: "The “A before S” in BEDMAS doesn't mean addition first. Addition and subtraction have equal rank and go left to right, so 8 − 3 + 2 = 7.",
  },
  {
    id: "power",
    expr: "2 + 3 × 4²",
    ways: [
      { name: "Exponent, then ×, then +", steps: ["2 + 3 × 16", "2 + 48", "50"], answer: 50, correct: true },
      { name: "Straight left to right", steps: ["5 × 4²", "20²", "400"], answer: 400, correct: false },
    ],
    note: "Exponents bind tightest, then multiplication, then addition. Typing =2+3*4^2 into a spreadsheet also gives 50.",
  },
  {
    id: "negative",
    expr: "−3²",
    ways: [
      { name: "Square first, then apply the negative", steps: ["−(3²)", "−9"], answer: -9, correct: true },
      { name: "Square the negative number", steps: ["(−3)²", "9"], answer: 9, correct: false },
    ],
    note: "The exponent applies only to the 3, so −3² = −9. To square −3 you must write (−3)² = 9. This matters in formulas like y = −x²: the parabola opens down.",
  },
]

function Bedmas() {
  const [pid, setPid] = useState(PUZZLES[0].id)
  const [pick, setPick] = useState<number | null>(null)
  const p = PUZZLES.find((x) => x.id === pid)!
  const choose = (id: string) => {
    setPid(id)
    setPick(null)
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        These expressions go viral because people get different answers. Pick the answer you think is right, then see each interpretation step by step.
      </p>
      <Segmented label="Puzzle" value={pid} onChange={choose} options={PUZZLES.map((x) => ({ value: x.id, label: x.expr }))} />
      <div className="rounded-xl border border-border bg-viz-surface p-6 text-center font-mono text-4xl font-bold text-foreground">{p.expr} = ?</div>
      <div className="flex flex-wrap gap-2">
        {p.ways.map((w, i) => (
          <Btn key={i} variant={pick === i ? "primary" : "secondary"} onClick={() => setPick(i)}>
            {w.answer}
          </Btn>
        ))}
      </div>
      {pick !== null && (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            {p.ways.map((w, i) => (
              <div key={i} className={cn("rounded-xl border p-3", w.correct ? "border-success/50 bg-success/10" : "border-danger/40 bg-danger/5")}>
                <p className="text-sm font-semibold text-foreground">{w.name}</p>
                <ol className="mt-2 space-y-1 font-mono text-sm text-foreground">
                  {w.steps.map((s, k) => (
                    <li key={k}>
                      {k === 0 ? "" : "= "}
                      {s}
                    </li>
                  ))}
                </ol>
                <p className={cn("mt-2 text-xs font-bold", w.correct ? "text-success" : "text-danger")}>{w.correct ? "Standard convention" : "Breaks the convention"}</p>
              </div>
            ))}
          </div>
          <Feedback tone={p.ways[pick].correct ? "good" : "bad"}>
            {p.ways[pick].correct ? "Right. " : "Not under the standard rules. "}
            {p.note}
          </Feedback>
        </>
      )}
    </div>
  )
}

/* ---------------- Estimation buzzer ---------------- */

const CLAIMS = [
  { text: "Driving 450 km at 100 km/h takes about 4.5 hours.", ok: true, why: "450 ÷ 100 = 4.5 h. Plausible." },
  { text: "A case of 24 cans of pop, each with 39 g of sugar, contains about 94 kg of sugar.", ok: false, why: "24 × 39 g = 936 g ≈ 0.94 kg. The claim is 100× too big: someone mixed up grams and kilograms." },
  { text: "A 15% tip on a $48 dinner is about $7.20.", ok: true, why: "10% is $4.80 and 5% is $2.40, so 15% = $7.20. Plausible." },
  { text: "Your heart beats about 3 million times a year.", ok: false, why: "About 70 beats/min × 60 × 24 × 365 ≈ 37 million. The claim is off by about 10×." },
  { text: "A stack of one million $20 bills (0.11 mm each) is about 110 m tall.", ok: true, why: "1 000 000 × 0.11 mm = 110 000 mm = 110 m, about a 35-storey building. Plausible." },
  { text: "An Olympic pool (50 m × 25 m × 2 m) holds about 2 500 L of water.", ok: false, why: "50 × 25 × 2 = 2 500 m³, and 1 m³ = 1 000 L, so it holds 2.5 million L. Off by 1000×." },
  { text: "13% HST on a $1 299 laptop is about $169.", ok: true, why: "1 300 × 0.13 = 169. Plausible." },
  { text: "Light from the Sun takes about 8 seconds to reach Earth.", ok: false, why: "150 million km ÷ 300 000 km/s ≈ 500 s, about 8 minutes, not 8 seconds." },
  { text: "Saving $5 a day for a year gives you about $1 800.", ok: true, why: "5 × 365 = $1 825. Plausible." },
  { text: "A 2-hour movie at 24 frames per second has about 17 000 frames.", ok: false, why: "2 × 3 600 × 24 = 172 800 frames. Off by 10×." },
  { text: "Walking 10 000 steps of 0.75 m each covers about 7.5 km.", ok: true, why: "10 000 × 0.75 m = 7 500 m = 7.5 km. Plausible." },
  { text: "Charging a phone at 20 W for 2 hours uses 4 kWh of electricity.", ok: false, why: "20 W × 2 h = 40 Wh = 0.04 kWh. Off by 100×: 4 kWh could run an oven for an hour." },
  { text: "If Canada's 41 million people were spread evenly over 10 provinces, each would have about 410 000 people.", ok: false, why: "41 000 000 ÷ 10 = 4.1 million. Off by 10×." },
]

function Buzzer() {
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<boolean | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0 })
  const c = CLAIMS[i % CLAIMS.length]
  const answer = (v: boolean) => {
    if (ans !== null) return
    setAns(v)
    setScore((s) => ({ right: s.right + (v === c.ok ? 1 : 0), total: s.total + 1 }))
  }
  const next = () => {
    setI((k) => k + 1)
    setAns(null)
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Each claim includes a calculated answer. Don't reach for a calculator: round the numbers and decide fast. Is the answer plausible, or off by a factor of 10 or more?
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Claim {(i % CLAIMS.length) + 1} of {CLAIMS.length}
        </p>
        <p className="mt-2 text-lg font-semibold text-foreground">{c.text}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn variant={ans === true ? "primary" : "secondary"} onClick={() => answer(true)} disabled={ans !== null}>
          Plausible
        </Btn>
        <Btn variant={ans === false ? "primary" : "secondary"} onClick={() => answer(false)} disabled={ans !== null}>
          Way off
        </Btn>
        {ans !== null && <Btn onClick={next}>Next claim</Btn>}
      </div>
      {ans !== null && (
        <Feedback tone={ans === c.ok ? "good" : "bad"}>
          {ans === c.ok ? "Correct. " : "Not this time. "}
          {c.why}
        </Feedback>
      )}
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Answered" value={score.total} />
        <Stat label="Correct" value={score.right} tone="good" />
        <Stat label="Accuracy" value={score.total ? `${Math.round((score.right / score.total) * 100)}%` : "—"} tone="accent" />
      </div>
    </div>
  )
}

/* ---------------- Unit conversion chains ---------------- */

const TASKS = [
  {
    id: "speed",
    label: "km/h → m/s",
    start: { value: 100, min: 10, max: 150, step: 5, unit: "km/h" },
    factors: [
      { top: "1000 m", bottom: "1 km", f: 1000 },
      { top: "1 h", bottom: "3600 s", f: 1 / 3600 },
    ],
    end: "m/s",
    note: "Highway speed in m/s tells you how far a car travels during a 1-second glance at a phone.",
  },
  {
    id: "height",
    label: "inches → cm",
    start: { value: 70, min: 48, max: 84, step: 1, unit: "in" },
    factors: [{ top: "2.54 cm", bottom: "1 in", f: 2.54 }],
    end: "cm",
    note: "5 ft 10 in is 70 in. Exactly 2.54 cm per inch is the legal definition, so this conversion has no rounding error.",
  },
  {
    id: "year",
    label: "years → seconds",
    start: { value: 1, min: 1, max: 80, step: 1, unit: "yr" },
    factors: [
      { top: "365 d", bottom: "1 yr", f: 365 },
      { top: "24 h", bottom: "1 d", f: 24 },
      { top: "60 min", bottom: "1 h", f: 60 },
      { top: "60 s", bottom: "1 min", f: 60 },
    ],
    end: "s",
    note: "One year is about 31.5 million seconds, a handy benchmark for estimating anything per second.",
  },
  {
    id: "fuel",
    label: "L/100 km → litres for a trip",
    start: { value: 8, min: 4, max: 15, step: 0.5, unit: "L/100 km" },
    factors: [{ top: "450 km", bottom: "1 trip", f: 4.5 }],
    end: "L per trip",
    note: "Fuel economy in Canada is quoted per 100 km, so multiplying by 4.5 gives litres for a 450 km trip (Toronto to Ottawa).",
  },
]

function Units() {
  const [tid, setTid] = useState(TASKS[0].id)
  const t = TASKS.find((x) => x.id === tid)!
  const [v, setV] = useState(t.start.value)
  const choose = (id: string) => {
    setTid(id)
    setV(TASKS.find((x) => x.id === id)!.start.value)
  }
  const result = t.factors.reduce((acc, f) => acc * f.f, v)
  const fmt = (x: number) => (Math.abs(x) >= 1000 ? Math.round(x).toLocaleString("en-CA") : Number(x.toFixed(2)).toString())
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Multiply by fractions equal to 1 (like 1000 m over 1 km). Units cancel just like numbers, so if the units come out right, the arithmetic usually is too.
      </p>
      <Segmented label="Conversion" value={tid} onChange={choose} options={TASKS.map((x) => ({ value: x.id, label: x.label }))} />
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-viz-surface p-4 font-mono text-foreground">
        <span className="rounded-lg bg-card px-3 py-2 text-lg font-bold ring-1 ring-border">
          {fmt(v)} {t.start.unit}
        </span>
        {t.factors.map((f, i) => (
          <span key={i} className="flex items-center gap-2">
            <span className="text-xl">×</span>
            <span className="inline-flex flex-col items-center rounded-lg bg-card px-3 py-1 text-sm ring-1 ring-border">
              <span>{f.top}</span>
              <span className="my-0.5 h-px w-full bg-foreground" />
              <span>{f.bottom}</span>
            </span>
          </span>
        ))}
        <span className="text-xl">=</span>
        <span className="rounded-lg bg-primary-soft px-3 py-2 text-lg font-bold text-primary ring-1 ring-primary/40">
          {fmt(result)} {t.end}
        </span>
      </div>
      <Slider id="ns-v" label={`Starting value (${t.start.unit})`} value={v} min={t.start.min} max={t.start.max} step={t.start.step} onChange={setV} />
      <Feedback tone="info">{t.note}</Feedback>
    </div>
  )
}

export default function NumberSenseLab(cfg: WidgetConfigMap["number-sense-lab"]) {
  const [tab, setTab] = useState<"bedmas" | "buzzer" | "units">(cfg.startTab ?? "bedmas")
  return (
    <div className="space-y-4">
      <Segmented
        label="Number sense lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "bedmas", label: "Viral order of operations" },
          { value: "buzzer", label: "Estimation buzzer" },
          { value: "units", label: "Unit-conversion chains" },
        ]}
      />
      {tab === "bedmas" ? <Bedmas /> : tab === "buzzer" ? <Buzzer /> : <Units />}
    </div>
  )
}
