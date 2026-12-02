"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Plane, curvePath } from "./plane"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

const rad = (d: number) => (d * Math.PI) / 180
const f2 = (v: number) => (Math.abs(v) < 0.005 ? "0.00" : v.toFixed(2)).replace("-", "−")

function Cancel() {
  const [A1, setA1] = useState(1)
  const [A2, setA2] = useState(1)
  const [phi, setPhi] = useState(150)
  const p = rad(phi)
  const R = Math.sqrt(Math.max(0, A1 * A1 + A2 * A2 + 2 * A1 * A2 * Math.cos(p)))
  const quiet = A1 > 0 ? Math.max(0, 1 - R / A1) : 0
  const xMax = 4 * Math.PI
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Noise-cancelling headphones listen to incoming noise (blue) and play an “anti-noise” wave (orange) shifted by a phase angle φ. What you hear is the sum. The{" "}
        <strong>compound angle formula</strong> sin(x + φ) = sin x cos φ + cos x sin φ explains exactly how loud the result is.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={{ xMin: 0, xMax, yMin: -2.4, yMax: 2.4 }} label="Two waves and their sum" xLabel="x (rad)">
          {(s) => (
            <>
              <path d={curvePath((x) => A1 * Math.sin(x), s)} fill="none" stroke="var(--viz-1)" strokeWidth="2" strokeDasharray="6 4" />
              <path d={curvePath((x) => A2 * Math.sin(x + p), s)} fill="none" stroke="var(--viz-2)" strokeWidth="2" strokeDasharray="6 4" />
              <path d={curvePath((x) => A1 * Math.sin(x) + A2 * Math.sin(x + p), s)} fill="none" stroke="var(--viz-3)" strokeWidth="3.5" />
            </>
          )}
        </Plane>
      </div>
      <div className="flex flex-wrap gap-4">
        <Swatch color="var(--viz-1)" label={`Noise: ${f2(A1)} sin x`} dashed />
        <Swatch color="var(--viz-2)" label={`Anti-noise: ${f2(A2)} sin(x + ${phi}°)`} dashed />
        <Swatch color="var(--viz-3)" label="What you hear (sum)" />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="wm-a1" label="Noise amplitude" value={A1} min={0.2} max={1.2} step={0.05} onChange={setA1} format={f2} />
        <Slider id="wm-a2" label="Anti-noise amplitude" value={A2} min={0} max={1.2} step={0.05} onChange={setA2} format={f2} />
        <Slider id="wm-p" label="Phase shift φ" value={phi} min={0} max={360} step={15} onChange={setPhi} format={(v) => `${v}°`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Combined amplitude" value={f2(R)} tone={R < 0.1 * A1 ? "good" : "default"} />
        <Stat label="Noise removed" value={`${Math.round(quiet * 100)}%`} tone={quiet > 0.9 ? "good" : "default"} />
        <Stat label="cos φ, sin φ" value={`${f2(Math.cos(p))}, ${f2(Math.sin(p))}`} />
      </div>
      <Feedback tone={R < 0.05 ? "good" : "info"}>
        {`Expand: ${f2(A2)} sin(x + ${phi}°) = ${f2(A2 * Math.cos(p))} sin x + ${f2(A2 * Math.sin(p))} cos x. Adding the noise gives ${f2(A1 + A2 * Math.cos(p))} sin x + ${f2(A2 * Math.sin(p))} cos x, with amplitude √(${f2(A1 + A2 * Math.cos(p))}² + ${f2(A2 * Math.sin(p))}²) ≈ ${f2(R)}.`}
        {R < 0.05 ? " Silence: the waves cancel completely." : ""}
      </Feedback>
    </div>
  )
}

function Beats() {
  const [fa, setFa] = useState(20)
  const [fb, setFb] = useState(18)
  const beat = Math.abs(fa - fb)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Guitarists tune by ear using <strong>beats</strong>. Two notes with close frequencies add to a wave whose loudness pulses. The sum-to-product identity{" "}
        <span className="font-mono">sin A + sin B = 2 sin((A+B)/2) cos((A−B)/2)</span> shows the pulse: a slow cosine envelope (dashed) around a fast wave. Real notes
        are hundreds of hertz; this graph is slowed down so you can see it.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <Plane box={{ xMin: 0, xMax: 1, yMin: -2.3, yMax: 2.3 }} label="Beats from two close frequencies" xLabel="t (s)" fmtX={(v) => v.toFixed(1)}>
          {(s) => (
            <>
              <path d={curvePath((t) => Math.sin(2 * Math.PI * fa * t) + Math.sin(2 * Math.PI * fb * t), s, 1600)} fill="none" stroke="var(--viz-1)" strokeWidth="1.8" />
              <path d={curvePath((t) => 2 * Math.cos(Math.PI * (fa - fb) * t), s)} fill="none" stroke="var(--viz-2)" strokeWidth="2" strokeDasharray="6 4" />
              <path d={curvePath((t) => -2 * Math.cos(Math.PI * (fa - fb) * t), s)} fill="none" stroke="var(--viz-2)" strokeWidth="2" strokeDasharray="6 4" />
            </>
          )}
        </Plane>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="wm-fa" label="Reference string (Hz, slowed)" value={fa} min={10} max={30} step={1} onChange={setFa} format={(v) => `${v}`} />
        <Slider id="wm-fb" label="String being tuned (Hz, slowed)" value={fb} min={10} max={30} step={0.5} onChange={setFb} format={(v) => `${v}`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Beats per second" value={beat === 0 ? "0" : beat} tone={beat === 0 ? "good" : "default"} />
        <Stat label="Fast wave frequency" value={`${((fa + fb) / 2).toFixed(1)}`} />
        <Stat label="Envelope" value={<span className="text-sm">2cos({f2(Math.PI * (fa - fb))}t)</span>} />
      </div>
      <Feedback tone={beat === 0 ? "good" : "info"}>
        {beat === 0
          ? "In tune: no beats. The two waves are identical, so the sum is just one wave with double the amplitude."
          : `The loudness pulses ${beat} time${beat === 1 ? "" : "s"} per second (|${fa} − ${fb}|). As the string gets closer to the reference, the beats slow down until they disappear.`}
      </Feedback>
    </div>
  )
}

export default function WaveMixer(cfg: WidgetConfigMap["wave-mixer"]) {
  const [tab, setTab] = useState<"cancel" | "beats">(cfg.startTab ?? "cancel")
  return (
    <div className="space-y-4">
      <Segmented
        label="Wave Mixer mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "cancel", label: "Noise cancelling" },
          { value: "beats", label: "Tuning beats" },
        ]}
      />
      {tab === "cancel" ? <Cancel /> : <Beats />}
    </div>
  )
}
