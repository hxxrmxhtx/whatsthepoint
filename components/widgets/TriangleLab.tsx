"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Slider, Stat } from "./primitives"

const rad = (d: number) => (d * Math.PI) / 180
const deg = (r: number) => (r * 180) / Math.PI

/** Fit a list of points into an SVG box, returning a mapper. */
function fitter(pts: [number, number][], W: number, H: number, pad = 28) {
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const k = Math.min((W - 2 * pad) / Math.max(maxX - minX, 1e-6), (H - 2 * pad) / Math.max(maxY - minY, 1e-6))
  const ox = (W - (maxX - minX) * k) / 2
  const oy = (H - (maxY - minY) * k) / 2
  return {
    k,
    m: ([x, y]: [number, number]): [number, number] => [ox + (x - minX) * k, H - (oy + (y - minY) * k)],
  }
}

/* ---------------- Shadow (similar triangles) ---------------- */
function Shadow() {
  const [sun, setSun] = useState(35)
  const [me, setMe] = useState(1.7)
  const [pole, setPole] = useState(() => Math.round((6 + Math.random() * 9) * 10) / 10)
  const [guess, setGuess] = useState("")
  const [res, setRes] = useState<{ ok: boolean; text: string } | null>(null)
  const t = Math.tan(rad(sun))
  const myShadow = Math.round((me / t) * 10) / 10
  const poleShadow = Math.round((pole / t) * 10) / 10
  const W = 560
  const Hh = 240
  const scale = Math.min(200 / pole, 400 / (poleShadow + myShadow + 4))
  const gy = Hh - 24
  const px = 60
  const mx = px + poleShadow * scale + 40

  const check = () => {
    const g = Number(guess)
    if (!Number.isFinite(g) || guess === "") return
    const est = (me * poleShadow) / myShadow
    const ok = Math.abs(g - pole) <= 0.3
    setRes({
      ok,
      text: ok
        ? `Correct: the pole is ${pole} m. Similar triangles: h ÷ ${poleShadow} = ${me} ÷ ${myShadow}, so h = ${me} × ${poleShadow} ÷ ${myShadow} ≈ ${est.toFixed(2)} m.`
        : `Not quite. Set up h ÷ (pole's shadow) = (your height) ÷ (your shadow) and solve for h.`,
    })
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        The sun's rays hit you and the flagpole at the same angle, so the two shadow triangles are <strong className="text-foreground">similar</strong>. Measure the
        shadows and find the pole's height without climbing it.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox={`0 0 ${W} ${Hh}`} className="h-auto w-full" role="img" aria-label="Person and flagpole with their shadows">
          <rect x="0" y="0" width={W} height={gy} fill="var(--viz-sky)" />
          <rect x="0" y={gy} width={W} height={Hh - gy} fill="var(--viz-ground)" />
          {/* pole */}
          <line x1={px} x2={px} y1={gy} y2={gy - pole * scale} stroke="var(--foreground)" strokeWidth="4" />
          <line x1={px} x2={px + poleShadow * scale} y1={gy} y2={gy} stroke="var(--viz-axis)" strokeWidth="7" opacity={0.6} />
          <line x1={px} y1={gy - pole * scale} x2={px + poleShadow * scale} y2={gy} stroke="var(--viz-2)" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x={px - 8} y={gy - (pole * scale) / 2} textAnchor="end" fontSize="13" fontWeight="800" fill="var(--viz-2)">h = ?</text>
          <text x={px + (poleShadow * scale) / 2} y={gy + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--foreground)">{poleShadow} m</text>
          {/* person */}
          <line x1={mx} x2={mx} y1={gy} y2={gy - me * scale} stroke="var(--viz-1)" strokeWidth="5" />
          <circle cx={mx} cy={gy - me * scale - 4} r="4" fill="var(--viz-1)" />
          <line x1={mx} x2={mx + myShadow * scale} y1={gy} y2={gy} stroke="var(--viz-axis)" strokeWidth="7" opacity={0.6} />
          <line x1={mx} y1={gy - me * scale} x2={mx + myShadow * scale} y2={gy} stroke="var(--viz-2)" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x={mx + (myShadow * scale) / 2} y={gy + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--foreground)">{myShadow} m</text>
          <text x={mx - 6} y={gy - me * scale - 12} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--viz-1)">you {me} m</text>
        </svg>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Slider id="sh-sun" label="Sun angle (time of day)" value={sun} min={20} max={70} step={1} onChange={setSun} format={(v) => `${v}°`} />
        <Slider id="sh-me" label="Your height" value={me} min={1.4} max={2} step={0.01} onChange={setMe} format={(v) => `${v.toFixed(2)} m`} />
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-sm font-medium text-foreground">
          Pole height (m)
          <input
            inputMode="decimal"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && check()}
            className="mt-1 block h-10 w-32 rounded-lg border border-border bg-card px-3 font-mono text-foreground outline-none focus:border-primary"
          />
        </label>
        <Btn onClick={check}>Check</Btn>
        <Btn variant="secondary" onClick={() => { setPole(Math.round((6 + Math.random() * 9) * 10) / 10); setGuess(""); setRes(null) }}>
          New pole
        </Btn>
      </div>
      {res && <Feedback tone={res.ok ? "good" : "bad"}>{res.text}</Feedback>}
    </div>
  )
}

/* ---------------- SSA swing (congruence) ---------------- */
function Ssa() {
  const [A, setA] = useState(40)
  const [b, setB] = useState(8)
  const [a, setAa] = useState(6)
  const h = b * Math.sin(rad(A))
  const C: [number, number] = [b * Math.cos(rad(A)), h]
  const disc = a * a - h * h
  const roots: number[] = []
  if (disc >= -1e-9) {
    const r = Math.sqrt(Math.max(0, disc))
    ;[C[0] - r, C[0] + r].forEach((x) => {
      if (x > 1e-6 && !roots.some((y) => Math.abs(y - x) < 1e-6)) roots.push(x)
    })
  }
  const count = roots.length
  const reach = Math.max(C[0] + a, b, 2) + 1
  const f = fitter([[0, 0], [reach, 0], C, [C[0], C[1] + 0.5], [Math.max(0, C[0] - a), 0]], 560, 260)
  const P = (p: [number, number]) => f.m(p)
  const [ax, ay] = P([0, 0])
  const [cx, cy] = P(C)
  const colors = ["var(--viz-1)", "var(--viz-2)"]

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        You know angle A, side b and the side a opposite A (Side-Side-Angle). Swing side a from C like a gate. Where it hits the ground line gives point B. Sometimes it
        hits twice, so <strong className="text-foreground">SSA does not guarantee congruent triangles</strong>.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 260" className="h-auto w-full" role="img" aria-label={`${count} possible triangles`}>
          <line x1={ax} y1={ay} x2={P([reach, 0])[0]} y2={ay} stroke="var(--viz-axis)" strokeWidth="2" />
          <circle cx={cx} cy={cy} r={a * f.k} fill="none" stroke="var(--viz-4)" strokeDasharray="5 4" strokeWidth="1.5" />
          <line x1={cx} y1={cy} x2={cx} y2={ay} stroke="var(--viz-axis)" strokeDasharray="3 3" />
          <text x={cx + 4} y={(cy + ay) / 2} fontSize="10" fill="var(--viz-axis)">h = {h.toFixed(2)}</text>
          {roots.map((x, i) => {
            const [bx, by] = P([x, 0])
            return (
              <g key={i}>
                <polygon points={`${ax},${ay} ${cx},${cy} ${bx},${by}`} fill={colors[i]} opacity={0.18} stroke={colors[i]} strokeWidth="2.5" />
                <circle cx={bx} cy={by} r="5" fill={colors[i]} />
                <text x={bx} y={by + 16} textAnchor="middle" fontSize="12" fontWeight="800" fill={colors[i]}>B{roots.length > 1 ? i + 1 : ""}</text>
              </g>
            )
          })}
          <line x1={ax} y1={ay} x2={cx} y2={cy} stroke="var(--foreground)" strokeWidth="3" />
          <text x={ax - 6} y={ay + 16} fontSize="13" fontWeight="800" fill="var(--foreground)">A</text>
          <text x={cx} y={cy - 8} textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--foreground)">C</text>
        </svg>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="ssa-A" label="Angle A" value={A} min={15} max={80} step={1} onChange={setA} format={(v) => `${v}°`} />
        <Slider id="ssa-b" label="Side b = AC" value={b} min={3} max={10} step={0.1} onChange={setB} format={(v) => v.toFixed(1)} />
        <Slider id="ssa-a" label="Side a = BC (opposite A)" value={a} min={1} max={12} step={0.1} onChange={setAa} format={(v) => v.toFixed(1)} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Height h = b sin A" value={h.toFixed(2)} />
        <Stat label="Side a" value={a.toFixed(1)} />
        <Stat label="Possible triangles" value={count} tone={count === 2 ? "bad" : count === 1 ? "good" : "default"} />
      </div>
      <Feedback tone={count === 2 ? "bad" : count === 1 ? "good" : "info"}>
        {count === 0
          ? "a is shorter than the height h, so the gate never reaches the ground: no triangle."
          : count === 2
            ? "Two different triangles fit the same side-side-angle information. That's why SSA is NOT a congruence rule."
            : a >= b
              ? "Only one triangle: when a ≥ b the second crossing lands behind A, so it doesn't count."
              : "Exactly one triangle: a equals the height, so the gate just touches the ground (a right triangle)."}
      </Feedback>
    </div>
  )
}

/* ---------------- Sine law rescue ---------------- */
function Sine() {
  const [d, setD] = useState(20)
  const [A, setA] = useState(52)
  const [B, setB] = useState(63)
  const C = 180 - A - B
  const ok = C > 0
  const AF = ok ? (d * Math.sin(rad(B))) / Math.sin(rad(C)) : NaN
  const BF = ok ? (d * Math.sin(rad(A))) / Math.sin(rad(C)) : NaN
  const F: [number, number] = ok ? [AF * Math.cos(rad(A)), AF * Math.sin(rad(A))] : [d / 2, d]
  const f = fitter([[0, 0], [d, 0], F], 560, 260)
  const [ax, ay] = f.m([0, 0])
  const [bx, by] = f.m([d, 0])
  const [fx, fy] = f.m(F)
  const closer = AF < BF ? "A" : "B"
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Two coast guard stations, A and B, are {d} km apart. Each measures the angle to a distress flare at sea. The sine law finds how far the flare is from each
        station, so the closer rescue boat can go.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 260" className="h-auto w-full" role="img" aria-label="Triangle formed by two stations and a flare">
          <rect x="0" y="0" width="560" height={ay} fill="var(--viz-water)" opacity={0.5} />
          <rect x="0" y={ay} width="560" height={260 - ay} fill="var(--viz-ground)" />
          {ok && <polygon points={`${ax},${ay} ${bx},${by} ${fx},${fy}`} fill="var(--viz-1)" opacity={0.12} stroke="var(--viz-1)" strokeWidth="2.5" />}
          <circle cx={ax} cy={ay} r="6" fill="var(--foreground)" />
          <circle cx={bx} cy={by} r="6" fill="var(--foreground)" />
          <text x={ax} y={ay + 18} textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--foreground)">A ({A}°)</text>
          <text x={bx} y={by + 18} textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--foreground)">B ({B}°)</text>
          {ok && (
            <>
              <circle cx={fx} cy={fy} r="8" fill="var(--danger)" />
              <text x={fx} y={fy - 12} textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--danger)">flare ({C}°)</text>
              <text x={(ax + fx) / 2 - 8} y={(ay + fy) / 2} textAnchor="end" fontSize="12" fontWeight="700" fill="var(--foreground)">{AF.toFixed(1)} km</text>
              <text x={(bx + fx) / 2 + 8} y={(by + fy) / 2} fontSize="12" fontWeight="700" fill="var(--foreground)">{BF.toFixed(1)} km</text>
            </>
          )}
        </svg>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="sl-d" label="Distance between stations" value={d} min={5} max={40} step={1} onChange={setD} format={(v) => `${v} km`} />
        <Slider id="sl-A" label="Angle at A" value={A} min={20} max={85} step={1} onChange={setA} format={(v) => `${v}°`} />
        <Slider id="sl-B" label="Angle at B" value={B} min={20} max={85} step={1} onChange={setB} format={(v) => `${v}°`} />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Angle at flare" value={ok ? `${C}°` : "—"} sub="180° − A − B" />
        <Stat label="Flare to A" value={ok ? `${AF.toFixed(2)} km` : "—"} tone={closer === "A" ? "good" : "default"} />
        <Stat label="Flare to B" value={ok ? `${BF.toFixed(2)} km` : "—"} tone={closer === "B" ? "good" : "default"} />
        <Stat label="Distance offshore" value={ok ? `${(AF * Math.sin(rad(A))).toFixed(2)} km` : "—"} />
      </div>
      <Feedback tone={ok ? "info" : "bad"}>
        {ok
          ? `Sine law: AF ÷ sin ${B}° = ${d} ÷ sin ${C}°, so AF = ${d} sin ${B}° ÷ sin ${C}° ≈ ${AF.toFixed(2)} km. Send the boat from station ${closer}.`
          : "The two angles add to 180° or more, so the sight lines never meet: no triangle."}
      </Feedback>
    </div>
  )
}

/* ---------------- Cosine law navigation ---------------- */
function Cosine() {
  const [l1, setL1] = useState(12)
  const [l2, setL2] = useState(8)
  const [turn, setTurn] = useState(70)
  // leg 1 on bearing 060°, then turn so the angle between the legs (at the turn) is `turn`
  const b1 = 60
  const b2 = b1 + (180 - turn)
  const dir = (bear: number): [number, number] => [Math.sin(rad(bear)), Math.cos(rad(bear))]
  const T: [number, number] = [l1 * dir(b1)[0], l1 * dir(b1)[1]]
  const P: [number, number] = [T[0] + l2 * dir(b2)[0], T[1] + l2 * dir(b2)[1]]
  const back = Math.sqrt(l1 * l1 + l2 * l2 - 2 * l1 * l2 * Math.cos(rad(turn)))
  const angH = deg(Math.acos((l1 * l1 + back * back - l2 * l2) / (2 * l1 * back)))
  const bearing = (((deg(Math.atan2(P[0], P[1])) % 360) + 360) % 360)
  const f = fitter([[0, 0], T, P], 560, 260, 36)
  const [hx, hy] = f.m([0, 0])
  const [tx, ty] = f.m(T)
  const [px, py] = f.m(P)
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A sailboat leaves the harbour on a bearing of 060°, sails {l1} km, turns and sails {l2} km. The angle between the two legs at the turn is {turn}°. How far is it
        straight back to the harbour? That's two sides and the angle between them: a cosine law job.
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 560 260" className="h-auto w-full" role="img" aria-label="Sailboat route triangle">
          <polygon points={`${hx},${hy} ${tx},${ty} ${px},${py}`} fill="var(--viz-1)" opacity={0.1} />
          <line x1={hx} y1={hy} x2={tx} y2={ty} stroke="var(--viz-1)" strokeWidth="3" />
          <line x1={tx} y1={ty} x2={px} y2={py} stroke="var(--viz-1)" strokeWidth="3" />
          <line x1={px} y1={py} x2={hx} y2={hy} stroke="var(--viz-2)" strokeWidth="3" strokeDasharray="7 5" />
          <circle cx={hx} cy={hy} r="6" fill="var(--foreground)" />
          <text x={hx - 8} y={hy + 16} fontSize="12" fontWeight="800" fill="var(--foreground)">Harbour</text>
          <text x={tx + 6} y={ty - 8} fontSize="12" fontWeight="800" fill="var(--foreground)">turn ({turn}°)</text>
          <circle cx={px} cy={py} r="6" fill="var(--viz-2)" />
          <text x={(px + hx) / 2} y={(py + hy) / 2 - 8} textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--viz-2)">{back.toFixed(2)} km</text>
          <text x="540" y="22" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--viz-axis)">N ↑</text>
        </svg>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Slider id="cl-1" label="First leg" value={l1} min={2} max={20} step={0.5} onChange={setL1} format={(v) => `${v} km`} />
        <Slider id="cl-2" label="Second leg" value={l2} min={2} max={20} step={0.5} onChange={setL2} format={(v) => `${v} km`} />
        <Slider id="cl-t" label="Angle between legs" value={turn} min={20} max={160} step={1} onChange={setTurn} format={(v) => `${v}°`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Straight back" value={`${back.toFixed(2)} km`} tone="accent" />
        <Stat label="Angle at harbour" value={`${angH.toFixed(1)}°`} />
        <Stat label="Bearing of boat" value={`${Math.round(bearing).toString().padStart(3, "0")}°`} sub="from the harbour" />
      </div>
      <Feedback tone="info">
        c² = {l1}² + {l2}² − 2({l1})({l2}) cos {turn}° ≈ {(back * back).toFixed(2)}, so c ≈ {back.toFixed(2)} km. Then the sine (or cosine) law gives the angle at the
        harbour, and the bearing is 060° + {angH.toFixed(1)}°.
      </Feedback>
    </div>
  )
}

export default function TriangleLab(cfg: WidgetConfigMap["triangle-lab"]) {
  const [tab, setTab] = useState<"shadow" | "ssa" | "sine" | "cosine">(cfg.startTab ?? "shadow")
  return (
    <div className="space-y-4">
      <Segmented
        label="Triangle lab mode"
        value={tab}
        onChange={setTab}
        options={[
          { value: "shadow", label: "Shadow heights" },
          { value: "ssa", label: "SSA swing test" },
          { value: "sine", label: "Sine law rescue" },
          { value: "cosine", label: "Cosine law sailing" },
        ]}
      />
      {tab === "shadow" ? <Shadow /> : tab === "ssa" ? <Ssa /> : tab === "sine" ? <Sine /> : <Cosine />}
    </div>
  )
}
