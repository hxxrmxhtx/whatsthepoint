"use client"

import { useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { fmtMoney } from "@/lib/utils"
import { Axes, compactMoney, makeScales, niceTicks, type Frame } from "./chart"
import { Feedback, Segmented, Slider, Stat, Swatch } from "./primitives"

type Preset = { key: string; label: string; scenario: string; fixed: number; price: number; cost: number; unit: string; expected: number }

const PRESETS: Preset[] = [
  { key: "dance", label: "School dance", scenario: "Semi-formal: DJ + hall rental, tickets sold at the door", fixed: 1800, price: 15, cost: 4, unit: "tickets", expected: 220 },
  { key: "truck", label: "Food truck", scenario: "Daily permit + truck lease; each taco has ingredient cost", fixed: 650, price: 6, cost: 2.25, unit: "tacos", expected: 240 },
  { key: "merch", label: "Hoodie fundraiser", scenario: "Screen-printing setup fee, then a blank hoodie cost each", fixed: 400, price: 45, cost: 22, unit: "hoodies", expected: 30 },
]

export default function BreakEvenSimulator(cfg: WidgetConfigMap["break-even-simulator"]) {
  const custom: Preset | null =
    cfg.fixedCost !== undefined && cfg.pricePerUnit !== undefined && cfg.costPerUnit !== undefined
      ? {
          key: "custom",
          label: "This problem",
          scenario: cfg.scenario ?? "Custom scenario",
          fixed: cfg.fixedCost,
          price: cfg.pricePerUnit,
          cost: cfg.costPerUnit,
          unit: cfg.unitLabel ?? "units",
          expected: Math.round((cfg.fixedCost / Math.max(cfg.pricePerUnit - cfg.costPerUnit, 1)) * 1.3),
        }
      : null
  const presets = custom ? [custom, ...PRESETS] : PRESETS
  const [presetKey, setPresetKey] = useState(presets[0].key)
  const p0 = presets.find((p) => p.key === presetKey) ?? presets[0]

  const [fixed, setFixed] = useState(p0.fixed)
  const [price, setPrice] = useState(p0.price)
  const [cost, setCost] = useState(p0.cost)
  const [sold, setSold] = useState(p0.expected)

  const choose = (k: string) => {
    const p = presets.find((x) => x.key === k)!
    setPresetKey(k)
    setFixed(p.fixed)
    setPrice(p.price)
    setCost(p.cost)
    setSold(p.expected)
  }

  const margin = price - cost
  const breakEven = margin > 0 ? fixed / margin : Infinity
  const breakEvenWhole = Number.isFinite(breakEven) ? Math.ceil(breakEven - 1e-9) : Infinity
  const profit = price * sold - (fixed + cost * sold)

  const priceMax = Math.max(60, Math.ceil(p0.price * 2.5))
  const xMaxUnits = useMemo(() => {
    const base = Number.isFinite(breakEven) ? Math.max(breakEven * 1.8, sold * 1.15) : sold * 1.5
    return Math.max(10, Math.ceil(base / 10) * 10)
  }, [breakEven, sold])

  const yMax = Math.max(price * xMaxUnits, fixed + cost * xMaxUnits) * 1.05
  const frame: Frame = { w: 560, h: 300, m: { t: 14, r: 16, b: 38, l: 58 }, xMax: xMaxUnits, yMin: 0, yMax }
  const s = makeScales(frame)

  const lineC = `M${s.x(0)},${s.y(fixed)} L${s.x(xMaxUnits)},${s.y(fixed + cost * xMaxUnits)}`
  const lineR = `M${s.x(0)},${s.y(0)} L${s.x(xMaxUnits)},${s.y(price * xMaxUnits)}`
  const xs = Number.isFinite(breakEven) && breakEven <= xMaxUnits ? breakEven : null

  // Shaded loss (before BE) and profit (after BE) regions between the lines
  const lossPoly =
    xs !== null
      ? `${s.x(0)},${s.y(fixed)} ${s.x(xs)},${s.y(price * xs)} ${s.x(0)},${s.y(0)}`
      : `${s.x(0)},${s.y(fixed)} ${s.x(xMaxUnits)},${s.y(fixed + cost * xMaxUnits)} ${s.x(xMaxUnits)},${s.y(price * xMaxUnits)} ${s.x(0)},${s.y(0)}`
  const profitPoly =
    xs !== null
      ? `${s.x(xs)},${s.y(price * xs)} ${s.x(xMaxUnits)},${s.y(price * xMaxUnits)} ${s.x(xMaxUnits)},${s.y(fixed + cost * xMaxUnits)}`
      : ""

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Segmented label="Scenario" value={presetKey} onChange={choose} options={presets.map((p) => ({ value: p.key, label: p.label }))} />
      </div>
      <p className="text-sm text-muted-foreground">{p0.scenario}</p>

      <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,560px)]">
        <div className="space-y-4">
          <Slider id="be-fixed" label="Fixed costs (paid no matter what)" value={fixed} min={0} max={Math.max(5000, p0.fixed * 2)} step={50} onChange={setFixed} format={(v) => fmtMoney(v)} />
          <Slider id="be-price" label={`Selling price per ${p0.unit.replace(/s$/, "")}`} value={price} min={1} max={priceMax} step={0.25} onChange={setPrice} format={(v) => fmtMoney(v, 2)} />
          <Slider id="be-cost" label={`Variable cost per ${p0.unit.replace(/s$/, "")}`} value={cost} min={0} max={priceMax} step={0.25} onChange={setCost} format={(v) => fmtMoney(v, 2)} />
          <Slider id="be-sold" label={`Expected ${p0.unit} sold`} value={sold} min={0} max={Math.max(50, Math.round(p0.expected * 3))} step={1} onChange={setSold} />
        </div>

        <div className="space-y-2">
          <div className="rounded-xl border border-border bg-viz-surface p-2">
            <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className="h-auto w-full" role="img" aria-label="Cost and revenue lines with break-even point">
              <Axes frame={frame} xTicks={niceTicks(xMaxUnits, 6)} yTicks={niceTicks(yMax, 5)} xLabel={`Number of ${p0.unit} (x)`} yLabel="Dollars" fmtY={compactMoney} />
              <polygon points={lossPoly} fill="var(--danger)" opacity={0.12} />
              {profitPoly && <polygon points={profitPoly} fill="var(--success)" opacity={0.14} />}
              <path d={lineC} stroke="var(--viz-2)" strokeWidth={3} fill="none" />
              <path d={lineR} stroke="var(--viz-1)" strokeWidth={3} fill="none" />
              {/* expected sales marker */}
              {sold <= xMaxUnits && (
                <g>
                  <line x1={s.x(sold)} x2={s.x(sold)} y1={frame.m.t} y2={frame.h - frame.m.b} stroke="var(--viz-axis)" strokeDasharray="4 4" />
                  <text x={s.x(sold) + 4} y={frame.m.t + 10} fontSize="10" fill="var(--viz-axis)">
                    expected
                  </text>
                </g>
              )}
              {xs !== null && (
                <g>
                  <circle cx={s.x(xs)} cy={s.y(price * xs)} r={6} fill="var(--card)" stroke="var(--foreground)" strokeWidth={2.5} />
                  <text x={s.x(xs) - 8} y={s.y(price * xs) - 12} fontSize="11" fontWeight="700" textAnchor="end" fill="var(--foreground)">
                    Break-even ({breakEven.toFixed(1)}, {compactMoney(price * breakEven)})
                  </text>
                </g>
              )}
            </svg>
          </div>
          <div className="flex flex-wrap gap-4 px-1">
            <Swatch color="var(--viz-2)" label={`Cost  C = ${fixed} + ${cost}x`} />
            <Swatch color="var(--viz-1)" label={`Revenue  R = ${price}x`} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label="Profit per unit" value={fmtMoney(margin, 2)} tone={margin > 0 ? "accent" : "bad"} sub="price − variable cost" />
        <Stat label="Break-even" value={Number.isFinite(breakEvenWhole) ? `${breakEvenWhole} ${p0.unit}` : "never"} tone="accent" sub={Number.isFinite(breakEven) ? `x = ${fixed} ÷ ${margin.toFixed(2)}` : "price ≤ cost"} />
        <Stat label={`Profit at ${sold}`} value={fmtMoney(profit)} tone={profit >= 0 ? "good" : "bad"} />
        <Stat label="Revenue at break-even" value={Number.isFinite(breakEven) ? fmtMoney(price * breakEven) : "—"} />
      </div>

      {margin <= 0 ? (
        <Feedback tone="bad">Each sale loses money (price ≤ variable cost). The lines never cross: no amount of volume fixes this. Raise the price or cut the per-unit cost.</Feedback>
      ) : profit >= 0 ? (
        <Feedback tone="good">
          Selling {sold} {p0.unit} clears break-even by {sold - breakEvenWhole} {p0.unit}. Solving the system {fixed} + {cost}x = {price}x gives x ≈ {breakEven.toFixed(2)}.
        </Feedback>
      ) : (
        <Feedback tone="bad">
          Short by {breakEvenWhole - sold} {p0.unit}. You need {breakEvenWhole} sales before the revenue line climbs above the cost line.
        </Feedback>
      )}
    </div>
  )
}
