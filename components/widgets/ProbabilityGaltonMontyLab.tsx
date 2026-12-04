"use client"

import { DoorClosed, DoorOpen, Gift, KeyRound, Shuffle } from "lucide-react"
import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn, fmtNum } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

type Tab = NonNullable<WidgetConfigMap["probability-lab"]["startTab"]>

/* ================================================================== */
/*  Monty Hall                                                         */
/* ================================================================== */
type Phase = "pick" | "decide" | "done"

function MontyHall() {
  const [prize, setPrize] = useState(() => Math.floor(Math.random() * 3))
  const [pick, setPick] = useState<number | null>(null)
  const [opened, setOpened] = useState<number | null>(null)
  const [final, setFinal] = useState<number | null>(null)
  const [phase, setPhase] = useState<Phase>("pick")
  const [manual, setManual] = useState({ stayW: 0, stayN: 0, switchW: 0, switchN: 0 })
  const [sim, setSim] = useState<{ n: number; stayWins: number; switchWins: number; trace: { n: number; stay: number; sw: number }[] } | null>(null)

  const choose = (d: number) => {
    if (phase !== "pick") return
    setPick(d)
    const goats = [0, 1, 2].filter((x) => x !== d && x !== prize)
    setOpened(goats[Math.floor(Math.random() * goats.length)])
    setPhase("decide")
  }
  const decide = (switchIt: boolean) => {
    if (pick === null || opened === null) return
    const f = switchIt ? [0, 1, 2].find((x) => x !== pick && x !== opened)! : pick
    setFinal(f)
    setPhase("done")
    const win = f === prize
    setManual((m) =>
      switchIt ? { ...m, switchN: m.switchN + 1, switchW: m.switchW + (win ? 1 : 0) } : { ...m, stayN: m.stayN + 1, stayW: m.stayW + (win ? 1 : 0) },
    )
  }
  const again = () => {
    setPrize(Math.floor(Math.random() * 3))
    setPick(null)
    setOpened(null)
    setFinal(null)
    setPhase("pick")
  }
  const runSim = (n: number) => {
    let stayWins = 0
    let switchWins = 0
    const trace: { n: number; stay: number; sw: number }[] = []
    const every = Math.max(1, Math.floor(n / 100))
    for (let i = 1; i <= n; i++) {
      const pz = Math.floor(Math.random() * 3)
      const pk = Math.floor(Math.random() * 3)
      if (pk === pz) stayWins++
      else switchWins++
      if (i % every === 0) trace.push({ n: i, stay: stayWins / i, sw: switchWins / i })
    }
    setSim({ n, stayWins, switchWins, trace })
  }

  const W = 520
  const H = 200
  const m = { l: 40, r: 12, t: 10, b: 26 }
  const sx = (i: number) => m.l + (i / (sim?.n ?? 1)) * (W - m.l - m.r)
  const sy = (p: number) => H - m.b - p * (H - m.t - m.b)

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          A car is behind one door, goats behind the other two. Pick a door. The host, who <em>knows</em> where the car is, opens a goat door. Stay or switch?
        </p>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((d) => {
            const isOpen = d === opened || phase === "done"
            const isPrize = d === prize
            const isPick = d === pick
            const isFinal = d === final
            return (
              <button
                key={d}
                type="button"
                onClick={() => choose(d)}
                disabled={phase !== "pick"}
                aria-label={`Door ${d + 1}`}
                className={cn(
                  "flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-xl border-2 text-sm font-bold transition-colors",
                  !isOpen && "border-border bg-card hover:border-primary",
                  isOpen && isPrize && "border-success bg-success/15",
                  isOpen && !isPrize && "border-border bg-muted",
                  isPick && phase === "decide" && "ring-4 ring-primary/40",
                  isFinal && "ring-4 ring-primary",
                )}
              >
                {isOpen ? (
                  isPrize ? (
                    <Gift className="h-9 w-9 text-success" aria-hidden="true" />
                  ) : (
                    <DoorOpen className="h-9 w-9 text-muted-foreground" aria-hidden="true" />
                  )
                ) : (
                  <DoorClosed className="h-9 w-9 text-foreground" aria-hidden="true" />
                )}
                <span>Door {d + 1}</span>
                <span className="text-xs font-medium text-muted-foreground">{isOpen ? (isPrize ? "CAR" : "goat") : isPick ? "your pick" : ""}</span>
              </button>
            )
          })}
        </div>
        {phase === "decide" && (
          <div className="flex gap-2">
            <Btn variant="secondary" onClick={() => decide(false)} className="flex-1">
              Stay with door {(pick ?? 0) + 1}
            </Btn>
            <Btn onClick={() => decide(true)} className="flex-1">
              Switch doors
            </Btn>
          </div>
        )}
        {phase === "done" && (
          <div className="space-y-2">
            <Feedback tone={final === prize ? "good" : "bad"}>{final === prize ? "You won the car!" : "Goat. Better luck next time."}</Feedback>
            <Btn variant="secondary" onClick={again} className="w-full">
              Play again
            </Btn>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Your stay record" value={`${manual.stayW}/${manual.stayN}`} />
          <Stat label="Your switch record" value={`${manual.switchW}/${manual.switchN}`} />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {[100, 1000, 10000].map((n) => (
            <Btn key={n} variant={n === 1000 ? "primary" : "secondary"} onClick={() => runSim(n)}>
              <Shuffle className="h-4 w-4" aria-hidden="true" /> Simulate {fmtNum(n)}
            </Btn>
          ))}
        </div>
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Running win rate for stay versus switch">
            {[0, 1 / 3, 0.5, 2 / 3, 1].map((p) => (
              <g key={p}>
                <line x1={m.l} x2={W - m.r} y1={sy(p)} y2={sy(p)} stroke="var(--viz-grid)" strokeDasharray={p === 1 / 3 || p === 2 / 3 ? "4 4" : undefined} />
                <text x={m.l - 5} y={sy(p) + 3} textAnchor="end" fontSize="10" fill="var(--viz-axis)">
                  {p === 1 / 3 ? "⅓" : p === 2 / 3 ? "⅔" : p}
                </text>
              </g>
            ))}
            <line x1={m.l} x2={m.l} y1={m.t} y2={H - m.b} stroke="var(--viz-axis)" />
            <line x1={m.l} x2={W - m.r} y1={H - m.b} y2={H - m.b} stroke="var(--viz-axis)" />
            <text x={(W + m.l) / 2} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
              Number of games played
            </text>
            {sim && (
              <>
                <path d={sim.trace.map((p, i) => `${i ? "L" : "M"}${sx(p.n)},${sy(p.sw)}`).join(" ")} stroke="var(--viz-3)" strokeWidth={2.5} fill="none" />
                <path d={sim.trace.map((p, i) => `${i ? "L" : "M"}${sx(p.n)},${sy(p.stay)}`).join(" ")} stroke="var(--viz-2)" strokeWidth={2.5} fill="none" />
              </>
            )}
            {!sim && (
              <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="12" fill="var(--viz-axis)">
                Run a simulation to watch the win rates settle
              </text>
            )}
          </svg>
        </div>
        <div className="flex gap-4 px-1">
          <Swatch color="var(--viz-3)" label="Always switch" />
          <Swatch color="var(--viz-2)" label="Always stay" />
        </div>
        {sim && (
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Switch win rate" value={`${((sim.switchWins / sim.n) * 100).toFixed(1)}%`} tone="good" sub={`${fmtNum(sim.switchWins)} of ${fmtNum(sim.n)}`} />
            <Stat label="Stay win rate" value={`${((sim.stayWins / sim.n) * 100).toFixed(1)}%`} sub={`${fmtNum(sim.stayWins)} of ${fmtNum(sim.n)}`} />
          </div>
        )}
        <p className="text-xs text-muted-foreground">
          Why: staying wins only if your first pick was right, P = 1/3. Switching wins whenever your first pick was wrong, P = 2/3.
        </p>
      </div>
    </div>
  )
}

/* ================================================================== */
/*  Galton board / Plinko                                              */
/* ================================================================== */
const choose = (n: number, k: number) => {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return r
}

function Galton() {
  const [rows, setRows] = useState(10)
  const [bins, setBins] = useState<number[]>(() => Array(11).fill(0))
  const [lastPath, setLastPath] = useState<number[] | null>(null)
  const [showCurve, setShowCurve] = useState(true)
  const total = bins.reduce((a, b) => a + b, 0)

  const setR = (r: number) => {
    setRows(r)
    setBins(Array(r + 1).fill(0))
    setLastPath(null)
  }
  const drop = (n: number) => {
    const next = [...bins]
    let path: number[] = []
    for (let b = 0; b < n; b++) {
      let k = 0
      path = [0]
      for (let r = 0; r < rows; r++) {
        if (Math.random() < 0.5) k++
        path.push(k)
      }
      next[k]++
    }
    setBins(next)
    setLastPath(path)
  }

  const W = 520
  const H = 330
  const pegTop = 18
  const pegH = 140
  const binTop = pegTop + pegH + 14
  const binH = H - binTop - 22
  const colW = (W - 40) / (rows + 1)
  const cx = (r: number, k: number) => W / 2 + (k - r / 2) * colW
  const cy = (r: number) => pegTop + (r / rows) * pegH
  const expected = Array.from({ length: rows + 1 }, (_, k) => choose(rows, k) / 2 ** rows)
  const maxP = Math.max(...expected, ...(total ? bins.map((b) => b / total) : [0]))
  const mu = rows / 2
  const sigma = Math.sqrt(rows) / 2
  const normal = (x: number) => (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-((x - mu) ** 2) / (2 * sigma ** 2))

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,520px)_1fr]">
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Galton board with histogram of landing bins">
          {Array.from({ length: rows }, (_, r) =>
            Array.from({ length: r + 1 }, (_, k) => <circle key={`${r}-${k}`} cx={cx(r, k)} cy={cy(r) + 6} r={2.6} fill="var(--viz-axis)" />),
          )}
          {lastPath && (
            <polyline
              points={lastPath.map((k, r) => `${cx(r, k)},${cy(r)}`).join(" ")}
              fill="none"
              stroke="var(--viz-2)"
              strokeWidth={2}
            />
          )}
          {bins.map((b, k) => {
            const p = total ? b / total : 0
            const h = maxP ? (p / maxP) * binH : 0
            const x = W / 2 + (k - rows / 2) * colW
            return (
              <g key={k}>
                <rect x={x - colW * 0.42} y={binTop + binH - h} width={colW * 0.84} height={h} fill="var(--viz-1)" opacity={0.85} rx={2} />
                <line x1={x - colW * 0.42} x2={x + colW * 0.42} y1={binTop + binH - (expected[k] / maxP) * binH} y2={binTop + binH - (expected[k] / maxP) * binH} stroke="var(--viz-5)" strokeWidth={2.5} />
                <text x={x} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
                  {k}
                </text>
              </g>
            )
          })}
          {showCurve && (
            <path
              d={Array.from({ length: 121 }, (_, i) => {
                const xv = -0.5 + (i / 120) * (rows + 1)
                const y = binTop + binH - (normal(xv) / maxP) * binH
                return `${i ? "L" : "M"}${W / 2 + (xv - rows / 2) * colW},${Math.max(binTop - 4, y)}`
              }).join(" ")}
              fill="none"
              stroke="var(--viz-3)"
              strokeWidth={2.5}
            />
          )}
          <line x1={14} x2={W - 14} y1={binTop + binH} y2={binTop + binH} stroke="var(--viz-axis)" />
        </svg>
      </div>
      <div className="space-y-4">
        <Slider id="g-rows" label="Rows of pegs (n trials)" value={rows} min={3} max={16} step={1} onChange={setR} />
        <div className="flex flex-wrap gap-2">
          <Btn variant="secondary" onClick={() => drop(1)}>Drop 1</Btn>
          <Btn variant="secondary" onClick={() => drop(100)}>Drop 100</Btn>
          <Btn onClick={() => drop(1000)}>Drop 1,000</Btn>
          <Btn variant="ghost" onClick={() => setR(rows)}>Clear</Btn>
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input type="checkbox" checked={showCurve} onChange={(e) => setShowCurve(e.target.checked)} /> Overlay normal curve N(μ = n/2, σ = √n / 2)
        </label>
        <div className="flex flex-wrap gap-4">
          <Swatch color="var(--viz-1)" label="Experimental" />
          <Swatch color="var(--viz-5)" label="Binomial P(X = k)" />
          <Swatch color="var(--viz-3)" label="Normal approx." />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Balls" value={fmtNum(total)} />
          <Stat label="μ = np" value={mu.toFixed(1)} />
          <Stat label="σ = √(npq)" value={sigma.toFixed(2)} />
        </div>
        <p className="text-xs text-muted-foreground">
          Each peg is a 50/50 bounce. Landing in bin k means exactly k "rights" in n bounces: P(X = k) = C(n, k)(½)ⁿ. With many rows the binomial shape becomes the bell curve.
        </p>
      </div>
    </div>
  )
}

/* ================================================================== */
/*  Password permutations                                              */
/* ================================================================== */
const SETS = [
  { key: "lower", label: "a–z", size: 26 },
  { key: "upper", label: "A–Z", size: 26 },
  { key: "digit", label: "0–9", size: 10 },
  { key: "symbol", label: "!@#…", size: 32 },
] as const

const SPEEDS = [
  { value: "online", label: "Online login (100/s)", rate: 100 },
  { value: "laptop", label: "Laptop (1 million/s)", rate: 1e6 },
  { value: "gpu", label: "GPU rig (100 billion/s)", rate: 1e11 },
]

function humanTime(sec: number) {
  if (!Number.isFinite(sec)) return "forever"
  const units: [number, string][] = [
    [3.156e7 * 1e9, "billion years"],
    [3.156e7 * 1e6, "million years"],
    [3.156e7 * 1e3, "thousand years"],
    [3.156e7, "years"],
    [86400, "days"],
    [3600, "hours"],
    [60, "minutes"],
    [1, "seconds"],
  ]
  for (const [s, name] of units) if (sec >= s) return `${fmtNum(sec / s, sec / s < 10 ? 1 : 0)} ${name}`
  return "instantly"
}

function sci(n: number) {
  if (n < 1e6) return fmtNum(n)
  const e = Math.floor(Math.log10(n))
  return `${(n / 10 ** e).toFixed(2)} × 10^${e}`
}

function Password() {
  const [on, setOn] = useState<Record<string, boolean>>({ lower: true, upper: false, digit: true, symbol: false })
  const [len, setLen] = useState(8)
  const [noRepeat, setNoRepeat] = useState(false)
  const [speed, setSpeed] = useState("gpu")
  const pool = SETS.filter((s) => on[s.key]).reduce((a, s) => a + s.size, 0)
  const total = useMemo(() => {
    if (pool === 0) return 0
    if (!noRepeat) return pool ** len
    if (len > pool) return 0
    let p = 1
    for (let i = 0; i < len; i++) p *= pool - i
    return p
  }, [pool, len, noRepeat])
  const rate = SPEEDS.find((s) => s.value === speed)!.rate
  const worst = total / rate
  const strength = worst > 3.156e7 * 100 ? "good" : worst > 86400 * 30 ? "accent" : "bad"

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-4">
        <div>
          <p className="mb-1.5 text-sm font-medium">Character sets allowed</p>
          <div className="flex flex-wrap gap-2">
            {SETS.map((s) => (
              <button
                key={s.key}
                type="button"
                aria-pressed={on[s.key]}
                onClick={() => setOn((o) => ({ ...o, [s.key]: !o[s.key] }))}
                className={cn(
                  "rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold transition-colors",
                  on[s.key] ? "border-primary bg-primary-soft text-primary" : "border-border bg-card text-muted-foreground",
                )}
              >
                {s.label} <span className="text-xs font-normal">({s.size})</span>
              </button>
            ))}
          </div>
        </div>
        <Slider id="pw-len" label="Password length (r)" value={len} min={4} max={20} onChange={setLen} format={(v) => `${v} characters`} />
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input type="checkbox" checked={noRepeat} onChange={(e) => setNoRepeat(e.target.checked)} /> No repeated characters (permutation ₙPᵣ instead of nʳ)
        </label>
        <div>
          <p className="mb-1.5 text-sm font-medium">Attacker speed</p>
          <Segmented label="Attacker speed" value={speed} onChange={setSpeed} options={SPEEDS.map((s) => ({ value: s.value, label: s.label }))} />
        </div>
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Possible passwords</p>
          <p className="mt-1 font-mono text-2xl font-bold text-foreground">{sci(total)}</p>
          <p className="mt-1 font-mono text-sm text-muted-foreground">
            {noRepeat ? `${pool}P${len} = ${pool}!/(${pool} − ${len})!` : `${pool}^${len}`} &nbsp;(n = {pool} characters, r = {len})
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Worst-case crack time" value={humanTime(worst)} tone={strength} />
          <Stat label="Average (half the space)" value={humanTime(worst / 2)} />
        </div>
        <Feedback tone="info">
          <span className="inline-flex items-start gap-1.5">
            <KeyRound className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Adding one character multiplies the total by {pool || "n"}. Adding a new character set only adds to n. Length beats complexity.
          </span>
        </Feedback>
      </div>
    </div>
  )
}

export default function ProbabilityGaltonMontyLab({ startTab = "monty" }: WidgetConfigMap["probability-lab"]) {
  const [tab, setTab] = useState<Tab>(startTab)
  return (
    <div className="space-y-4">
      <Segmented
        label="Probability lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "monty", label: "Monty Hall" },
          { value: "galton", label: "Galton Board" },
          { value: "password", label: "Password Cracker" },
        ]}
      />
      {tab === "monty" && <MontyHall />}
      {tab === "galton" && <Galton />}
      {tab === "password" && <Password />}
    </div>
  )
}
