"use client"

import type { ReactNode } from "react"

/** A full Cartesian plane (negative x allowed) for function widgets. */
export interface PlaneBox {
  xMin: number
  xMax: number
  yMin: number
  yMax: number
  w?: number
  h?: number
}

export interface PlaneScales {
  x: (v: number) => number
  y: (v: number) => number
  box: Required<PlaneBox>
}

const M = { t: 10, r: 12, b: 26, l: 40 }

export function planeScales(b: PlaneBox): PlaneScales {
  const box = { w: 560, h: 280, ...b }
  return {
    box,
    x: (v) => M.l + ((v - box.xMin) / (box.xMax - box.xMin)) * (box.w - M.l - M.r),
    y: (v) => box.h - M.b - ((v - box.yMin) / (box.yMax - box.yMin)) * (box.h - M.t - M.b),
  }
}

function ticks(min: number, max: number, target = 8): number[] {
  const raw = (max - min) / target
  const mag = 10 ** Math.floor(Math.log10(raw))
  const n = raw / mag
  const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * mag
  const out: number[] = []
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}

/** Builds SVG path data for y = f(x), breaking at gaps, non-finite values and jumps off-screen. */
export function curvePath(f: (x: number) => number, s: PlaneScales, samples = 600): string {
  const { xMin, xMax, yMin, yMax } = s.box
  const pad = (yMax - yMin) * 2
  let d = ""
  let pen = false
  let prev: number | null = null
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples
    const y = f(x)
    const ok = Number.isFinite(y) && y > yMin - pad && y < yMax + pad
    const jump = prev !== null && ok && Math.abs(y - prev) > (yMax - yMin) * 1.5
    if (!ok || jump) {
      pen = false
      prev = ok ? y : null
      if (!ok) continue
    }
    const cy = Math.max(Math.min(y, yMax + pad), yMin - pad)
    d += `${pen ? "L" : "M"}${s.x(x).toFixed(1)},${s.y(cy).toFixed(1)}`
    pen = true
    prev = y
  }
  return d
}

export function Plane({
  box,
  label,
  children,
  xLabel,
  yLabel,
  fmtX = (v) => String(v),
  fmtY = (v) => String(v),
}: {
  box: PlaneBox
  label: string
  children: (s: PlaneScales) => ReactNode
  xLabel?: string
  yLabel?: string
  fmtX?: (v: number) => string
  fmtY?: (v: number) => string
}) {
  const s = planeScales(box)
  const { w, h, xMin, xMax, yMin, yMax } = s.box
  const x0 = Math.min(Math.max(0, xMin), xMax)
  const y0 = Math.min(Math.max(0, yMin), yMax)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={label}>
      <defs>
        <clipPath id={`clip-${label.replace(/\W/g, "")}`}>
          <rect x={M.l} y={M.t} width={w - M.l - M.r} height={h - M.t - M.b} />
        </clipPath>
      </defs>
      {ticks(xMin, xMax).map((t) => (
        <g key={`x${t}`}>
          <line x1={s.x(t)} x2={s.x(t)} y1={M.t} y2={h - M.b} stroke="var(--viz-grid)" />
          <text x={s.x(t)} y={h - M.b + 14} textAnchor="middle" fontSize="10" fill="var(--viz-axis)">
            {fmtX(t)}
          </text>
        </g>
      ))}
      {ticks(yMin, yMax, 6).map((t) => (
        <g key={`y${t}`}>
          <line x1={M.l} x2={w - M.r} y1={s.y(t)} y2={s.y(t)} stroke="var(--viz-grid)" />
          <text x={M.l - 5} y={s.y(t) + 3.5} textAnchor="end" fontSize="10" fill="var(--viz-axis)">
            {fmtY(t)}
          </text>
        </g>
      ))}
      <line x1={M.l} x2={w - M.r} y1={s.y(y0)} y2={s.y(y0)} stroke="var(--viz-axis)" strokeWidth={1.25} />
      <line x1={s.x(x0)} x2={s.x(x0)} y1={M.t} y2={h - M.b} stroke="var(--viz-axis)" strokeWidth={1.25} />
      {xLabel && (
        <text x={w - M.r} y={s.y(y0) - 5} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--viz-axis)">
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text x={s.x(x0) + 5} y={M.t + 10} fontSize="11" fontWeight="600" fill="var(--viz-axis)">
          {yLabel}
        </text>
      )}
      <g clipPath={`url(#clip-${label.replace(/\W/g, "")})`}>{children(s)}</g>
    </svg>
  )
}
