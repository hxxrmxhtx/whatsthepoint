"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

/** Standard normal CDF via the Abramowitz–Stegun erf approximation (error < 2e-7). */
export function phi(z: number) {
  const t = 1 / (1 + (0.3275911 * Math.abs(z)) / Math.SQRT2)
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp((-z * z) / 2)
  return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y)
}
const pdf = (x: number, m: number, s: number) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI))
const pct = (p: number) => `${(p * 100).toFixed(p < 0.001 || p > 0.999 ? 2 : 1)}%`

/* ---------------- Area under the curve ---------------- */

const CONTEXTS = {
  height: { label: "Heights (cm)", mu: 170, sigma: 9, unit: "cm", step: 1 },
  battery: { label: "Phone battery life (h)", mu: 14, sigma: 2, unit: "h", step: 0.1 },
  exam: { label: "Exam marks (%)", mu: 68, sigma: 12, unit: "%", step: 1 },
} as const
type Ctx = keyof typeof CONTEXTS

function Area() {
  const [ctx, setCtx] = useState<Ctx>("height")
  const c = CONTEXTS[ctx]
  const [mu, setMu] = useState<number>(c.mu)
  const [sigma, setSigma] = useState<number>(c.sigma)
  const [a, setA] = useState<number>(c.mu - c.sigma)
  const [b, setB] = useState<number>(c.mu + c.sigma)
  const [bands, setBands] = useState(false)
  const choose = (k: Ctx) => {
    const n = CONTEXTS[k]
    setCtx(k)
    setMu(n.mu)
    setSigma(n.sigma)
    setA(n.mu - n.sigma)
    setB(n.mu + n.sigma)
  }
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  const za = (lo - mu) / sigma
  const zb = (hi - mu) / sigma
  const area = phi(zb) - phi(za)
  const xMin = c.mu - 4.5 * c.sigma
  const xMax = c.mu + 4.5 * c.sigma
  const X = (x: number) => 30 + ((x - xMin) / (xMax - xMin)) * 500
  const peak = pdf(mu, mu, c.sigma * 0.5)
  const Y = (y: number) => 200 - (y / peak) * 170
  const curve: string[] = []
  const shade: string[] = [`${X(Math.max(lo, xMin))},${Y(0)}`]
  for (let i = 0; i <= 300; i++) {
    const x = xMin + ((xMax - xMin) * i) / 300
    curve.push(`${X(x)},${Y(pdf(x, mu, sigma))}`)
    if (x >= lo && x <= hi) shade.push(`${X(x)},${Y(pdf(x, mu, sigma))}`)
  }
  shade.push(`${X(Math.min(hi, xMax))},${Y(0)}`)
  const r = (v: number) => Number(v.toFixed(c.step < 1 ? 1 : 0))
  return (
    <div className="space-y-4">
      <Segmented label="Context" value={ctx} onChange={choose} options={Object.entries(CONTEXTS).map(([k, v]) => ({ value: k as Ctx, label: v.label }))} />
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 230" className="h-auto w-full" role="img" aria-label={`Normal curve with the area between ${lo} and ${hi} shaded`}>
          {bands &&
            [3, 2, 1].map((k) => (
              <rect key={k} x={X(mu - k * sigma)} y={20} width={X(mu + k * sigma) - X(mu - k * sigma)} height={180} fill="var(--viz-4)" opacity={0.1} />
            ))}
          <polygon points={shade.join(" ")} fill="var(--viz-1)" opacity={0.35} />
          <polyline points={curve.join(" ")} fill="none" stroke="var(--viz-1)" strokeWidth="2.5" />
          <line x1={30} x2={530} y1={Y(0)} y2={Y(0)} stroke="var(--viz-axis)" />
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
            const x = mu + k * sigma
            if (x < xMin || x > xMax) return null
            return (
              <g key={k}>
                <line x1={X(x)} x2={X(x)} y1={Y(0)} y2={Y(0) + 5} stroke="var(--viz-axis)" />
                <text x={X(x)} y={Y(0) + 16} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
                  {r(x)}
                </text>
                <text x={X(x)} y={Y(0) + 27} textAnchor="middle" fontSize="9" fill="var(--muted-foreground)">
                  z={k}
                </text>
              </g>
            )
          })}
          <line x1={X(lo)} x2={X(lo)} y1={20} y2={Y(0)} stroke="var(--viz-2)" strokeWidth="2" />
          <line x1={X(hi)} x2={X(hi)} y1={20} y2={Y(0)} stroke="var(--viz-2)" strokeWidth="2" />
          <text x={(X(lo) + X(hi)) / 2} y={16} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">
            {pct(area)}
          </text>
        </svg>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="nl-mu" label="Mean μ" value={mu} min={r(c.mu - 2 * c.sigma)} max={r(c.mu + 2 * c.sigma)} step={c.step} onChange={setMu} format={(v) => `${r(v)} ${c.unit}`} />
        <Slider id="nl-s" label="Standard deviation σ" value={sigma} min={r(c.sigma * 0.5)} max={r(c.sigma * 1.6)} step={c.step} onChange={setSigma} format={(v) => `${r(v)} ${c.unit}`} />
        <Slider id="nl-a" label="Lower bound a" value={a} min={r(xMin)} max={r(xMax)} step={c.step} onChange={setA} format={(v) => `${r(v)} ${c.unit}`} />
        <Slider id="nl-b" label="Upper bound b" value={b} min={r(xMin)} max={r(xMax)} step={c.step} onChange={setB} format={(v) => `${r(v)} ${c.unit}`} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn variant={bands ? "primary" : "secondary"} onClick={() => setBands(!bands)}>
          {bands ? "Hide" : "Show"} 68–95–99.7 bands
        </Btn>
        <Btn variant="secondary" onClick={() => { setA(mu - 2 * sigma); setB(mu + 2 * sigma) }}>
          Set a, b to μ ± 2σ
        </Btn>
        <Btn variant="secondary" onClick={() => { setA(xMin); setB(mu + sigma) }}>
          Everything below μ + σ
        </Btn>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="z for a" value={za.toFixed(2)} sub={`(${r(lo)} − ${r(mu)}) ÷ ${r(sigma)}`} />
        <Stat label="z for b" value={zb.toFixed(2)} sub={`(${r(hi)} − ${r(mu)}) ÷ ${r(sigma)}`} />
        <Stat label={`P(${r(lo)} < X < ${r(hi)})`} value={pct(area)} tone="accent" />
      </div>
      <Feedback tone="info">
        P = Φ({zb.toFixed(2)}) − Φ({za.toFixed(2)}) = {phi(zb).toFixed(4)} − {phi(za).toFixed(4)} = {area.toFixed(4)}. Out of 1000 people, expect about {Math.round(area * 1000)}{" "}
        in this range.
      </Feedback>
    </div>
  )
}

/* ---------------- Compare with z-scores ---------------- */

function Compare() {
  const [x1, setX1] = useState(82)
  const [m1, setM1] = useState(74)
  const [s1, setS1] = useState(5)
  const [x2, setX2] = useState(88)
  const [m2, setM2] = useState(80)
  const [s2, setS2] = useState(10)
  const z1 = (x1 - m1) / s1
  const z2 = (x2 - m2) / s2
  const X = (z: number) => 280 + z * 75
  const Y = (y: number) => 170 - (y / 0.4) * 140
  const curve: string[] = []
  for (let i = 0; i <= 200; i++) {
    const z = -3.6 + (7.2 * i) / 200
    curve.push(`${X(z)},${Y(pdf(z, 0, 1))}`)
  }
  const better = Math.abs(z1 - z2) < 0.005 ? "tie" : z1 > z2 ? "chem" : "eng"
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Maya got {x1}% in Chemistry and {x2}% in English. Which mark is <em>more impressive</em>? Raw marks can't say, because the classes have different means and spreads.
        Convert each to a z-score: how many standard deviations above its own class mean.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 200" className="h-auto w-full" role="img" aria-label="Standard normal curve with both marks placed by z-score">
          <polyline points={curve.join(" ")} fill="none" stroke="var(--viz-axis)" strokeWidth="2" />
          <line x1={10} x2={550} y1={Y(0)} y2={Y(0)} stroke="var(--viz-axis)" />
          {[-3, -2, -1, 0, 1, 2, 3].map((z) => (
            <text key={z} x={X(z)} y={Y(0) + 16} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
              z={z}
            </text>
          ))}
          {[
            { z: z1, c: "var(--viz-1)", t: "Chem" },
            { z: z2, c: "var(--viz-2)", t: "English" },
          ].map((d, i) => {
            const z = Math.max(-3.6, Math.min(3.6, d.z))
            return (
              <g key={i}>
                <line x1={X(z)} x2={X(z)} y1={Y(0)} y2={Y(pdf(z, 0, 1)) - 12 - i * 14} stroke={d.c} strokeWidth="3" />
                <text x={X(z)} y={Y(pdf(z, 0, 1)) - 16 - i * 14} textAnchor="middle" fontSize="11" fontWeight="700" fill={d.c}>
                  {d.t}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-border bg-card p-3">
          <Swatch color="var(--viz-1)" label="Chemistry" />
          <Slider id="nc-x1" label="Maya's mark" value={x1} min={40} max={100} onChange={setX1} format={(v) => `${v}%`} />
          <Slider id="nc-m1" label="Class mean" value={m1} min={50} max={90} onChange={setM1} format={(v) => `${v}%`} />
          <Slider id="nc-s1" label="Class σ" value={s1} min={2} max={15} onChange={setS1} format={(v) => `${v}%`} />
        </div>
        <div className="space-y-3 rounded-xl border border-border bg-card p-3">
          <Swatch color="var(--viz-2)" label="English" />
          <Slider id="nc-x2" label="Maya's mark" value={x2} min={40} max={100} onChange={setX2} format={(v) => `${v}%`} />
          <Slider id="nc-m2" label="Class mean" value={m2} min={50} max={90} onChange={setM2} format={(v) => `${v}%`} />
          <Slider id="nc-s2" label="Class σ" value={s2} min={2} max={15} onChange={setS2} format={(v) => `${v}%`} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Chem z" value={z1.toFixed(2)} tone={better === "chem" ? "good" : "default"} />
        <Stat label="Chem percentile" value={`${Math.round(phi(z1) * 100)}th`} />
        <Stat label="English z" value={z2.toFixed(2)} tone={better === "eng" ? "good" : "default"} />
        <Stat label="English percentile" value={`${Math.round(phi(z2) * 100)}th`} />
      </div>
      <Feedback tone="info">
        {better === "tie"
          ? "Equal z-scores: the two marks are equally impressive relative to their classes."
          : `The ${better === "chem" ? "Chemistry" : "English"} mark is more impressive: z = ${(better === "chem" ? z1 : z2).toFixed(2)} vs ${(better === "chem" ? z2 : z1).toFixed(2)}${
              (better === "chem" ? x1 < x2 : x2 < x1) ? ", even though it's the lower raw mark." : "."
            } ${Math.abs(z1) > 2 || Math.abs(z2) > 2 ? "A |z| above 2 is unusual: fewer than 5% of values are that far from the mean." : ""}`}
      </Feedback>
    </div>
  )
}

/* ---------------- Confidence-interval machine ---------------- */

const ZSTAR = { "90": 1.645, "95": 1.96, "99": 2.576 } as const
type Conf = keyof typeof ZSTAR

function CI() {
  const P = 0.62
  const [n, setN] = useState(400)
  const [conf, setConf] = useState<Conf>("95")
  const [runs, setRuns] = useState<{ ph: number; me: number }[]>([])
  const z = ZSTAR[conf]
  const draw = (k: number) => {
    const out: { ph: number; me: number }[] = []
    for (let j = 0; j < k; j++) {
      let c = 0
      for (let i = 0; i < n; i++) if (Math.random() < P) c++
      const ph = c / n
      out.push({ ph, me: z * Math.sqrt((ph * (1 - ph)) / n) })
    }
    setRuns((r) => [...r, ...out].slice(-100))
  }
  const hit = runs.filter((r) => Math.abs(r.ph - P) <= r.me).length
  const X = (p: number) => 30 + ((p - 0.42) / 0.4) * 500
  const theoryMe = z * Math.sqrt((P * (1 - P)) / n)
  const reset = () => setRuns([])
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A polling firm asks <strong>{n}</strong> random Ontario teens if they have a part-time job. In this simulation the true answer is <strong>62%</strong>, but a real
        pollster never knows that. Each sample gives an interval p̂ ± margin of error. How often does the interval catch the truth?
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="Stack of confidence intervals compared with the true proportion">
          {[0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8].map((t) => (
            <g key={t}>
              <line x1={X(t)} x2={X(t)} y1={10} y2={276} stroke="var(--viz-grid)" />
              <text x={X(t)} y={292} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
                {Math.round(t * 100)}%
              </text>
            </g>
          ))}
          {runs.map((r, i) => {
            const y = 270 - (i % 100) * 2.6
            const ok = Math.abs(r.ph - P) <= r.me
            return (
              <line
                key={i}
                x1={X(Math.max(0.42, r.ph - r.me))}
                x2={X(Math.min(0.82, r.ph + r.me))}
                y1={y}
                y2={y}
                stroke={ok ? "var(--viz-1)" : "var(--danger)"}
                strokeWidth={ok ? 1.6 : 2.4}
              />
            )
          })}
          <line x1={X(P)} x2={X(P)} y1={6} y2={278} stroke="var(--success)" strokeWidth="2.5" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--success)" label="True value 62%" />
        <Swatch color="var(--viz-1)" label="Interval caught it" />
        <Swatch color="var(--danger)" label="Interval missed" />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="ci-n" label="Sample size n" value={n} min={50} max={2000} step={50} onChange={(v) => { setN(v); reset() }} />
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-foreground">Confidence level</p>
          <Segmented label="Confidence level" value={conf} onChange={(v) => { setConf(v); reset() }} options={(Object.keys(ZSTAR) as Conf[]).map((k) => ({ value: k, label: `${k}%` }))} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => draw(1)}>Take 1 sample</Btn>
        <Btn variant="secondary" onClick={() => draw(20)}>Take 20 samples</Btn>
        <Btn variant="secondary" onClick={() => draw(100)}>Take 100 samples</Btn>
        <Btn variant="ghost" onClick={reset}>Clear</Btn>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Last p̂" value={runs.length ? pct(runs[runs.length - 1].ph) : "—"} />
        <Stat label="Margin of error (at p = 0.62)" value={`± ${(theoryMe * 100).toFixed(1)} pts`} sub={`${z} × √(p(1−p)/n)`} />
        <Stat label="Intervals drawn" value={runs.length} />
        <Stat label="Caught the truth" value={runs.length ? pct(hit / runs.length) : "—"} tone="accent" sub={`target ${conf}%`} />
      </div>
      <Feedback tone="info">
        {`A ${conf}% confidence level means the method catches the true value in about ${conf}% of samples, not that any single interval is ${conf}% likely to be right. Quadrupling n halves the margin of error.`}
      </Feedback>
    </div>
  )
}

/* ---------------- Central Limit Theorem ---------------- */

function CLT() {
  const MU = 4
  const [n, setN] = useState(1)
  const [means, setMeans] = useState<number[]>([])
  const draw = (k: number) => {
    const out: number[] = []
    for (let j = 0; j < k; j++) {
      let s = 0
      for (let i = 0; i < n; i++) s += -MU * Math.log(1 - Math.random())
      out.push(s / n)
    }
    setMeans((m) => [...m, ...out].slice(-5000))
  }
  const maxX = 14
  const binW = 0.25
  const bins = Array.from({ length: maxX / binW }, () => 0)
  means.forEach((v) => {
    const i = Math.floor(v / binW)
    if (i < bins.length) bins[i]++
  })
  const maxC = Math.max(...bins, 1)
  const X = (v: number) => 30 + (v / maxX) * 500
  const m = means.length ? means.reduce((a, b) => a + b, 0) / means.length : 0
  const s = means.length > 1 ? Math.sqrt(means.reduce((a, b) => a + (b - m) ** 2, 0) / (means.length - 1)) : 0
  const se = MU / Math.sqrt(n)
  const curve: string[] = []
  if (means.length) {
    for (let i = 0; i <= 200; i++) {
      const x = (maxX * i) / 200
      const y = pdf(x, MU, se) * means.length * binW
      curve.push(`${X(x)},${200 - (y / maxC) * 170}`)
    }
  }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Drive-thru wait times are <strong>right-skewed</strong>: most cars wait a couple of minutes, a few wait a long time (mean μ = 4 min, σ = 4 min). Take samples of{" "}
        <strong>{n}</strong> car{n > 1 ? "s" : ""}, average each sample, and build a histogram of the sample means.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 230" className="h-auto w-full" role="img" aria-label="Histogram of sample means">
          {bins.map((c, i) =>
            c ? <rect key={i} x={X(i * binW)} y={200 - (c / maxC) * 170} width={X(binW) - X(0) - 0.5} height={(c / maxC) * 170} fill="var(--viz-1)" opacity={0.8} /> : null,
          )}
          {n >= 5 && means.length > 0 && <polyline points={curve.join(" ")} fill="none" stroke="var(--danger)" strokeWidth="2" />}
          <line x1={30} x2={530} y1={200} y2={200} stroke="var(--viz-axis)" />
          {[0, 2, 4, 6, 8, 10, 12, 14].map((t) => (
            <text key={t} x={X(t)} y={214} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
              {t}
            </text>
          ))}
          <text x={280} y={228} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--viz-axis)">
            Sample mean wait (min)
          </text>
          <line x1={X(MU)} x2={X(MU)} y1={20} y2={200} stroke="var(--success)" strokeDasharray="4 3" strokeWidth="2" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Sample means" />
        <Swatch color="var(--success)" label="Population mean 4 min" dashed />
        {n >= 5 && <Swatch color="var(--danger)" label="Normal curve predicted by the CLT" />}
      </div>
      <Segmented
        label="Sample size"
        value={String(n)}
        onChange={(v) => { setN(Number(v)); setMeans([]) }}
        options={[1, 2, 5, 10, 30, 60].map((k) => ({ value: String(k), label: `n = ${k}` }))}
      />
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => draw(100)}>Draw 100 samples</Btn>
        <Btn variant="secondary" onClick={() => draw(1000)}>Draw 1000 samples</Btn>
        <Btn variant="ghost" onClick={() => setMeans([])}>Clear</Btn>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Samples drawn" value={means.length.toLocaleString("en-CA")} />
        <Stat label="Mean of sample means" value={means.length ? m.toFixed(2) : "—"} />
        <Stat label="SD of sample means" value={means.length > 1 ? s.toFixed(2) : "—"} tone="accent" />
        <Stat label="Theory: σ ÷ √n" value={se.toFixed(2)} sub={`4 ÷ √${n}`} />
      </div>
      <Feedback tone="info">
        {n === 1
          ? "With n = 1 you're just drawing single cars, so the histogram has the population's skewed shape. Increase n."
          : n < 10
            ? "Averaging starts to pull in the long right tail, but some skew is still visible."
            : "The sample means are nearly normal, centred on 4 min, with spread σ ÷ √n, even though the population itself is badly skewed. That's the Central Limit Theorem."}
      </Feedback>
    </div>
  )
}

export default function NormalLab(cfg: WidgetConfigMap["normal-lab"]) {
  const [tab, setTab] = useState<"area" | "compare" | "ci" | "clt">(cfg.startTab ?? "area")
  return (
    <div className="space-y-4">
      <Segmented
        label="Normal lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "area", label: "Area under the curve" },
          { value: "compare", label: "Compare with z-scores" },
          { value: "ci", label: "Confidence intervals" },
          { value: "clt", label: "Central Limit Theorem" },
        ]}
      />
      {tab === "area" ? <Area /> : tab === "compare" ? <Compare /> : tab === "ci" ? <CI /> : <CLT />}
    </div>
  )
}
