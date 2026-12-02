"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

interface Zero {
  x: number
  m: 1 | 2 | 3
  on: boolean
}

const evalP = (a: number, zs: Zero[]) => (x: number) => zs.reduce((p, z) => (z.on ? p * (x - z.x) ** z.m : p), a)

const fmtN = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1)).replace("-", "−")

function factored(a: number, zs: Zero[]): string {
  const on = zs.filter((z) => z.on)
  const lead = a === 1 ? "" : a === -1 ? "−" : fmtN(a)
  if (!on.length) return `P(x) = ${fmtN(a)}`
  const body = on
    .map((z) => {
      const inner = z.x === 0 ? "x" : z.x > 0 ? `x − ${fmtN(z.x)}` : `x + ${fmtN(-z.x)}`
      const base = z.x === 0 ? "x" : `(${inner})`
      return z.m === 1 ? base : `${base}${z.m === 2 ? "²" : "³"}`
    })
    .join("")
  return `P(x) = ${lead}${body}`
}

function endBehaviour(a: number, deg: number) {
  const right = a > 0 ? "rises" : "falls"
  const left = deg % 2 === 0 ? right : a > 0 ? "falls" : "rises"
  return `${left} left, ${right} right`
}

/** Merge repeated zeros and return sorted distinct roots with total multiplicity. */
function roots(zs: Zero[]) {
  const map = new Map<number, number>()
  for (const z of zs) if (z.on) map.set(z.x, (map.get(z.x) ?? 0) + z.m)
  return [...map.entries()].sort((p, q) => p[0] - q[0])
}

function signChart(a: number, zs: Zero[]) {
  const r = roots(zs)
  const P = evalP(a, zs)
  const cuts = r.map(([x]) => x)
  const tests = cuts.length === 0 ? [0] : [cuts[0] - 1, ...cuts.slice(0, -1).map((c, i) => (c + cuts[i + 1]) / 2), cuts[cuts.length - 1] + 1]
  const labels =
    cuts.length === 0
      ? ["(−∞, ∞)"]
      : tests.map((_, i) => {
          const lo = i === 0 ? "−∞" : fmtN(cuts[i - 1])
          const hi = i === cuts.length ? "∞" : fmtN(cuts[i])
          return `(${lo}, ${hi})`
        })
  return labels.map((lab, i) => ({ lab, pos: P(tests[i]) > 0 }))
}

function Builder({
  a,
  setA,
  zs,
  setZs,
}: {
  a: number
  setA: (v: number) => void
  zs: Zero[]
  setZs: (z: Zero[]) => void
}) {
  const upd = (i: number, patch: Partial<Zero>) => setZs(zs.map((z, j) => (j === i ? { ...z, ...patch } : z)))
  return (
    <div className="space-y-3">
      <Slider id="zb-a" label="Leading coefficient a" value={a} min={-2} max={2} step={0.1} onChange={(v) => setA(Math.abs(v) < 0.05 ? 0.1 : Number(v.toFixed(1)))} format={fmtN} />
      <div className="grid gap-3 md:grid-cols-2">
        {zs.map((z, i) => (
          <div key={i} className={`space-y-2 rounded-xl border border-border p-3 ${z.on ? "bg-card" : "bg-muted opacity-70"}`}>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <input type="checkbox" checked={z.on} onChange={(e) => upd(i, { on: e.target.checked })} className="h-4 w-4 accent-[var(--primary)]" />
              Zero {i + 1}
            </label>
            <Slider id={`zb-x${i}`} label="Location" value={z.x} min={-5} max={5} step={0.5} onChange={(v) => upd(i, { x: v })} format={fmtN} />
            <Segmented
              label={`Multiplicity of zero ${i + 1}`}
              value={String(z.m) as "1" | "2" | "3"}
              onChange={(v) => upd(i, { m: Number(v) as 1 | 2 | 3 })}
              options={[
                { value: "1", label: "×1 cross" },
                { value: "2", label: "×2 bounce" },
                { value: "3", label: "×3 flatten" },
              ]}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function Graph({ P, target, yMax }: { P: (x: number) => number; target?: (x: number) => number; yMax: number }) {
  return (
    <div className="rounded-xl border border-border bg-viz-surface p-2">
      <Plane box={{ xMin: -6, xMax: 6, yMin: -yMax, yMax }} label="Polynomial graph" xLabel="x" yLabel="y">
        {(s) => (
          <>
            {target && <path d={curvePath(target, s)} fill="none" stroke="var(--viz-2)" strokeWidth="3" strokeDasharray="7 5" />}
            <path d={curvePath(P, s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
          </>
        )}
      </Plane>
    </div>
  )
}

/** Pick a y-range that shows the zeros and turning points, not the far-off tails. */
const scaleFor = (f: (x: number) => number, zs: Zero[] = []) => {
  const on = zs.filter((z) => z.on).map((z) => z.x)
  const lo = on.length ? Math.max(-6, Math.min(...on) - 1) : -5.5
  const hi = on.length ? Math.min(6, Math.max(...on) + 1) : 5.5
  let m = 1
  for (let x = lo; x <= hi; x += 0.05) m = Math.max(m, Math.abs(f(x)))
  const c = Math.min(m * 1.15, 400)
  const steps = [5, 10, 20, 25, 50, 100, 150, 200, 300, 400]
  return steps.find((s) => s >= c) ?? 400
}

function SignTable({ a, zs }: { a: number; zs: Zero[] }) {
  const rows = signChart(a, zs)
  const pos = rows.filter((r) => r.pos).map((r) => r.lab)
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto">
        <table className="w-full text-center text-sm">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="px-2 py-1 text-left">Interval</th>
              {rows.map((r) => (
                <th key={r.lab} className="px-2 py-1 font-mono">
                  {r.lab}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-2 py-1 text-left text-xs font-semibold text-muted-foreground">Sign of P(x)</td>
              {rows.map((r) => (
                <td key={r.lab} className={`px-2 py-1 font-mono font-bold ${r.pos ? "text-success" : "text-danger"}`}>
                  {r.pos ? "+" : "−"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <Feedback tone="info">{pos.length ? `P(x) > 0 on ${pos.join(" ∪ ")}.` : "P(x) is never positive."}</Feedback>
    </div>
  )
}

const START: Zero[] = [
  { x: -3, m: 1, on: true },
  { x: 1, m: 2, on: true },
  { x: 4, m: 1, on: true },
  { x: 0, m: 1, on: false },
]

function randomTarget(): { a: number; zs: Zero[] } {
  const n = 2 + Math.floor(Math.random() * 2)
  const used = new Set<number>()
  const zs: Zero[] = []
  while (zs.length < n) {
    const x = Math.floor(Math.random() * 9) - 4
    if (used.has(x)) continue
    used.add(x)
    zs.push({ x, m: (Math.random() < 0.6 ? 1 : 2) as 1 | 2, on: true })
  }
  while (zs.length < 4) zs.push({ x: 0, m: 1, on: false })
  const a = [-1, -0.5, 0.5, 1][Math.floor(Math.random() * 4)]
  return { a, zs }
}

export default function ZeroBuilder(cfg: WidgetConfigMap["zero-builder"]) {
  const [tab, setTab] = useState<"build" | "mystery">(cfg.startTab ?? "build")
  const [a, setA] = useState(cfg.a ?? 0.2)
  const [zs, setZs] = useState<Zero[]>(START)
  const [target, setTarget] = useState(() => ({ a: 1, zs: [{ x: -2, m: 2, on: true }, { x: 3, m: 1, on: true }, { x: 0, m: 1, on: false }, { x: 0, m: 1, on: false }] as Zero[] }))
  const [checked, setChecked] = useState<null | boolean>(null)
  const [score, setScore] = useState(0)

  const P = useMemo(() => evalP(a, zs), [a, zs])
  const T = useMemo(() => evalP(target.a, target.zs), [target])
  const deg = zs.reduce((d, z) => (z.on ? d + z.m : d), 0)
  const tDeg = target.zs.reduce((d, z) => (z.on ? d + z.m : d), 0)
  const yMax = tab === "mystery" ? Math.max(scaleFor(T, target.zs), 10) : scaleFor(P, zs)

  const check = () => {
    const ok = [-4.3, -1.7, 0.6, 2.2, 3.9].every((x) => Math.abs(P(x) - T(x)) < 1e-6 * Math.max(1, Math.abs(T(x))))
    setChecked(ok)
    if (ok) setScore((s) => s + 1)
  }

  return (
    <div className="space-y-4">
      <Segmented
        label="Zero Builder mode"
        value={tab}
        onChange={(v) => {
          setTab(v)
          setChecked(null)
        }}
        options={[
          { value: "build", label: "Build a polynomial" },
          { value: "mystery", label: "Match the mystery graph" },
        ]}
      />
      {tab === "build" ? (
        <p className="text-sm text-muted-foreground">
          Place up to four zeros, choose each multiplicity and the leading coefficient. Watch how the graph crosses, bounces or flattens at each zero and how the degree
          and the sign of a decide the end behaviour.
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          The dashed orange curve is a mystery polynomial of degree {tDeg} with y-intercept {fmtN(T(0))}. Read its zeros and their behaviour, build the same polynomial,
          then press Check. Same zeros but a different a gives a <strong>family</strong> member, not a match.
        </p>
      )}
      <Graph P={P} target={tab === "mystery" ? T : undefined} yMax={yMax} />
      {tab === "mystery" && (
        <div className="flex flex-wrap gap-4">
          <Swatch color="var(--viz-1)" label="Your polynomial" />
          <Swatch color="var(--viz-2)" label="Mystery polynomial" dashed />
        </div>
      )}
      <p className="font-mono text-base font-semibold text-foreground">{factored(a, zs)}</p>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Degree" value={deg} />
        <Stat label="End behaviour" value={<span className="text-sm">{deg === 0 ? "constant" : endBehaviour(a, deg)}</span>} />
        <Stat label="y-intercept P(0)" value={fmtN(Number(P(0).toFixed(2)))} />
        <Stat label="Distinct zeros" value={roots(zs).length} />
      </div>
      <Builder a={a} setA={setA} zs={zs} setZs={setZs} />
      {tab === "build" ? (
        <SignTable a={a} zs={zs} />
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={check}>Check my polynomial</Btn>
            <Btn
              variant="secondary"
              onClick={() => {
                setTarget(randomTarget())
                setChecked(null)
              }}
            >
              New mystery graph
            </Btn>
            <span className="text-sm text-muted-foreground">Matched: {score}</span>
          </div>
          {checked !== null && (
            <Feedback tone={checked ? "good" : "bad"}>
              {checked
                ? `Exact match: ${factored(target.a, target.zs)}.`
                : "Not yet. Check each zero's location and whether the graph crosses (×1), bounces (×2) or flattens (×3), then use the y-intercept to find a."}
            </Feedback>
          )}
        </div>
      )}
    </div>
  )
}
