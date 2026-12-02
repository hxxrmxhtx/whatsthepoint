"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const sup = ["", "", "²", "³", "⁴", "⁵"]
const num = (v: number) => {
  const r = Math.round(v * 1000) / 1000
  return (Number.isInteger(r) ? String(r) : String(r)).replace("-", "−")
}

/** Pretty-print a polynomial from coefficients (highest power first). */
export function polyText(cs: number[], v = "x"): string {
  const n = cs.length - 1
  let out = ""
  cs.forEach((c, i) => {
    const p = n - i
    if (Math.abs(c) < 1e-9) return
    const sign = c < 0 ? " − " : out ? " + " : ""
    const mag = Math.abs(c)
    const coef = mag === 1 && p > 0 ? "" : num(mag)
    out += `${out ? sign : c < 0 ? "−" : ""}${coef}${p > 0 ? v : ""}${p > 1 ? sup[p] : ""}`
  })
  return out || "0"
}

/** Synthetic division by (x − c). Returns the bottom row (quotient coefficients then remainder) and the middle row. */
function synth(cs: number[], c: number) {
  const bottom: number[] = []
  const middle: number[] = []
  cs.forEach((a, i) => {
    const carry = i === 0 ? 0 : bottom[i - 1] * c
    middle.push(carry)
    bottom.push(a + carry)
  })
  return { bottom, middle }
}

const evalP = (cs: number[], x: number) => cs.reduce((acc, a) => acc * x + a, 0)

/** Show a rational number as a fraction when it is one (e.g. 1/3), otherwise as a decimal. */
const fr = (v: number) => {
  for (let q = 1; q <= 12; q++) {
    const p = v * q
    if (Math.abs(p - Math.round(p)) < 1e-9) return q === 1 ? num(Math.round(p)) : `${num(Math.round(p))}/${q}`
  }
  return num(v)
}

function divisor(c: number) {
  return c === 0 ? "x" : c > 0 ? `x − ${num(c)}` : `x + ${num(-c)}`
}

function Divide({ cs, setCs, c0 }: { cs: number[]; setCs: (c: number[]) => void; c0: number }) {
  const [c, setC] = useState(c0)
  const [step, setStep] = useState(0)
  const { bottom, middle } = synth(cs, c)
  const n = cs.length
  const done = step >= n
  const R = bottom[n - 1]
  const Q = bottom.slice(0, -1)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Synthetic division divides by (x − c) using only the coefficients: bring the first one down, multiply by c, add to the next column, repeat. The last number is the
        remainder, and the <strong>remainder theorem</strong> says it equals P(c).
      </p>
      <Coeffs cs={cs} setCs={(v) => { setCs(v); setStep(0) }} />
      <Slider id="dm-c" label={`Divide by ${divisor(c)} (c = ${num(c)})`} value={c} min={-5} max={5} step={1} onChange={(v) => { setC(v); setStep(0) }} format={num} />
      <div className="overflow-x-auto rounded-xl border border-border bg-viz-surface p-3">
        <table className="mx-auto font-mono text-lg">
          <tbody>
            <tr>
              <td className="border-r-2 border-foreground/60 px-3 text-right font-bold text-primary">{num(c)}</td>
              {cs.map((a, i) => (
                <td key={i} className="px-3 text-center">
                  {num(a)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="border-r-2 border-foreground/60 px-3" />
              {middle.map((m, i) => (
                <td key={i} className="border-b-2 border-foreground/60 px-3 text-center text-muted-foreground">
                  {i === 0 ? "" : i < step ? num(m) : "·"}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-3" />
              {bottom.map((b, i) => (
                <td key={i} className={`px-3 text-center font-bold ${i === n - 1 ? "rounded bg-primary-soft text-primary" : "text-foreground"}`}>
                  {i < step ? num(b) : "·"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setStep((s) => Math.min(s + 1, n))} disabled={done}>
          {step === 0 ? "Bring down the first coefficient" : done ? "Done" : "Multiply by c and add"}
        </Btn>
        <Btn variant="secondary" onClick={() => setStep(n)} disabled={done}>
          Show all
        </Btn>
        <Btn variant="ghost" onClick={() => setStep(0)}>
          Reset
        </Btn>
      </div>
      {done && (
        <>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
            <Stat label="Quotient Q(x)" value={<span className="text-base">{polyText(Q)}</span>} />
            <Stat label="Remainder" value={num(R)} tone={Math.abs(R) < 1e-9 ? "good" : "default"} />
            <Stat label={`Check: P(${num(c)})`} value={num(evalP(cs, c))} tone="accent" />
          </div>
          <Feedback tone={Math.abs(R) < 1e-9 ? "good" : "info"}>
            {Math.abs(R) < 1e-9
              ? `Remainder 0, so (${divisor(c)}) is a factor (factor theorem): ${polyText(cs)} = (${divisor(c)})(${polyText(Q)}).`
              : `${polyText(cs)} = (${divisor(c)})(${polyText(Q)}) + ${num(R)}. The remainder equals P(${num(c)}), so (${divisor(c)}) is not a factor.`}
          </Feedback>
        </>
      )}
    </div>
  )
}

const divisors = (k: number) => {
  const m = Math.abs(Math.round(k))
  const out: number[] = []
  for (let i = 1; i <= m; i++) if (m % i === 0) out.push(i)
  return out
}

function Factor({ cs, setCs }: { cs: number[]; setCs: (c: number[]) => void }) {
  const lead = cs[0]
  const constant = cs[cs.length - 1]
  const candidates = useMemo(() => {
    if (constant === 0) return [0]
    const map = new Map<string, number>()
    for (const p of divisors(constant)) for (const q of divisors(lead)) for (const s of [1, -1]) map.set(((s * p) / q).toFixed(6), (s * p) / q)
    return [...map.values()].sort((x, y) => x - y)
  }, [constant, lead])
  const zeros = candidates.filter((x) => Math.abs(evalP(cs, x)) < 1e-7)

  // Divide out rational zeros (with multiplicity) to show the factored form.
  const factored = useMemo(() => {
    let rest = [...cs]
    const fs: string[] = []
    let guard = 0
    for (const z of zeros) {
      while (rest.length > 1 && Math.abs(evalP(rest, z)) < 1e-7 && guard++ < 10) {
        rest = synth(rest, z).bottom.slice(0, -1)
        const frac = Number.isInteger(z) ? divisor(z) : (() => {
          // write (qx − p) for fractional roots
          for (let q = 2; q <= Math.abs(lead); q++) {
            const p = z * q
            if (Math.abs(p - Math.round(p)) < 1e-9) {
              rest = rest.map((v) => v / q)
              const P = Math.round(p)
              return P >= 0 ? `${q}x − ${P}` : `${q}x + ${-P}`
            }
          }
          return divisor(z)
        })()
        fs.push(`(${frac})`)
      }
    }
    const restText = rest.length === 1 ? (rest[0] === 1 ? "" : rest[0] === -1 ? "−" : num(rest[0])) : `(${polyText(rest)})`
    return { text: `${restText}${fs.join("")}`, leftover: rest.length - 1 }
  }, [cs, zeros, lead])

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        The <strong>rational root theorem</strong> says any rational zero p/q has p dividing the constant term and q dividing the leading coefficient. Test each candidate
        with the factor theorem: if P(candidate) = 0, you've found a factor.
      </p>
      <Coeffs cs={cs} setCs={setCs} />
      <div className="flex flex-wrap gap-1.5">
        {candidates.map((x) => {
          const v = evalP(cs, x)
          const hit = Math.abs(v) < 1e-7
          return (
            <span
              key={x}
              className={`rounded-lg border px-2 py-1 font-mono text-xs ${hit ? "border-success/50 bg-success/10 font-bold text-success" : "border-border bg-card text-muted-foreground"}`}
              title={`P(${fr(x)}) = ${fr(v)}`}
            >
              P({fr(x)}) = {fr(v)}
            </span>
          )
        })}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Candidates tested" value={candidates.length} />
        <Stat label="Rational zeros found" value={zeros.length ? zeros.map(fr).join(", ") : "none"} tone={zeros.length ? "good" : "bad"} />
      </div>
      <Feedback tone={zeros.length ? "good" : "info"}>
        {zeros.length
          ? `${polyText(cs)} = ${factored.text}${factored.leftover >= 2 ? ". The remaining factor has no rational zeros; use the quadratic formula on it." : "."}`
          : "No rational zeros: this polynomial can't be factored over the rationals. Its zeros (if any) are irrational or complex."}
      </Feedback>
    </div>
  )
}

function Coeffs({ cs, setCs }: { cs: number[]; setCs: (c: number[]) => void }) {
  const n = cs.length - 1
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-end gap-2">
        {cs.map((a, i) => (
          <label key={i} className="flex flex-col text-xs font-semibold text-muted-foreground">
            {n - i > 0 ? `x${sup[n - i] || ""}` : "constant"}
            <input
              type="number"
              value={a}
              step={1}
              onChange={(e) => {
                const v = Number(e.target.value)
                const next = cs.map((x, j) => (j === i ? (Number.isFinite(v) ? v : 0) : x))
                if (i === 0 && next[0] === 0) next[0] = 1
                setCs(next)
              }}
              className="mt-1 w-16 rounded-lg border border-border bg-card px-2 py-1.5 font-mono text-base text-foreground"
            />
          </label>
        ))}
        <Btn variant="secondary" onClick={() => setCs(n === 3 ? [1, ...cs] : cs.slice(1).map((x, i) => (i === 0 && x === 0 ? 1 : x)))}>
          {n === 3 ? "Make it degree 4" : "Make it degree 3"}
        </Btn>
      </div>
      <p className="font-mono text-base font-semibold text-foreground">P(x) = {polyText(cs)}</p>
    </div>
  )
}

export default function DivisionMachine(cfg: WidgetConfigMap["division-machine"]) {
  const [tab, setTab] = useState<"divide" | "factor">(cfg.startTab ?? "divide")
  const [cs, setCs] = useState<number[]>(cfg.coeffs ?? [1, -2, -5, 6])
  return (
    <div className="space-y-4">
      <Segmented
        label="Division Machine mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "divide", label: "Synthetic division" },
          { value: "factor", label: "Factor finder" },
        ]}
      />
      {tab === "divide" ? <Divide cs={cs} setCs={setCs} c0={cfg.c ?? 3} /> : <Factor cs={cs} setCs={setCs} />}
    </div>
  )
}
