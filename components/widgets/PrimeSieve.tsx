"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const LIMIT = 120

function isPrime(n: number) {
  if (n < 2) return false
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false
  return true
}

function factorize(n: number): number[] {
  const f: number[] = []
  let m = n
  for (let d = 2; d * d <= m; d++) while (m % d === 0) (f.push(d), (m /= d))
  if (m > 1) f.push(m)
  return f
}
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
const powStr = (fs: number[]) => {
  if (!fs.length) return "1"
  const c = new Map<number, number>()
  fs.forEach((p) => c.set(p, (c.get(p) ?? 0) + 1))
  return [...c].map(([p, e]) => (e > 1 ? `${p}${String(e).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d])}` : `${p}`)).join(" × ")
}

function Sieve() {
  const [crossedBy, setCrossedBy] = useState<Record<number, number>>({})
  const [done, setDone] = useState<number[]>([])
  const [msg, setMsg] = useState<string | null>(null)
  const nextP = useMemo(() => {
    for (let p = 2; p * p <= LIMIT; p++) if (!(p in crossedBy) && !done.includes(p)) return p
    return null
  }, [crossedBy, done])

  const strike = (p: number) => {
    if (p < 2 || p in crossedBy || done.includes(p)) return
    if (!isPrime(p)) {
      const f = factorize(p)[0]
      setMsg(`${p} = ${f} × ${p / f}, so it isn't prime. Cross out the multiples of ${f} first and ${p} will disappear on its own.`)
      return
    }
    setMsg(null)
    const c = { ...crossedBy }
    for (let m = 2 * p; m <= LIMIT; m += p) if (!(m in c)) c[m] = p
    setCrossedBy(c)
    setDone((d) => [...d, p])
  }
  const finished = nextP === null
  const remaining = Array.from({ length: LIMIT - 1 }, (_, i) => i + 2).filter((n) => !(n in crossedBy))
  const palette = ["var(--viz-1)", "var(--viz-2)", "var(--viz-3)", "var(--viz-4)", "var(--viz-5)"]

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Click a number that hasn't been crossed out to cross out all of its multiples. Start with 2. Whatever survives is prime.
        {nextP !== null && <> Next number to try: <strong className="text-foreground">{nextP}</strong>.</>}
      </p>
      <div className="grid grid-cols-10 gap-1 sm:grid-cols-12">
        {Array.from({ length: LIMIT }, (_, i) => i + 1).map((n) => {
          const by = crossedBy[n]
          const isSieved = done.includes(n)
          const showPrime = finished && n >= 2 && !(n in crossedBy)
          return (
            <button
              key={n}
              type="button"
              onClick={() => strike(n)}
              disabled={n < 2 || by !== undefined}
              aria-label={by ? `${n}, crossed out by ${by}` : `${n}`}
              className={cn(
                "relative grid h-9 place-items-center rounded-md border font-mono text-sm font-semibold transition-colors",
                by
                  ? "border-transparent text-muted-foreground line-through opacity-40"
                  : showPrime || isSieved
                    ? "border-success bg-success/15 text-success"
                    : n === 1
                      ? "border-border text-muted-foreground opacity-40"
                      : "border-border bg-card text-foreground hover:border-primary",
              )}
              style={by ? { background: `color-mix(in oklab, ${palette[done.indexOf(by) % palette.length]} 18%, transparent)` } : undefined}
            >
              {n}
            </button>
          )
        })}
      </div>
      {msg && <Feedback tone="bad">{msg}</Feedback>}
      <div className="flex flex-wrap gap-2">
        <Btn variant="secondary" disabled={finished} onClick={() => nextP && strike(nextP)}>
          Do the next step for me
        </Btn>
        <Btn variant="ghost" onClick={() => { setCrossedBy({}); setDone([]); setMsg(null) }}>
          Reset
        </Btn>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Numbers still standing" value={remaining.length} />
        <Stat label="Primes up to 120" value={finished ? remaining.length : "?"} tone={finished ? "good" : "default"} />
      </div>
      {finished && (
        <Feedback tone="good">
          Done after crossing out multiples of {done.join(", ")}. You only need primes up to √120 ≈ 10.95: any composite number ≤ 120 must have a prime factor of 7 or less.
        </Feedback>
      )}
    </div>
  )
}

function Goldbach() {
  const [n, setN] = useState(100)
  const pairs = useMemo(() => {
    const out: [number, number][] = []
    for (let p = 2; p <= n / 2; p++) if (isPrime(p) && isPrime(n - p)) out.push([p, n - p])
    return out
  }, [n])
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        <strong className="text-foreground">Goldbach's conjecture (1742):</strong> every even number greater than 2 is the sum of two primes. Nobody has ever proven it,
        and nobody has found a counterexample. Test it.
      </p>
      <Slider id="gb-n" label="Even number" value={n} min={4} max={1000} step={2} onChange={setN} />
      <Stat label={`Ways to write ${n} as prime + prime`} value={pairs.length} tone="accent" />
      <div className="flex flex-wrap gap-1.5">
        {pairs.slice(0, 40).map(([p, q]) => (
          <span key={p} className="rounded-md border border-border bg-card px-2 py-1 font-mono text-sm text-foreground">
            {p} + {q}
          </span>
        ))}
        {pairs.length > 40 && <span className="px-2 py-1 text-sm text-muted-foreground">…and {pairs.length - 40} more</span>}
      </div>
    </div>
  )
}

function GcfLcm() {
  const [a, setA] = useState(84)
  const [b, setB] = useState(120)
  const g = gcd(a, b)
  const l = (a / g) * b
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Prime factorization is a number's fingerprint. The GCF uses the primes the two numbers <em>share</em>; the LCM uses every prime either one needs.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="gl-a" label="First number" value={a} min={2} max={360} step={1} onChange={setA} />
        <Slider id="gl-b" label="Second number" value={b} min={2} max={360} step={1} onChange={setB} />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Stat label={`${a} =`} value={powStr(factorize(a))} />
        <Stat label={`${b} =`} value={powStr(factorize(b))} />
        <Stat label="GCF (greatest common factor)" value={`${g} = ${powStr(factorize(g))}`} tone="good" />
        <Stat label="LCM (lowest common multiple)" value={`${l} = ${powStr(factorize(l))}`} tone="accent" />
      </div>
      <Feedback tone="info">
        Check: GCF × LCM = {g} × {l} = {g * l}, and {a} × {b} = {a * b}. That's always true for two numbers.
      </Feedback>
    </div>
  )
}

export default function PrimeSieve(cfg: WidgetConfigMap["prime-sieve"]) {
  const [tab, setTab] = useState<"sieve" | "goldbach" | "gcf">(cfg.startTab ?? "sieve")
  return (
    <div className="space-y-4">
      <Segmented
        label="Tool"
        value={tab}
        onChange={setTab}
        options={[
          { value: "sieve", label: "Sieve of Eratosthenes" },
          { value: "goldbach", label: "Goldbach tester" },
          { value: "gcf", label: "GCF & LCM" },
        ]}
      />
      {tab === "sieve" ? <Sieve /> : tab === "goldbach" ? <Goldbach /> : <GcfLcm />}
    </div>
  )
}
