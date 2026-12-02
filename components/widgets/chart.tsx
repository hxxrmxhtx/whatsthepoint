"use client"

/** Minimal themed SVG chart scaffolding shared by widgets. */

export function niceTicks(max: number, count = 5): number[] {
  if (max <= 0) return [0]
  const raw = max / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const norm = raw / mag
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag
  const ticks: number[] = []
  for (let v = 0; v <= max + step * 0.001; v += step) ticks.push(Number(v.toFixed(10)))
  return ticks
}

export interface Frame {
  w: number
  h: number
  m: { t: number; r: number; b: number; l: number }
  xMax: number
  yMin: number
  yMax: number
}

export const makeScales = (f: Frame) => ({
  x: (v: number) => f.m.l + (v / f.xMax) * (f.w - f.m.l - f.m.r),
  y: (v: number) => f.h - f.m.b - ((v - f.yMin) / (f.yMax - f.yMin)) * (f.h - f.m.t - f.m.b),
})

export function Axes({
  frame,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  fmtX = (v) => String(v),
  fmtY = (v) => String(v),
}: {
  frame: Frame
  xTicks: number[]
  yTicks: number[]
  xLabel: string
  yLabel: string
  fmtX?: (v: number) => string
  fmtY?: (v: number) => string
}) {
  const s = makeScales(frame)
  const { w, h, m } = frame
  return (
    <g>
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={m.l} x2={w - m.r} y1={s.y(t)} y2={s.y(t)} stroke="var(--viz-grid)" />
          <text x={m.l - 6} y={s.y(t) + 3.5} textAnchor="end" fontSize="10" fill="var(--viz-axis)">
            {fmtY(t)}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <g key={`x${t}`}>
          <line x1={s.x(t)} x2={s.x(t)} y1={m.t} y2={h - m.b} stroke="var(--viz-grid)" />
          <text x={s.x(t)} y={h - m.b + 14} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
            {fmtX(t)}
          </text>
        </g>
      ))}
      {frame.yMin < 0 && frame.yMax > 0 && (
        <line x1={m.l} x2={w - m.r} y1={s.y(0)} y2={s.y(0)} stroke="var(--viz-axis)" strokeWidth={1.25} />
      )}
      <line x1={m.l} x2={m.l} y1={m.t} y2={h - m.b} stroke="var(--viz-axis)" strokeWidth={1.25} />
      <line x1={m.l} x2={w - m.r} y1={h - m.b} y2={h - m.b} stroke="var(--viz-axis)" strokeWidth={1.25} />
      <text x={(m.l + w - m.r) / 2} y={h - 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--viz-axis)">
        {xLabel}
      </text>
      <text
        x={12}
        y={(m.t + h - m.b) / 2}
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--viz-axis)"
        transform={`rotate(-90 12 ${(m.t + h - m.b) / 2})`}
      >
        {yLabel}
      </text>
    </g>
  )
}

export const compactMoney = (v: number) => {
  const a = Math.abs(v)
  const sign = v < 0 ? "−" : ""
  if (a >= 1_000_000) return `${sign}$${(a / 1_000_000).toFixed(a >= 10_000_000 ? 0 : 1)}M`
  if (a >= 1_000) return `${sign}$${(a / 1_000).toFixed(a >= 10_000 ? 0 : 1)}k`
  return `${sign}$${Math.round(a)}`
}
