"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane } from "./plane"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

type Pt = [number, number]

export function fit(pts: Pt[]) {
  const n = pts.length
  const mx = pts.reduce((s, p) => s + p[0], 0) / n
  const my = pts.reduce((s, p) => s + p[1], 0) / n
  let sxy = 0
  let sxx = 0
  let syy = 0
  for (const [x, y] of pts) {
    sxy += (x - mx) * (y - my)
    sxx += (x - mx) ** 2
    syy += (y - my) ** 2
  }
  const m = sxy / sxx
  return { m, b: my - m * mx, r: sxy / Math.sqrt(sxx * syy) }
}
const sse = (pts: Pt[], m: number, b: number) => pts.reduce((s, [x, y]) => s + (y - (m * x + b)) ** 2, 0)

/* ---------------- Guess the correlation ---------------- */

function makeCloud(): { pts: Pt[]; r: number } {
  const target = Math.round((Math.random() * 2 - 1) * 100) / 100
  const pts: Pt[] = []
  const g = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())
  for (let i = 0; i < 40; i++) {
    const x = g()
    const y = target * x + Math.sqrt(Math.max(0, 1 - target * target)) * g()
    pts.push([x, y])
  }
  return { pts, r: fit(pts).r }
}

function Guess() {
  const [cloud, setCloud] = useState(makeCloud)
  const [guess, setGuess] = useState(0)
  const [shown, setShown] = useState(false)
  const [scores, setScores] = useState<number[]>([])
  const err = Math.abs(guess - cloud.r)
  const submit = () => {
    setShown(true)
    setScores((s) => [...s, err])
  }
  const next = () => {
    setCloud(makeCloud())
    setShown(false)
    setGuess(0)
  }
  const xs = cloud.pts.map((p) => p[0])
  const ys = cloud.pts.map((p) => p[1])
  const pad = (a: number[]) => [Math.min(...a) - 0.3, Math.max(...a) + 0.3]
  const [xMin, xMax] = pad(xs)
  const [yMin, yMax] = pad(ys)
  const f = fit(cloud.pts)
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Look at the scatter plot and estimate the correlation coefficient <em>r</em>: −1 is a perfect downhill line, 0 is no linear pattern, +1 is a perfect uphill line.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={{ xMin, xMax, yMin, yMax, h: 300 }} label="Guess the correlation scatter plot" fmtX={() => ""} fmtY={() => ""}>
          {(s) => (
            <>
              {shown && <line x1={s.x(xMin)} x2={s.x(xMax)} y1={s.y(f.m * xMin + f.b)} y2={s.y(f.m * xMax + f.b)} stroke="var(--viz-2)" strokeWidth="2.5" />}
              {cloud.pts.map(([x, y], i) => (
                <circle key={i} cx={s.x(x)} cy={s.y(y)} r="5" fill="var(--viz-1)" opacity={0.8} />
              ))}
            </>
          )}
        </Plane>
      </div>
      <Slider id="rg-g" label="Your guess for r" value={guess} min={-1} max={1} step={0.01} onChange={setGuess} format={(v) => v.toFixed(2)} />
      <div className="flex flex-wrap gap-2">
        {!shown ? <Btn onClick={submit}>Lock in my guess</Btn> : <Btn onClick={next}>Next scatter plot</Btn>}
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Your guess" value={guess.toFixed(2)} />
        <Stat label="Actual r" value={shown ? cloud.r.toFixed(2) : "?"} tone="accent" />
        <Stat label="Off by" value={shown ? err.toFixed(2) : "—"} tone={!shown ? "default" : err <= 0.1 ? "good" : err <= 0.25 ? "default" : "bad"} />
        <Stat label={`Average error (${scores.length} rounds)`} value={scores.length ? avg.toFixed(2) : "—"} />
      </div>
      {shown && (
        <Feedback tone={err <= 0.1 ? "good" : err <= 0.25 ? "info" : "bad"}>
          {err <= 0.1 ? "Excellent eye. " : err <= 0.25 ? "Close. " : "Not quite. "}
          r = {cloud.r.toFixed(2)} is a {Math.abs(cloud.r) >= 0.8 ? "strong" : Math.abs(cloud.r) >= 0.5 ? "moderate" : Math.abs(cloud.r) >= 0.2 ? "weak" : "very weak / no"}{" "}
          {Math.abs(cloud.r) >= 0.2 ? (cloud.r > 0 ? "positive" : "negative") : ""} linear relationship, and r² = {(cloud.r ** 2).toFixed(2)}: the line explains about{" "}
          {Math.round(cloud.r ** 2 * 100)}% of the variation in y.
        </Feedback>
      )}
    </div>
  )
}

/* ---------------- Fit the line yourself ---------------- */

const SETS = {
  study: {
    label: "Study hours vs mark",
    x: "Hours studied",
    y: "Test mark (%)",
    pts: [[1, 52], [2, 55], [2, 61], [3, 60], [4, 66], [4, 70], [5, 68], [6, 75], [6, 79], [7, 77], [8, 85], [9, 88]] as Pt[],
    box: { xMin: 0, xMax: 10, yMin: 40, yMax: 100 },
    m: [0, 10, 0.1],
    b: [20, 80, 0.5],
    outlier: [8, 50] as Pt,
  },
  icecream: {
    label: "Temperature vs cones sold",
    x: "Daily high (°C)",
    y: "Cones sold",
    pts: [[14, 110], [16, 135], [18, 160], [19, 150], [21, 190], [22, 205], [24, 230], [25, 215], [27, 260], [29, 275], [30, 300], [32, 310]] as Pt[],
    box: { xMin: 10, xMax: 35, yMin: 50, yMax: 350 },
    m: [0, 20, 0.1],
    b: [-200, 100, 1],
    outlier: [15, 290] as Pt,
  },
  car: {
    label: "Car age vs value",
    x: "Age (years)",
    y: "Value ($ thousands)",
    pts: [[0, 38], [1, 33], [1, 32], [2, 28], [3, 25], [3, 24], [4, 21], [5, 19], [6, 16], [7, 14], [8, 12], [10, 9]] as Pt[],
    box: { xMin: 0, xMax: 11, yMin: 0, yMax: 45 },
    m: [-6, 0, 0.1],
    b: [20, 50, 0.5],
    outlier: [9, 35] as Pt,
  },
} as const
type SetId = keyof typeof SETS

function Fit({ initial }: { initial: SetId }) {
  const [id, setId] = useState<SetId>(initial)
  const d = SETS[id]
  const [extra, setExtra] = useState(false)
  const pts: Pt[] = extra ? [...d.pts, d.outlier] : [...d.pts]
  const best = fit(pts)
  const [m, setM] = useState(() => (d.m[0] + d.m[1]) / 2)
  const [b, setB] = useState(() => (d.b[0] + d.b[1]) / 2)
  const [showBest, setShowBest] = useState(false)
  const [resid, setResid] = useState(id === "car")
  const choose = (k: SetId) => {
    setId(k)
    setM((SETS[k].m[0] + SETS[k].m[1]) / 2)
    setB((SETS[k].b[0] + SETS[k].b[1]) / 2)
    setShowBest(false)
    setExtra(false)
    setResid(k === "car")
  }
  const mine = sse(pts, m, b)
  const opt = sse(pts, best.m, best.b)
  const ratio = mine / opt
  const res = pts.map(([x, y]) => [x, y - (best.m * x + best.b)] as Pt)
  const rLim = Math.max(...res.map((p) => Math.abs(p[1]))) * 1.3
  return (
    <div className="space-y-4">
      <Segmented label="Dataset" value={id} onChange={choose} options={(Object.keys(SETS) as SetId[]).map((k) => ({ value: k, label: SETS[k].label }))} />
      <p className="text-sm text-muted-foreground">
        Drag the slope and intercept to fit the line by eye. The orange segments are the <strong>residuals</strong> (actual − predicted). Least squares picks the line that
        makes the sum of their <em>squares</em> as small as possible.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={{ ...d.box, h: 300 }} label={`Regression fit ${d.label}`} xLabel={d.x} yLabel={d.y}>
          {(s) => (
            <>
              {pts.map(([x, y], i) => (
                <line key={`r${i}`} x1={s.x(x)} x2={s.x(x)} y1={s.y(y)} y2={s.y(m * x + b)} stroke="var(--viz-2)" strokeWidth="2" opacity={0.85} />
              ))}
              <line x1={s.x(d.box.xMin)} x2={s.x(d.box.xMax)} y1={s.y(m * d.box.xMin + b)} y2={s.y(m * d.box.xMax + b)} stroke="var(--viz-1)" strokeWidth="3" />
              {showBest && (
                <line
                  x1={s.x(d.box.xMin)}
                  x2={s.x(d.box.xMax)}
                  y1={s.y(best.m * d.box.xMin + best.b)}
                  y2={s.y(best.m * d.box.xMax + best.b)}
                  stroke="var(--success)"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                />
              )}
              {pts.map(([x, y], i) => (
                <circle key={i} cx={s.x(x)} cy={s.y(y)} r="5.5" fill={extra && i === pts.length - 1 ? "var(--danger)" : "var(--card)"} stroke="var(--foreground)" strokeWidth="1.5" />
              ))}
            </>
          )}
        </Plane>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label="Your line" />
        <Swatch color="var(--viz-2)" label="Residuals" />
        {showBest && <Swatch color="var(--success)" label="Least-squares line" dashed />}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="rf-m" label="Slope m" value={m} min={d.m[0]} max={d.m[1]} step={d.m[2]} onChange={setM} format={(v) => v.toFixed(1)} />
        <Slider id="rf-b" label="Intercept b" value={b} min={d.b[0]} max={d.b[1]} step={d.b[2]} onChange={setB} format={(v) => v.toFixed(1)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn variant={showBest ? "primary" : "secondary"} onClick={() => setShowBest(!showBest)}>
          {showBest ? "Hide" : "Reveal"} least-squares line
        </Btn>
        <Btn variant={resid ? "primary" : "secondary"} onClick={() => setResid(!resid)}>
          {resid ? "Hide" : "Show"} residual plot
        </Btn>
        <Btn variant={extra ? "primary" : "secondary"} onClick={() => setExtra(!extra)}>
          {extra ? "Remove" : "Add"} an unusual point
        </Btn>
      </div>
      {resid && (
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <p className="px-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Residual plot (least-squares line)</p>
          <Plane box={{ xMin: d.box.xMin, xMax: d.box.xMax, yMin: -rLim, yMax: rLim, h: 180 }} label={`Residual plot ${d.label}`} xLabel={d.x} yLabel="Residual">
            {(s) => (
              <>
                {res.map(([x, r], i) => (
                  <circle key={i} cx={s.x(x)} cy={s.y(r)} r="5" fill="var(--viz-4)" />
                ))}
              </>
            )}
          </Plane>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Stat label="Your sum of squared residuals" value={mine.toFixed(0)} tone={ratio < 1.05 ? "good" : ratio < 1.5 ? "default" : "bad"} />
        <Stat label="Least-squares minimum" value={opt.toFixed(0)} />
        <Stat label="Best line" value={`y = ${best.m.toFixed(2)}x ${best.b < 0 ? "−" : "+"} ${Math.abs(best.b).toFixed(1)}`} tone="accent" />
        <Stat label="r · r²" value={`${best.r.toFixed(3)} · ${(best.r ** 2).toFixed(3)}`} />
      </div>
      <Feedback tone={ratio < 1.05 ? "good" : "info"}>
        {ratio < 1.05
          ? "Within 5% of the least-squares minimum. Nicely fitted."
          : `Your line's squared residuals add to ${(ratio * 100 - 100).toFixed(0)}% more than the best possible. Keep adjusting.`}{" "}
        {id === "car" && resid
          ? "The residuals form a U-shape (positive, negative, positive): a straight line is the wrong model, because cars lose value fastest when new. An exponential model fits better."
          : extra
            ? `One unusual point moved r from ${fit([...d.pts]).r.toFixed(3)} to ${best.r.toFixed(3)}. Always look at the scatter plot, not just r.`
            : ""}
      </Feedback>
    </div>
  )
}

export default function RegressionLab(cfg: WidgetConfigMap["regression-lab"]) {
  const [tab, setTab] = useState<"guess" | "fit">(cfg.startTab ?? "guess")
  return (
    <div className="space-y-4">
      <Segmented
        label="Regression lab"
        value={tab}
        onChange={setTab}
        options={[
          { value: "guess", label: "Guess the correlation" },
          { value: "fit", label: "Fit the line" },
        ]}
      />
      {tab === "guess" ? <Guess /> : <Fit initial={cfg.dataset ?? "study"} />}
    </div>
  )
}
