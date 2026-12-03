"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const isPrime = (n: number) => {
  if (n < 2) return false
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false
  return true
}
const smallestFactor = (n: number) => {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return d
  return n
}
const nCr = (n: number, r: number) => {
  if (r < 0 || r > n) return 0
  let v = 1
  for (let i = 1; i <= r; i++) v = (v * (n - r + i)) / i
  return Math.round(v)
}

/* ---------------- Conjecture tester ---------------- */

interface Claim {
  id: string
  label: string
  claim: string
  start: number
  max: number
  test: (n: number) => { ok: boolean; show: string }
  status: "false" | "true" | "open"
  verdict: string
}

const CLAIMS: Claim[] = [
  {
    id: "euler",
    label: "n² + n + 41",
    claim: "n² + n + 41 is prime for every whole number n.",
    start: 0,
    max: 60,
    test: (n) => {
      const v = n * n + n + 41
      return { ok: isPrime(v), show: isPrime(v) ? `${v} is prime` : `${v} = ${smallestFactor(v)} × ${v / smallestFactor(v)}` }
    },
    status: "false",
    verdict: "It works for n = 0 to 39, forty cases in a row, then fails at n = 40: 40² + 40 + 41 = 1681 = 41 × 41. Lots of examples are not a proof.",
  },
  {
    id: "odd",
    label: "Sum of odd numbers",
    claim: "1 + 3 + 5 + … + (2n − 1) = n² for every n ≥ 1.",
    start: 1,
    max: 60,
    test: (n) => {
      const s = n * n
      return { ok: true, show: `sum of first ${n} odd numbers = ${s} = ${n}²` }
    },
    status: "true",
    verdict: "No counterexample exists, and it can be proved: arrange the odd numbers as L-shaped layers that build an n × n square, or note the sum of an arithmetic series is n(1 + 2n − 1) ÷ 2 = n².",
  },
  {
    id: "mersenne",
    label: "2ⁿ − 1 for prime n",
    claim: "If n is prime, then 2ⁿ − 1 is prime.",
    start: 2,
    max: 31,
    test: (n) => {
      if (!isPrime(n)) return { ok: true, show: `${n} isn't prime, so the claim says nothing` }
      const v = 2 ** n - 1
      const p = isPrime(v)
      return { ok: p, show: p ? `2^${n} − 1 = ${v.toLocaleString("en-CA")} is prime` : `2^${n} − 1 = ${v.toLocaleString("en-CA")} = ${smallestFactor(v)} × ${(v / smallestFactor(v)).toLocaleString("en-CA")}` }
    },
    status: "false",
    verdict: "True for n = 2, 3, 5 and 7, then 2¹¹ − 1 = 2047 = 23 × 89. The primes of this form (Mersenne primes) are rare and precious: the largest known primes are Mersenne primes.",
  },
  {
    id: "circle",
    label: "Circle regions",
    claim: "Joining n points on a circle with every possible chord cuts it into 2ⁿ⁻¹ regions.",
    start: 1,
    max: 12,
    test: (n) => {
      const r = nCr(n, 4) + nCr(n, 2) + 1
      return { ok: r === 2 ** (n - 1), show: `${n} points give ${r} regions; 2^${n - 1} = ${2 ** (n - 1)}` }
    },
    status: "false",
    verdict: "The pattern 1, 2, 4, 8, 16 looks like doubling, but 6 points give 31 regions, not 32. The true formula is C(n, 4) + C(n, 2) + 1.",
  },
  {
    id: "goldbach",
    label: "Goldbach",
    claim: "Every even number greater than 2 is the sum of two primes.",
    start: 4,
    max: 1000,
    test: (n) => {
      if (n % 2) return { ok: true, show: `${n} is odd, so the claim says nothing` }
      for (let p = 2; p <= n / 2; p++) if (isPrime(p) && isPrime(n - p)) return { ok: true, show: `${n} = ${p} + ${n - p}` }
      return { ok: false, show: `${n} has no prime pair` }
    },
    status: "open",
    verdict: "No counterexample has ever been found (computers have checked beyond 4 × 10¹⁸), but no one has proved it either. Goldbach's conjecture has been open since 1742.",
  },
]

function Conjectures() {
  const [cid, setCid] = useState(CLAIMS[0].id)
  const c = CLAIMS.find((x) => x.id === cid)!
  const [n, setN] = useState(c.start)
  const [search, setSearch] = useState<{ found: number | null; checked: number } | null>(null)
  const choose = (id: string) => {
    const nc = CLAIMS.find((x) => x.id === id)!
    setCid(id)
    setN(nc.start)
    setSearch(null)
  }
  const r = c.test(n)
  const hunt = () => {
    for (let k = c.start; k <= c.max; k++) {
      if (!c.test(k).ok) {
        setSearch({ found: k, checked: k - c.start + 1 })
        setN(k)
        return
      }
    }
    setSearch({ found: null, checked: c.max - c.start + 1 })
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A conjecture is a claim that seems true. Test it with examples, hunt for a counterexample, and decide: false, proved, or still unknown?
      </p>
      <Segmented label="Conjecture" value={cid} onChange={choose} options={CLAIMS.map((x) => ({ value: x.id, label: x.label }))} />
      <div className="rounded-xl border border-border bg-viz-surface p-4 text-lg font-semibold text-foreground">{c.claim}</div>
      <Slider id="rz-n" label="Test value n" value={n} min={c.start} max={c.max} onChange={setN} />
      <div className={cn("rounded-xl border px-4 py-3 font-mono text-sm", r.ok ? "border-success/40 bg-success/10 text-success" : "border-danger/40 bg-danger/10 text-danger")}>
        n = {n}: {r.show} {r.ok ? "✓" : "✗ counterexample!"}
      </div>
      <Btn onClick={hunt}>
        Search n = {c.start} to {c.max} for a counterexample
      </Btn>
      {search && (
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Values checked" value={search.checked} />
          <Stat label="First counterexample" value={search.found === null ? "none found" : `n = ${search.found}`} tone={search.found === null ? "good" : "bad"} />
        </div>
      )}
      {search && <Feedback tone={c.status === "false" ? "bad" : c.status === "true" ? "good" : "info"}>{c.verdict}</Feedback>}
    </div>
  )
}

/* ---------------- Be the teacher: find the error ---------------- */

const SOLUTIONS = [
  {
    id: "dist",
    task: "Solve 3(x − 4) = 2x + 5.",
    lines: ["3(x − 4) = 2x + 5", "3x − 4 = 2x + 5", "x − 4 = 5", "x = 9"],
    wrong: 1,
    why: "The 3 must multiply both terms in the bracket: 3(x − 4) = 3x − 12. Correct solution: 3x − 12 = 2x + 5, so x = 17. Check: 3(13) = 39 and 2(17) + 5 = 39 ✓.",
  },
  {
    id: "square",
    task: "Find the area of a square photo with side (x + 5) cm, then evaluate it when x = 3.",
    lines: ["A = (x + 5)²", "A = x² + 25", "When x = 3: A = 9 + 25", "A = 34 cm²"],
    wrong: 1,
    why: "(x + 5)² = x² + 10x + 25. Quick check: with x = 3 the side is 8 cm, so the area must be 64 cm², not 34. Plugging in a number is the fastest error detector.",
  },
  {
    id: "divide",
    task: "Solve x² = 9x.",
    lines: ["x² = 9x", "x²/x = 9x/x   (divide both sides by x)", "x = 9"],
    wrong: 1,
    why: "Dividing by x secretly assumes x ≠ 0, which throws away a solution. Instead: x² − 9x = 0, x(x − 9) = 0, so x = 0 or x = 9.",
  },
  {
    id: "percent",
    task: "A $80 jacket's price rises 25%, then the new price is cut by 25%. What is the final price?",
    lines: ["Increase: 80 × 1.25 = 100", "Decrease: the +25% and −25% cancel out", "Final price = $80"],
    wrong: 1,
    why: "The 25% decrease is taken from $100, not $80: 100 × 0.75 = $75. Percent changes multiply (1.25 × 0.75 = 0.9375); they don't add.",
  },
  {
    id: "pyth",
    task: "A right triangle has legs 6 m and 8 m. Find the hypotenuse.",
    lines: ["c² = a² + b²", "c² = 6² + 8²", "c² = 36 + 64 = 100", "c = 100 ÷ 2 = 50 m"],
    wrong: 3,
    why: "The inverse of squaring is the square root, not halving: c = √100 = 10 m. Reasonableness check: a hypotenuse must be shorter than the sum of the legs (14 m), so 50 m is impossible.",
  },
]

function Marker() {
  const [sid, setSid] = useState(SOLUTIONS[0].id)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState<Record<string, boolean>>({})
  const s = SOLUTIONS.find((x) => x.id === sid)!
  const choose = (id: string) => {
    setSid(id)
    setPick(null)
  }
  const click = (i: number) => {
    if (pick !== null) return
    setPick(i)
    setScore((o) => ({ ...o, [s.id]: i === s.wrong }))
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">You're the teacher. Each student solution has exactly one line where it goes wrong. Click that line.</p>
      <Segmented label="Solution" value={sid} onChange={choose} options={SOLUTIONS.map((x, i) => ({ value: x.id, label: `Solution ${i + 1}` }))} />
      <p className="text-sm font-semibold text-foreground">Task: {s.task}</p>
      <ol className="space-y-2">
        {s.lines.map((l, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => click(i)}
              disabled={pick !== null}
              className={cn(
                "w-full rounded-lg border px-3 py-2 text-left font-mono text-sm transition-colors",
                pick === null && "border-border bg-card text-foreground hover:bg-muted",
                pick !== null && i === s.wrong && "border-danger bg-danger/10 text-danger",
                pick !== null && i === pick && i !== s.wrong && "border-primary bg-primary-soft text-primary",
                pick !== null && i !== s.wrong && i !== pick && "border-border bg-card text-muted-foreground",
              )}
            >
              <span className="mr-2 text-xs text-muted-foreground">Line {i + 1}</span>
              {l}
            </button>
          </li>
        ))}
      </ol>
      {pick !== null && (
        <Feedback tone={pick === s.wrong ? "good" : "bad"}>
          {pick === s.wrong ? "You found it. " : `Not that one: the first error is on line ${s.wrong + 1}. `}
          {s.why}
        </Feedback>
      )}
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Solutions marked" value={`${Object.keys(score).length} / ${SOLUTIONS.length}`} />
        <Stat label="Errors found first try" value={Object.values(score).filter(Boolean).length} tone="good" />
      </div>
    </div>
  )
}

export default function ReasoningLab(cfg: WidgetConfigMap["reasoning-lab"]) {
  const [tab, setTab] = useState<"conjecture" | "marker">(cfg.startTab ?? "conjecture")
  return (
    <div className="space-y-4">
      <Segmented
        label="Reasoning lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "conjecture", label: "Conjecture tester" },
          { value: "marker", label: "Be the teacher" },
        ]}
      />
      {tab === "conjecture" ? <Conjectures /> : <Marker />}
    </div>
  )
}
