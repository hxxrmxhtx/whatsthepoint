"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Btn, Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

type FnId = "square" | "cubic" | "sin" | "exp" | "ln"

interface Fn {
  label: string
  f: (x: number) => number
  df: (x: number) => number
  fText: string
  dfText: string
  xMin: number
  xMax: number
  yMin: number
  yMax: number
}

const FNS: Record<FnId, Fn> = {
  square: { label: "x²", f: (x) => x * x, df: (x) => 2 * x, fText: "f(x) = x²", dfText: "f′(x) = 2x", xMin: -3, xMax: 3, yMin: -6, yMax: 9 },
  cubic: { label: "x³ − 3x", f: (x) => x ** 3 - 3 * x, df: (x) => 3 * x * x - 3, fText: "f(x) = x³ − 3x", dfText: "f′(x) = 3x² − 3", xMin: -2.5, xMax: 2.5, yMin: -6, yMax: 9 },
  sin: { label: "sin x", f: Math.sin, df: Math.cos, fText: "f(x) = sin x", dfText: "f′(x) = cos x", xMin: -6.3, xMax: 6.3, yMin: -2, yMax: 2 },
  exp: { label: "eˣ", f: Math.exp, df: Math.exp, fText: "f(x) = eˣ", dfText: "f′(x) = eˣ", xMin: -3, xMax: 2.2, yMin: -1, yMax: 9 },
  ln: { label: "ln x", f: (x) => (x > 0 ? Math.log(x) : NaN), df: (x) => (x > 0 ? 1 / x : NaN), fText: "f(x) = ln x", dfText: "f′(x) = 1/x", xMin: 0, xMax: 6, yMin: -3, yMax: 4 },
}

const fmt = (v: number) => (Number.isFinite(v) ? Number(v.toFixed(3)).toString().replace("-", "−") : "undefined")

function Trace({ fn }: { fn: FnId }) {
  const F = FNS[fn]
  const start = F.xMin + 0.2
  const [a, setA] = useState(start)
  const m = F.df(a)
  const box = { xMin: F.xMin, xMax: F.xMax, yMin: F.yMin, yMax: F.yMax, h: 250 }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Drag the point along <span className="font-mono font-semibold text-foreground">{F.fText}</span>. The slope of the tangent at each point is plotted on the lower
        graph, tracing out the derivative as you go.
      </p>
      <div className="space-y-2 rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={box} label="Function with tangent line" yLabel="f(x)">
          {(s) => (
            <>
              <path d={curvePath(F.f, s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />
              <path d={curvePath((x) => F.f(a) + m * (x - a), s)} fill="none" stroke="var(--viz-2)" strokeWidth="2.5" />
              <circle cx={s.x(a)} cy={s.y(F.f(a))} r="6" fill="var(--viz-2)" stroke="var(--card)" strokeWidth="2" />
            </>
          )}
        </Plane>
        <Plane box={{ ...box, yMin: fn === "sin" ? -2 : Math.min(-3, F.yMin), yMax: fn === "ln" ? 6 : F.yMax }} label="Derivative traced so far" yLabel="f′(x)">
          {(s) => (
            <>
              <path d={curvePath((x) => (x <= a ? F.df(x) : NaN), s)} fill="none" stroke="var(--viz-3)" strokeWidth="3" />
              <circle cx={s.x(a)} cy={s.y(Math.max(Math.min(m, 50), -50))} r="6" fill="var(--viz-3)" stroke="var(--card)" strokeWidth="2" />
            </>
          )}
        </Plane>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label={F.fText} />
        <Swatch color="var(--viz-2)" label="Tangent line" />
        <Swatch color="var(--viz-3)" label="Slope traced = f′(x)" />
      </div>
      <Slider id="st-a" label="Point x" value={a} min={F.xMin + 0.05} max={F.xMax - 0.05} step={0.05} onChange={setA} format={(v) => v.toFixed(2)} />
      <div className="grid grid-cols-3 gap-2">
        <Stat label="f(x)" value={fmt(F.f(a))} />
        <Stat label="Tangent slope f′(x)" value={fmt(m)} tone="accent" />
        <Stat label="f is…" value={m > 1e-9 ? "increasing" : m < -1e-9 ? "decreasing" : "flat"} tone={Math.abs(m) < 0.03 ? "good" : "default"} />
      </div>
      <Feedback tone="info">
        {a >= F.xMax - 0.3 ? `You've traced the whole derivative: ${F.dfText}.` : "Keep dragging right. Where the tangent is flat, the traced slope crosses zero."}
      </Feedback>
    </div>
  )
}

const ORDER: FnId[] = ["square", "cubic", "sin", "exp", "ln"]

function Guess() {
  const [round, setRound] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const fn = ORDER[round % ORDER.length]
  const F = FNS[fn]
  // Three candidates: the true derivative, the negated derivative and the function itself.
  const cands = useMemo(() => {
    const list = [
      { g: F.df, ok: true },
      { g: (x: number) => -F.df(x), ok: false },
      { g: F.f, ok: false },
    ]
    const shift = round % 3
    return [...list.slice(shift), ...list.slice(0, shift)]
  }, [F, round])
  const box = { xMin: F.xMin, xMax: F.xMax, yMin: fn === "sin" ? -2 : -6, yMax: fn === "sin" ? 2 : 9, h: 200 }
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Here is <span className="font-mono font-semibold text-foreground">{F.fText}</span>. Which graph is its derivative? Look at where f is increasing (f′ above the
        axis), decreasing (f′ below) and flat (f′ = 0).
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={{ ...box, yMin: F.yMin, yMax: F.yMax, h: 220 }} label="Function to differentiate" yLabel="f(x)">
          {(s) => <path d={curvePath(F.f, s)} fill="none" stroke="var(--viz-1)" strokeWidth="3" />}
        </Plane>
      </div>
      <div className="grid gap-2 md:grid-cols-3">
        {cands.map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              if (pick !== null) return
              setPick(i)
              if (c.ok) setScore((v) => v + 1)
            }}
            className={`rounded-xl border p-1 text-left transition-colors ${
              pick === null ? "border-border bg-card hover:border-primary" : c.ok ? "border-success bg-success/10" : pick === i ? "border-danger bg-danger/10" : "border-border bg-card opacity-60"
            }`}
          >
            <span className="px-2 text-sm font-bold text-foreground">{String.fromCharCode(65 + i)}</span>
            <Plane box={box} label={`Candidate ${String.fromCharCode(65 + i)}`}>
              {(s) => <path d={curvePath(c.g, s)} fill="none" stroke="var(--viz-3)" strokeWidth="3" />}
            </Plane>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Btn
          variant="secondary"
          onClick={() => {
            setRound((r) => r + 1)
            setPick(null)
          }}
        >
          Next function
        </Btn>
        <span className="text-sm text-muted-foreground">
          Score: {score} / {round + (pick !== null ? 1 : 0)}
        </span>
      </div>
      {pick !== null && (
        <Feedback tone={cands[pick].ok ? "good" : "bad"}>
          {cands[pick].ok ? `Correct: ${F.dfText}.` : `Not quite. The derivative is ${F.dfText}. Check a point where f is flat: f′ must be 0 there.`}
        </Feedback>
      )}
    </div>
  )
}

export default function SlopeTracer(cfg: WidgetConfigMap["slope-tracer"]) {
  const [tab, setTab] = useState<"trace" | "guess">(cfg.startTab ?? "trace")
  const [fn, setFn] = useState<FnId>(cfg.fn ?? "square")
  return (
    <div className="space-y-4">
      <Segmented
        label="Slope Tracer mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "trace", label: "Trace the derivative" },
          { value: "guess", label: "Guess the derivative" },
        ]}
      />
      {tab === "trace" && (
        <Segmented label="Function" value={fn} onChange={setFn} options={ORDER.map((id) => ({ value: id, label: FNS[id].label }))} />
      )}
      {tab === "trace" ? <Trace key={fn} fn={fn} /> : <Guess />}
    </div>
  )
}
