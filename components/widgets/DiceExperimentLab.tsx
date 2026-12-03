"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Stat } from "./primitives"

const FAIR = [1, 1, 1, 1, 1, 1].map((x) => x / 6)
const LOADED = [0.15, 0.15, 0.15, 0.15, 0.15, 0.25]

function rollWith(p: number[]) {
  let r = Math.random()
  for (let i = 0; i < p.length; i++) {
    r -= p[i]
    if (r <= 0) return i
  }
  return p.length - 1
}

/** Relative-frequency bars with a theoretical marker per bar. */
function FreqBars({ labels, counts, theory, yMax }: { labels: string[]; counts: number[]; theory: number[]; yMax: number }) {
  const total = counts.reduce((a, b) => a + b, 0)
  const W = 560
  const H = 240
  const L = 44
  const B = 30
  const bw = (W - L - 10) / labels.length
  const y = (v: number) => H - B - (v / yMax) * (H - B - 12)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Experimental relative frequency compared with theoretical probability">
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <g key={f}>
          <line x1={L} x2={W - 10} y1={y(f * yMax)} y2={y(f * yMax)} stroke="var(--viz-grid)" />
          <text x={L - 6} y={y(f * yMax) + 4} fontSize="10" textAnchor="end" fill="var(--viz-axis)">
            {Math.round(f * yMax * 100)}%
          </text>
        </g>
      ))}
      {labels.map((lab, i) => {
        const f = total ? counts[i] / total : 0
        const x0 = L + i * bw
        return (
          <g key={lab}>
            <rect x={x0 + bw * 0.18} y={y(f)} width={bw * 0.64} height={H - B - y(f)} rx="3" fill="var(--viz-1)" opacity={0.85} />
            <line x1={x0 + bw * 0.08} x2={x0 + bw * 0.92} y1={y(theory[i])} y2={y(theory[i])} stroke="var(--viz-2)" strokeWidth="3" strokeDasharray="6 3" />
            <text x={x0 + bw / 2} y={H - B + 16} fontSize="12" fontWeight="700" textAnchor="middle" fill="var(--foreground)">
              {lab}
            </text>
          </g>
        )
      })}
      <line x1={L} x2={W - 10} y1={H - B} y2={H - B} stroke="var(--viz-axis)" strokeWidth="1.25" />
    </svg>
  )
}

function Mystery() {
  const [loaded, setLoaded] = useState(() => Math.random() < 0.5)
  const [counts, setCounts] = useState([0, 0, 0, 0, 0, 0])
  const [guess, setGuess] = useState<"fair" | "loaded" | null>(null)
  const total = counts.reduce((a, b) => a + b, 0)

  const roll = (n: number) => {
    const p = loaded ? LOADED : FAIR
    const c = [...counts]
    for (let k = 0; k < n; k++) c[rollWith(p)]++
    setCounts(c)
  }
  const reset = () => {
    setLoaded(Math.random() < 0.5)
    setCounts([0, 0, 0, 0, 0, 0])
    setGuess(null)
  }
  const sixPct = total ? (counts[5] / total) * 100 : 0
  const chi = total ? counts.reduce((a, c) => a + (c - total / 6) ** 2 / (total / 6), 0) : 0

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        This die might be fair, or it might be loaded so that 6 comes up more often. Roll it as many times as you like, then make your call. The orange dashes show the
        theoretical probability for a fair die (⅙ ≈ 16.7%).
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <FreqBars labels={["1", "2", "3", "4", "5", "6"]} counts={counts} theory={FAIR} yMax={total && total < 20 ? 1 : 0.4} />
      </div>
      <div className="flex flex-wrap gap-2">
        {[1, 10, 100, 1000].map((n) => (
          <Btn key={n} onClick={() => roll(n)} variant={n === 1 ? "secondary" : "primary"}>
            Roll {n}×
          </Btn>
        ))}
        <Btn variant="ghost" onClick={reset}>
          New mystery die
        </Btn>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Total rolls" value={total.toLocaleString("en-CA")} />
        <Stat label="Sixes" value={counts[5].toLocaleString("en-CA")} />
        <Stat label="Experimental P(6)" value={total ? `${sixPct.toFixed(1)}%` : "—"} tone="accent" sub="fair die: 16.7%" />
      </div>
      {total > 0 && (
        <div className="overflow-x-auto rounded-xl border border-border bg-card p-3">
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Chi-square check (expected {(total / 6).toFixed(1)} per face if fair)</p>
          <table className="w-full text-sm">
            <tbody className="font-mono tabular-nums">
              <tr>
                <th className="pr-2 text-left text-xs font-semibold text-muted-foreground">Face</th>
                {counts.map((_, i) => (
                  <td key={i} className="text-right text-foreground">{i + 1}</td>
                ))}
              </tr>
              <tr className="border-t border-border">
                <th className="pr-2 text-left text-xs font-semibold text-muted-foreground">Observed</th>
                {counts.map((c, i) => (
                  <td key={i} className="text-right text-foreground">{c}</td>
                ))}
              </tr>
            </tbody>
          </table>
          <p className="mt-2 text-sm text-foreground">
            χ² = Σ (O − E)² ÷ E = <strong className="font-mono">{chi.toFixed(2)}</strong> with 5 degrees of freedom.{" "}
            {total < 30
              ? "Roll at least 30 times (5+ expected per face) before trusting the test."
              : chi > 11.07
                ? "That's above the 5% critical value 11.07: strong evidence the die is not fair."
                : "That's below the 5% critical value 11.07: not enough evidence to call the die unfair."}
          </p>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-foreground">Your verdict:</span>
        <Btn variant="secondary" onClick={() => setGuess("fair")} disabled={!total}>
          It's fair
        </Btn>
        <Btn variant="secondary" onClick={() => setGuess("loaded")} disabled={!total}>
          It's loaded
        </Btn>
      </div>
      {guess && (
        <Feedback tone={(guess === "loaded") === loaded ? "good" : "bad"}>
          {(guess === "loaded") === loaded ? "Correct! " : "Not this time. "}
          The die was {loaded ? "loaded (P(6) = 25%)" : "fair (every face ⅙)"}.{" "}
          {total < 100
            ? `With only ${total} rolls, random wobble is big. Experimental results need many trials to settle near the true probability.`
            : `After ${total} rolls the experimental probability usually settles close to the true value. That's the law of large numbers.`}
        </Feedback>
      )}
    </div>
  )
}

const SUM_THEORY = Array.from({ length: 11 }, (_, i) => (6 - Math.abs(i + 2 - 7)) / 36)

function Sums() {
  const [counts, setCounts] = useState(Array(11).fill(0) as number[])
  const total = counts.reduce((a, b) => a + b, 0)
  const roll = (n: number) => {
    const c = [...counts]
    for (let k = 0; k < n; k++) {
      const s = Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 2
      c[s - 2]++
    }
    setCounts(c)
  }
  const seven = total ? (counts[5] / total) * 100 : 0
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Roll two dice and add them. Theory says 7 is the most likely sum (6 of the 36 outcomes) and 2 or 12 the least likely (1 of 36). Does the experiment agree?
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <FreqBars labels={["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]} counts={counts} theory={SUM_THEORY} yMax={total && total < 20 ? 1 : 0.25} />
      </div>
      <div className="flex flex-wrap gap-2">
        {[1, 10, 100, 1000].map((n) => (
          <Btn key={n} onClick={() => roll(n)} variant={n === 1 ? "secondary" : "primary"}>
            Roll {n}×
          </Btn>
        ))}
        <Btn variant="ghost" onClick={() => setCounts(Array(11).fill(0))}>
          Reset
        </Btn>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Total rolls" value={total.toLocaleString("en-CA")} />
        <Stat label="Experimental P(7)" value={total ? `${seven.toFixed(1)}%` : "—"} tone="accent" />
        <Stat label="Theoretical P(7)" value="16.7%" sub="6 ÷ 36" tone="good" />
      </div>
    </div>
  )
}

export default function DiceExperimentLab(cfg: WidgetConfigMap["dice-experiment-lab"]) {
  const [tab, setTab] = useState<"mystery" | "sums">(cfg.startTab ?? "mystery")
  return (
    <div className="space-y-4">
      <Segmented
        label="Experiment"
        value={tab}
        onChange={setTab}
        options={[
          { value: "mystery", label: "Loaded-die inspector" },
          { value: "sums", label: "Two-dice sums" },
        ]}
      />
      {tab === "mystery" ? <Mystery /> : <Sums />}
    </div>
  )
}
