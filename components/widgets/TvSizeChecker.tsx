"use client"

import { useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Feedback, Segmented, Slider, Stat } from "./primitives"

const RATIOS = { "16:9": [16, 9], "4:3": [4, 3], "21:9": [21, 9] } as const
type Ratio = keyof typeof RATIOS
const IN_TO_CM = 2.54

export default function TvSizeChecker(cfg: WidgetConfigMap["tv-size-checker"]) {
  const [diag, setDiag] = useState(cfg.diagonal ?? 65)
  const [ratio, setRatio] = useState<Ratio>("16:9")
  const [bezel, setBezel] = useState(1)
  const [cabW, setCabW] = useState(cfg.cabinetWidthCm ?? 140)
  const [cabH, setCabH] = useState(cfg.cabinetHeightCm ?? 90)

  const [a, b] = RATIOS[ratio]
  const k = diag / Math.hypot(a, b) // inches per ratio unit
  const wIn = a * k
  const hIn = b * k
  const wCm = wIn * IN_TO_CM + 2 * bezel
  const hCm = hIn * IN_TO_CM + 2 * bezel
  const fitsW = wCm <= cabW
  const fitsH = hCm <= cabH
  const fits = fitsW && fitsH
  const areaIn2 = wIn * hIn

  // Drawing: scale so cabinet or TV fits in 520 × 300
  const maxW = Math.max(cabW, wCm)
  const maxH = Math.max(cabH, hCm)
  const sc = Math.min(480 / maxW, 260 / maxH)
  const ox = 20
  const oy = 20
  const tvX = ox
  const tvY = oy + (maxH - hCm) * sc
  const scrX = tvX + bezel * sc
  const scrY = tvY + bezel * sc
  const scrW = wIn * IN_TO_CM * sc
  const scrH = hIn * IN_TO_CM * sc

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        TVs are sold by their <strong className="text-foreground">diagonal</strong>, measured in inches. The Pythagorean theorem turns that one number into the real width
        and height. Will it fit in the cabinet?
      </p>
      <div className="rounded-xl border border-border bg-viz-surface p-2">
        <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label={`A ${diag}-inch ${ratio} TV is ${wCm.toFixed(0)} by ${hCm.toFixed(0)} cm; the cabinet is ${cabW} by ${cabH} cm`}>
          <rect x={ox} y={oy + (maxH - cabH) * sc} width={cabW * sc} height={cabH * sc} fill="none" stroke="var(--viz-axis)" strokeWidth="3" strokeDasharray="8 5" />
          <text x={ox + cabW * sc - 4} y={oy + (maxH - cabH) * sc + 14} textAnchor="end" fontSize="11" fontWeight="700" fill="var(--viz-axis)">
            cabinet {cabW} × {cabH} cm
          </text>
          <rect x={tvX} y={tvY} width={wCm * sc} height={hCm * sc} rx="4" fill="var(--foreground)" opacity={0.85} />
          <rect x={scrX} y={scrY} width={scrW} height={scrH} fill={fits ? "var(--viz-3)" : "var(--danger)"} opacity={0.55} />
          <line x1={scrX} y1={scrY + scrH} x2={scrX + scrW} y2={scrY} stroke="var(--card)" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x={scrX + scrW / 2} y={scrY + scrH / 2 - 6} textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--card)">
            {diag}″ diagonal
          </text>
          <text x={scrX + scrW / 2} y={scrY + scrH - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--card)">
            {wIn.toFixed(1)}″ × {hIn.toFixed(1)}″
          </text>
        </svg>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <Segmented label="Aspect ratio" value={ratio} onChange={setRatio} options={(Object.keys(RATIOS) as Ratio[]).map((r) => ({ value: r, label: r }))} />
          <Slider id="tv-d" label="Advertised size (diagonal)" value={diag} min={24} max={85} step={1} onChange={setDiag} format={(v) => `${v} in`} />
          <Slider id="tv-bz" label="Bezel (frame) on each side" value={bezel} min={0} max={4} step={0.5} onChange={setBezel} format={(v) => `${v} cm`} />
        </div>
        <div className="space-y-3">
          <Slider id="tv-cw" label="Cabinet opening width" value={cabW} min={60} max={220} step={1} onChange={setCabW} format={(v) => `${v} cm`} />
          <Slider id="tv-ch" label="Cabinet opening height" value={cabH} min={40} max={140} step={1} onChange={setCabH} format={(v) => `${v} cm`} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Screen width" value={`${wIn.toFixed(1)} in`} sub={`= ${(wIn * IN_TO_CM).toFixed(1)} cm`} />
        <Stat label="Screen height" value={`${hIn.toFixed(1)} in`} sub={`= ${(hIn * IN_TO_CM).toFixed(1)} cm`} />
        <Stat label="TV with bezel" value={`${wCm.toFixed(0)} × ${hCm.toFixed(0)} cm`} tone={fits ? "good" : "bad"} />
        <Stat label="Screen area" value={`${areaIn2.toFixed(0)} in²`} />
      </div>
      <Feedback tone={fits ? "good" : "bad"}>
        {fits
          ? `It fits, with ${(cabW - wCm).toFixed(1)} cm to spare in width and ${(cabH - hCm).toFixed(1)} cm in height.`
          : `Too ${!fitsW && !fitsH ? "wide and too tall" : !fitsW ? `wide by ${(wCm - cabW).toFixed(1)} cm` : `tall by ${(hCm - cabH).toFixed(1)} cm`}. Using ${a}² + ${b}² = c², each ratio unit is ${diag} ÷ √${a * a + b * b} ≈ ${k.toFixed(2)} in, so the width is ${a} × ${k.toFixed(2)} ≈ ${wIn.toFixed(1)} in.`}
      </Feedback>
    </div>
  )
}
