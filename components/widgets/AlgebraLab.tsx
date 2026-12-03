"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

/* ---------------- Formula rearranger ---------------- */

type Vars = Record<string, number>
interface Target {
  v: string
  steps: string[]
  solve: (x: Vars) => number
}
interface Formula {
  id: string
  label: string
  formula: string
  context: string
  values: Vars
  units: Record<string, string>
  targets: Target[]
}

const FORMULAS: Formula[] = [
  {
    id: "temp",
    label: "°F ↔ °C",
    formula: "F = 1.8C + 32",
    context: "Convert a US weather forecast to Celsius.",
    values: { F: 86, C: 30 },
    units: { F: "°F", C: "°C" },
    targets: [
      { v: "C", steps: ["F = 1.8C + 32", "F − 32 = 1.8C   (subtract 32 from both sides)", "C = (F − 32) ÷ 1.8   (divide both sides by 1.8)"], solve: (x) => (x.F - 32) / 1.8 },
      { v: "F", steps: ["F = 1.8C + 32   (already isolated)"], solve: (x) => 1.8 * x.C + 32 },
    ],
  },
  {
    id: "interest",
    label: "Simple interest",
    formula: "I = Prt",
    context: "How much do you need to invest to earn a target amount of interest?",
    values: { I: 150, P: 2500, r: 0.04, t: 1.5 },
    units: { I: "$", P: "$", r: "per year", t: "years" },
    targets: [
      { v: "P", steps: ["I = Prt", "I ÷ (rt) = P   (divide both sides by rt)", "P = I ÷ (rt)"], solve: (x) => x.I / (x.r * x.t) },
      { v: "r", steps: ["I = Prt", "r = I ÷ (Pt)   (divide both sides by Pt)"], solve: (x) => x.I / (x.P * x.t) },
      { v: "t", steps: ["I = Prt", "t = I ÷ (Pr)   (divide both sides by Pr)"], solve: (x) => x.I / (x.P * x.r) },
    ],
  },
  {
    id: "motion",
    label: "Motion: d = vt + ½at²",
    formula: "d = vt + ½at²",
    context: "Physics: a car speeds up from an initial velocity v with constant acceleration a.",
    values: { d: 100, v: 10, a: 2.5, t: 5.797959 },
    units: { d: "m", v: "m/s", a: "m/s²", t: "s" },
    targets: [
      { v: "v", steps: ["d = vt + ½at²", "d − ½at² = vt   (subtract ½at²)", "v = (d − ½at²) ÷ t   (divide by t)"], solve: (x) => (x.d - 0.5 * x.a * x.t ** 2) / x.t },
      { v: "a", steps: ["d = vt + ½at²", "d − vt = ½at²   (subtract vt)", "2(d − vt) = at²   (multiply by 2)", "a = 2(d − vt) ÷ t²   (divide by t²)"], solve: (x) => (2 * (x.d - x.v * x.t)) / x.t ** 2 },
    ],
  },
  {
    id: "compound",
    label: "Compound interest",
    formula: "A = P(1 + i)ⁿ",
    context: "Finance: an investment P grows at rate i per period for n periods.",
    values: { A: 2000, P: 1000, i: 0.06, n: 11.8957 },
    units: { A: "$", P: "$", i: "per period", n: "periods" },
    targets: [
      { v: "P", steps: ["A = P(1 + i)ⁿ", "P = A ÷ (1 + i)ⁿ   (divide by (1 + i)ⁿ)"], solve: (x) => x.A / (1 + x.i) ** x.n },
      { v: "i", steps: ["A = P(1 + i)ⁿ", "A ÷ P = (1 + i)ⁿ   (divide by P)", "(A ÷ P)^(1/n) = 1 + i   (take the nth root)", "i = (A ÷ P)^(1/n) − 1   (subtract 1)"], solve: (x) => (x.A / x.P) ** (1 / x.n) - 1 },
      { v: "n", steps: ["A = P(1 + i)ⁿ", "A ÷ P = (1 + i)ⁿ   (divide by P)", "log(A ÷ P) = n·log(1 + i)   (take log of both sides)", "n = log(A ÷ P) ÷ log(1 + i)   (divide)"], solve: (x) => Math.log(x.A / x.P) / Math.log(1 + x.i) },
    ],
  },
  {
    id: "cylinder",
    label: "Cylinder volume",
    formula: "V = πr²h",
    context: "Design: how tall must a can of radius r be to hold volume V?",
    values: { V: 355, r: 3.3, h: 10.3769 },
    units: { V: "cm³", r: "cm", h: "cm" },
    targets: [
      { v: "h", steps: ["V = πr²h", "h = V ÷ (πr²)   (divide by πr²)"], solve: (x) => x.V / (Math.PI * x.r ** 2) },
      { v: "r", steps: ["V = πr²h", "V ÷ (πh) = r²   (divide by πh)", "r = √(V ÷ (πh))   (square root, r > 0)"], solve: (x) => Math.sqrt(x.V / (Math.PI * x.h)) },
    ],
  },
]

const nice = (x: number) => (Math.abs(x) < 1 ? x.toFixed(4) : Math.abs(x) < 100 ? x.toFixed(2) : x.toFixed(1))

function Rearrange() {
  const [fid, setFid] = useState(FORMULAS[0].id)
  const f = FORMULAS.find((x) => x.id === fid)!
  const [tv, setTv] = useState(f.targets[0].v)
  const [shown, setShown] = useState(1)
  const t = f.targets.find((x) => x.v === tv) ?? f.targets[0]
  const chooseF = (id: string) => {
    const nf = FORMULAS.find((x) => x.id === id)!
    setFid(id)
    setTv(nf.targets[0].v)
    setShown(1)
  }
  const chooseT = (v: string) => {
    setTv(v)
    setShown(1)
  }
  const others = Object.keys(f.values).filter((k) => k !== t.v)
  const val = t.solve(f.values)
  return (
    <div className="space-y-4">
      <Segmented label="Formula" value={fid} onChange={chooseF} options={FORMULAS.map((x) => ({ value: x.id, label: x.label }))} />
      <p className="text-sm text-muted-foreground">{f.context}</p>
      <div className="rounded-xl border border-border bg-viz-surface p-4 text-center font-mono text-2xl font-bold text-foreground">{f.formula}</div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-foreground">Isolate:</span>
        {f.targets.map((x) => (
          <Btn key={x.v} variant={x.v === t.v ? "primary" : "secondary"} onClick={() => chooseT(x.v)}>
            {x.v}
          </Btn>
        ))}
      </div>
      <ol className="space-y-2">
        {t.steps.slice(0, shown).map((s, i) => (
          <li key={i} className={cn("rounded-lg border px-3 py-2 font-mono text-sm", i === t.steps.length - 1 ? "border-primary/50 bg-primary-soft text-primary" : "border-border bg-card text-foreground")}>
            {s}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setShown((k) => Math.min(t.steps.length, k + 1))} disabled={shown >= t.steps.length}>
          Next inverse step
        </Btn>
        <Btn variant="secondary" onClick={() => setShown(t.steps.length)}>
          Show all
        </Btn>
      </div>
      {shown >= t.steps.length && (
        <Feedback tone="good">
          Check with numbers: using {others.map((k) => `${k} = ${f.values[k]}`).join(", ")}, the rearranged formula gives {t.v} = {nice(val)}
          {f.units[t.v] ? ` (${f.units[t.v]})` : ""}. Substituting that back into {f.formula} balances both sides.
        </Feedback>
      )}
    </div>
  )
}

/* ---------------- Algebra myth buster ---------------- */

const MYTHS: { id: string; claim: string; lhs: (a: number, b: number) => number; rhs: (a: number, b: number) => number; truth: boolean; fix: string }[] = [
  { id: "sq", claim: "(a + b)² = a² + b²", lhs: (a, b) => (a + b) ** 2, rhs: (a, b) => a ** 2 + b ** 2, truth: false, fix: "(a + b)² = a² + 2ab + b². The middle term 2ab is the area of the two rectangles in the square diagram." },
  { id: "root", claim: "√(a² + b²) = a + b", lhs: (a, b) => Math.sqrt(a * a + b * b), rhs: (a, b) => a + b, truth: false, fix: "Square roots don't split over addition. Pythagoras: a 3-4 triangle has hypotenuse √25 = 5, not 7." },
  { id: "cancel", claim: "(a + b) ÷ a = 1 + b", lhs: (a, b) => (a + b) / a, rhs: (_a, b) => 1 + b, truth: false, fix: "(a + b) ÷ a = 1 + b ÷ a. You can only cancel factors, never terms." },
  { id: "frac", claim: "1 ÷ (a + b) = 1/a + 1/b", lhs: (a, b) => 1 / (a + b), rhs: (a, b) => 1 / a + 1 / b, truth: false, fix: "No simpler form exists. Check with a = b = 1: 1/2 is not 2." },
  { id: "neg", claim: "−(a − b) = −a − b", lhs: (a, b) => -(a - b), rhs: (a, b) => -a - b, truth: false, fix: "−(a − b) = −a + b. The negative multiplies every term in the bracket." },
  { id: "prod", claim: "(ab)² = a²b²", lhs: (a, b) => (a * b) ** 2, rhs: (a, b) => a * a * b * b, truth: true, fix: "True: exponents DO distribute over multiplication (but not over addition)." },
  { id: "exp", claim: "2^(a + b) = 2^a × 2^b", lhs: (a, b) => 2 ** (a + b), rhs: (a, b) => 2 ** a * 2 ** b, truth: true, fix: "True: this is the product law of exponents." },
  { id: "log", claim: "log(a + b) = log a + log b", lhs: (a, b) => Math.log10(a + b), rhs: (a, b) => Math.log10(a) + Math.log10(b), truth: false, fix: "log a + log b = log(ab), the product law. Logs turn multiplication into addition, not addition into addition." },
]

function Myths() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const [verdicts, setVerdicts] = useState<Record<string, boolean>>({})
  const fmt = (x: number) => (Number.isFinite(x) ? Number(x.toFixed(4)).toString() : "undefined")
  const right = MYTHS.filter((m) => verdicts[m.id] !== undefined && verdicts[m.id] === m.truth).length
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Each line is something students often write. Plug in numbers: if the two sides ever disagree, the rule is a myth. One counterexample is enough to bust it; agreeing for a
        few numbers doesn't prove it's always true.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="am-a" label="a" value={a} min={1} max={10} onChange={setA} />
        <Slider id="am-b" label="b" value={b} min={1} max={10} onChange={setB} />
      </div>
      <div className="space-y-2">
        {MYTHS.map((m) => {
          const L = m.lhs(a, b)
          const R = m.rhs(a, b)
          const eq = Math.abs(L - R) < 1e-9
          const v = verdicts[m.id]
          return (
            <div key={m.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-base font-bold text-foreground">{m.claim}</span>
                <span className={cn("rounded-full px-2 py-0.5 font-mono text-xs font-bold", eq ? "bg-success/15 text-success" : "bg-danger/15 text-danger")}>
                  {fmt(L)} {eq ? "=" : "≠"} {fmt(R)}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <Btn variant={v === true ? "primary" : "secondary"} onClick={() => setVerdicts((s) => ({ ...s, [m.id]: true }))}>
                  Always true
                </Btn>
                <Btn variant={v === false ? "primary" : "secondary"} onClick={() => setVerdicts((s) => ({ ...s, [m.id]: false }))}>
                  Myth
                </Btn>
              </div>
              {v !== undefined && <p className={cn("mt-2 text-sm", v === m.truth ? "text-success" : "text-danger")}>{(v === m.truth ? "✓ " : "✗ ") + m.fix}</p>}
            </div>
          )
        })}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Judged" value={`${Object.keys(verdicts).length} / ${MYTHS.length}`} />
        <Stat label="Correct" value={right} tone="good" />
      </div>
    </div>
  )
}

export default function AlgebraLab(cfg: WidgetConfigMap["algebra-lab"]) {
  const [tab, setTab] = useState<"rearrange" | "myths">(cfg.startTab ?? "rearrange")
  return (
    <div className="space-y-4">
      <Segmented
        label="Algebra lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "rearrange", label: "Formula rearranger" },
          { value: "myths", label: "Algebra myth buster" },
        ]}
      />
      {tab === "rearrange" ? <Rearrange /> : <Myths />}
    </div>
  )
}
