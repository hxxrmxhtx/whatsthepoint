"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Stat } from "./primitives"

export default function LogGuess(cfg: WidgetConfigMap["log-guess"]) {
  const [max, setMax] = useState(cfg.max ?? 1024)
  const [secret, setSecret] = useState(() => 1 + Math.floor(Math.random() * (cfg.max ?? 1024)))
  const [lo, setLo] = useState(1)
  const [hi, setHi] = useState(cfg.max ?? 1024)
  const [guess, setGuess] = useState("")
  const [history, setHistory] = useState<{ g: number; r: "higher" | "lower" | "correct" }[]>([])
  const done = history.some((h) => h.r === "correct")
  const limit = Math.ceil(Math.log2(max))

  const reset = (m = max) => {
    setMax(m)
    setSecret(1 + Math.floor(Math.random() * m))
    setLo(1)
    setHi(m)
    setGuess("")
    setHistory([])
  }
  const play = (g: number) => {
    if (done || !Number.isInteger(g) || g < 1 || g > max) return
    const r = g === secret ? "correct" : g < secret ? "higher" : "lower"
    setHistory((h) => [...h, { g, r }])
    if (r === "higher") setLo(Math.max(lo, g + 1))
    if (r === "lower") setHi(Math.min(hi, g - 1))
    setGuess("")
  }
  const mid = Math.floor((lo + hi) / 2)
  const W = 520

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        I'm thinking of a whole number from 1 to {max.toLocaleString("en-CA")}. After each guess I'll say higher or lower. If you always guess the middle, each guess
        halves what's left, so you'll never need more than <strong className="text-foreground">log₂({max.toLocaleString("en-CA")}) = {Math.log2(max) % 1 ? Math.log2(max).toFixed(2) : Math.log2(max)}</strong> guesses (rounded up).
      </p>
      <Segmented
        label="Range"
        value={String(max)}
        onChange={(v) => reset(Number(v))}
        options={[
          { value: "100", label: "1–100" },
          { value: "1024", label: "1–1024" },
          { value: "1000000", label: "1–1 000 000" },
        ]}
      />
      <div className="rounded-xl border border-border bg-viz-surface p-3">
        <svg viewBox={`0 0 ${W} 54`} className="h-auto w-full" role="img" aria-label={`Possible range ${lo} to ${hi}`}>
          <rect x="10" y="18" width={W - 20} height="16" rx="8" fill="var(--viz-grid)" />
          <rect x={10 + ((lo - 1) / max) * (W - 20)} y="18" width={Math.max(3, ((hi - lo + 1) / max) * (W - 20))} height="16" rx="8" fill="var(--viz-1)" />
          <text x="10" y="50" fontSize="10" fill="var(--viz-axis)">1</text>
          <text x={W - 10} y="50" fontSize="10" textAnchor="end" fill="var(--viz-axis)">{max.toLocaleString("en-CA")}</text>
          <text x={W / 2} y="12" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--foreground)">
            still possible: {lo.toLocaleString("en-CA")} to {hi.toLocaleString("en-CA")} ({(hi - lo + 1).toLocaleString("en-CA")} numbers)
          </text>
        </svg>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-sm font-medium text-foreground">
          Your guess
          <input
            inputMode="numeric"
            value={guess}
            disabled={done}
            onChange={(e) => setGuess(e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => e.key === "Enter" && play(Number(guess))}
            className="mt-1 block h-10 w-36 rounded-lg border border-border bg-card px-3 font-mono text-foreground outline-none focus:border-primary"
          />
        </label>
        <Btn onClick={() => play(Number(guess))} disabled={done}>Guess</Btn>
        <Btn variant="secondary" onClick={() => play(mid)} disabled={done}>Guess the middle ({mid.toLocaleString("en-CA")})</Btn>
        <Btn variant="ghost" onClick={() => reset()}>New number</Btn>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Guesses used" value={history.length} tone={done ? (history.length <= limit ? "good" : "bad") : "default"} />
        <Stat label="Guaranteed maximum" value={limit} sub={`⌈log₂ ${max.toLocaleString("en-CA")}⌉`} />
        <Stat label="Numbers left" value={done ? 1 : (hi - lo + 1).toLocaleString("en-CA")} />
      </div>
      {history.length > 0 && (
        <ol className="flex flex-wrap gap-1.5 font-mono text-sm">
          {history.map((h, i) => (
            <li key={i} className="rounded-md border border-border bg-card px-2 py-1 text-foreground">
              {h.g.toLocaleString("en-CA")} {h.r === "correct" ? "✓" : h.r === "higher" ? "↑" : "↓"}
            </li>
          ))}
        </ol>
      )}
      {done && (
        <Feedback tone={history.length <= limit ? "good" : "info"}>
          Found it in {history.length} guesses. Each middle guess halves the range, so 2^{limit} = {(2 ** limit).toLocaleString("en-CA")} ≥ {max.toLocaleString("en-CA")} numbers can always be searched in {limit} guesses. That's what a logarithm measures: how many times you can halve (or double) to get there.
        </Feedback>
      )}
    </div>
  )
}
