"use client"

import { Crosshair, RotateCcw, Radar } from "lucide-react"
import { useCallback, useMemo, useState } from "react"
import type { WidgetConfigMap } from "@/types/curriculum"
import { Btn, Feedback, Segmented, Stat } from "./primitives"

type Mode = NonNullable<WidgetConfigMap["coordinate-battleship"]["mode"]>
type Pt = { x: number; y: number }
type Ship = { name: string; cells: Pt[] }
type Shot = { x: number; y: number; hit: boolean; sonarD2?: number; viaMidpoint?: [Pt, Pt] }

const SHIP_SPECS = [
  { name: "Frigate", len: 2 },
  { name: "Submarine", len: 3 },
  { name: "Destroyer", len: 3 },
]

const key = (p: Pt) => `${p.x},${p.y}`

function placeShips(n: number): Ship[] {
  const occupied = new Set<string>()
  const ships: Ship[] = []
  for (const spec of SHIP_SPECS) {
    for (let tries = 0; tries < 500; tries++) {
      const horiz = Math.random() < 0.5
      const x0 = -n + Math.floor(Math.random() * (2 * n + 1 - (horiz ? spec.len - 1 : 0)))
      const y0 = -n + Math.floor(Math.random() * (2 * n + 1 - (horiz ? 0 : spec.len - 1)))
      const cells = Array.from({ length: spec.len }, (_, i) => ({ x: x0 + (horiz ? i : 0), y: y0 + (horiz ? 0 : i) }))
      // keep a 1-cell gap between ships so sonar readings stay unambiguous-ish
      const clash = cells.some((c) => {
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (occupied.has(key({ x: c.x + dx, y: c.y + dy }))) return true
        return false
      })
      if (clash) continue
      cells.forEach((c) => occupied.add(key(c)))
      ships.push({ name: spec.name, cells })
      break
    }
  }
  return ships
}

/** Simplify √n into a·√b for display. */
function surd(n: number): string {
  if (n === 0) return "0"
  let a = 1
  let b = n
  for (let f = Math.floor(Math.sqrt(n)); f > 1; f--) {
    if (n % (f * f) === 0) {
      a = f
      b = n / (f * f)
      break
    }
  }
  if (b === 1) return String(a)
  return `${a === 1 ? "" : a}√${b}`
}

function parsePoint(s: string): Pt | null {
  const m = s.replace(/\s+/g, "").match(/^\(?(-?\d+),(-?\d+)\)?$/)
  if (!m) return null
  return { x: Number(m[1]), y: Number(m[2]) }
}

export default function CoordinateBattleship({ mode: initialMode = "coordinates", gridSize = 6 }: WidgetConfigMap["coordinate-battleship"]) {
  const N = gridSize
  const [mode, setMode] = useState<Mode>(initialMode)
  const [ships, setShips] = useState<Ship[]>(() => placeShips(N))
  const [shots, setShots] = useState<Shot[]>([])
  const [input, setInput] = useState("")
  const [endA, setEndA] = useState("")
  const [endB, setEndB] = useState("")
  const [msg, setMsg] = useState<{ tone: "good" | "bad" | "info"; text: string } | null>(null)
  const [showRings, setShowRings] = useState(true)

  const shipCells = useMemo(() => {
    const m = new Map<string, string>()
    ships.forEach((s) => s.cells.forEach((c) => m.set(key(c), s.name)))
    return m
  }, [ships])

  const hitSet = useMemo(() => new Set(shots.filter((s) => s.hit).map(key)), [shots])
  const sunk = ships.filter((s) => s.cells.every((c) => hitSet.has(key(c))))
  const won = sunk.length === ships.length
  const hits = shots.filter((s) => s.hit).length

  const reset = useCallback(() => {
    setShips(placeShips(N))
    setShots([])
    setMsg(null)
    setInput("")
    setEndA("")
    setEndB("")
  }, [N])

  const fire = useCallback(
    (p: Pt, viaMidpoint?: [Pt, Pt]) => {
      if (won) return
      if (Math.abs(p.x) > N || Math.abs(p.y) > N) {
        setMsg({ tone: "bad", text: `(${p.x}, ${p.y}) is off the map — both coordinates must be between −${N} and ${N}.` })
        return
      }
      if (shots.some((s) => s.x === p.x && s.y === p.y)) {
        setMsg({ tone: "info", text: `You already fired at (${p.x}, ${p.y}).` })
        return
      }
      const shipName = shipCells.get(key(p))
      const hit = Boolean(shipName)
      let sonarD2: number | undefined
      if (!hit) {
        sonarD2 = Infinity
        shipCells.forEach((_, k) => {
          const [sx, sy] = k.split(",").map(Number)
          if (hitSet.has(k)) return // only report on un-hit cells
          const d2 = (sx - p.x) ** 2 + (sy - p.y) ** 2
          if (d2 < (sonarD2 as number)) sonarD2 = d2
        })
      }
      const next = [...shots, { x: p.x, y: p.y, hit, sonarD2: mode === "distance" ? sonarD2 : undefined, viaMidpoint }]
      setShots(next)
      const quadrant =
        p.x === 0 || p.y === 0 ? "on an axis" : p.x > 0 ? (p.y > 0 ? "Quadrant I" : "Quadrant IV") : p.y > 0 ? "Quadrant II" : "Quadrant III"
      if (hit) {
        const nextHits = new Set(next.filter((s) => s.hit).map(key))
        const ship = ships.find((s) => s.name === shipName)!
        const isSunk = ship.cells.every((c) => nextHits.has(key(c)))
        setMsg({ tone: "good", text: `HIT at (${p.x}, ${p.y}) ${quadrant}!${isSunk ? ` You sank the ${shipName}!` : ""}` })
      } else if (mode === "distance" && sonarD2 !== undefined && Number.isFinite(sonarD2)) {
        setMsg({
          tone: "info",
          text: `Miss at (${p.x}, ${p.y}). Sonar: nearest hidden ship part is d = √${sonarD2} = ${surd(sonarD2)} ≈ ${Math.sqrt(sonarD2).toFixed(2)} units away.`,
        })
      } else {
        setMsg({ tone: "bad", text: `Miss at (${p.x}, ${p.y}) ${quadrant}.` })
      }
    },
    [won, N, shots, shipCells, hitSet, ships, mode],
  )

  const fireMidpoint = () => {
    const a = parsePoint(endA)
    const b = parsePoint(endB)
    if (!a || !b) {
      setMsg({ tone: "bad", text: "Enter both spotter positions as (x, y) with integers." })
      return
    }
    const mx = (a.x + b.x) / 2
    const my = (a.y + b.y) / 2
    if (!Number.isInteger(mx) || !Number.isInteger(my)) {
      setMsg({
        tone: "bad",
        text: `Midpoint = ((${a.x} + ${b.x})/2, (${a.y} + ${b.y})/2) = (${mx}, ${my}). The torpedo splashed between grid lines — pick spotters whose coordinates sum to even numbers.`,
      })
      return
    }
    fire({ x: mx, y: my }, [a, b])
  }

  // ---- SVG geometry ----
  const size = 420
  const pad = 26
  const span = 2 * N
  const cell = (size - 2 * pad) / span
  const sx = (x: number) => pad + (x + N) * cell
  const sy = (y: number) => size - pad - (y + N) * cell
  const lastMid = [...shots].reverse().find((s) => s.viaMidpoint)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Game mode"
          value={mode}
          onChange={(m) => {
            setMode(m)
            setMsg(null)
          }}
          options={[
            { value: "coordinates", label: "Classic (x, y)" },
            { value: "distance", label: "Sonar · Distance" },
            { value: "midpoint", label: "Spotters · Midpoint" },
          ]}
        />
        <Btn variant="secondary" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> New fleet
        </Btn>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div className="rounded-xl border border-border bg-viz-surface p-2">
          <svg viewBox={`0 0 ${size} ${size}`} className="h-auto w-full touch-manipulation select-none" role="img" aria-label="Coordinate grid game board">
            <defs>
              <clipPath id="board-clip">
                <rect x={pad} y={pad} width={size - 2 * pad} height={size - 2 * pad} rx={6} />
              </clipPath>
            </defs>
            {/* water */}
            <rect x={pad} y={pad} width={size - 2 * pad} height={size - 2 * pad} fill="var(--viz-water)" opacity={0.35} rx={6} />
            {/* grid */}
            {Array.from({ length: span + 1 }, (_, i) => i - N).map((v) => (
              <g key={v}>
                <line x1={sx(v)} y1={sy(-N)} x2={sx(v)} y2={sy(N)} stroke="var(--viz-grid)" strokeWidth={1} />
                <line x1={sx(-N)} y1={sy(v)} x2={sx(N)} y2={sy(v)} stroke="var(--viz-grid)" strokeWidth={1} />
                {v !== 0 && (
                  <>
                    <text x={sx(v)} y={sy(0) + 13} fontSize="9" textAnchor="middle" fill="var(--viz-axis)">
                      {v}
                    </text>
                    <text x={sx(0) - 6} y={sy(v) + 3} fontSize="9" textAnchor="end" fill="var(--viz-axis)">
                      {v}
                    </text>
                  </>
                )}
              </g>
            ))}
            {/* axes */}
            <line x1={sx(-N)} y1={sy(0)} x2={sx(N)} y2={sy(0)} stroke="var(--viz-axis)" strokeWidth={1.75} />
            <line x1={sx(0)} y1={sy(-N)} x2={sx(0)} y2={sy(N)} stroke="var(--viz-axis)" strokeWidth={1.75} />
            <text x={sx(N) + 4} y={sy(0) + 4} fontSize="11" fill="var(--viz-axis)" fontStyle="italic">
              x
            </text>
            <text x={sx(0) + 4} y={sy(N) - 6} fontSize="11" fill="var(--viz-axis)" fontStyle="italic">
              y
            </text>

            {/* sonar rings */}
            <g clipPath="url(#board-clip)">
            {mode === "distance" &&
              showRings &&
              shots
                .filter((s) => !s.hit && s.sonarD2 !== undefined && Number.isFinite(s.sonarD2))
                .map((s, i) => (
                  <circle
                    key={`r${i}`}
                    cx={sx(s.x)}
                    cy={sy(s.y)}
                    r={Math.sqrt(s.sonarD2!) * cell}
                    fill="none"
                    stroke="var(--viz-4)"
                    strokeWidth={1.5}
                    strokeDasharray="5 4"
                    opacity={0.75}
                  />
                ))}
            </g>

            {/* midpoint segment */}
            {lastMid?.viaMidpoint && (
              <g>
                <line
                  x1={sx(lastMid.viaMidpoint[0].x)}
                  y1={sy(lastMid.viaMidpoint[0].y)}
                  x2={sx(lastMid.viaMidpoint[1].x)}
                  y2={sy(lastMid.viaMidpoint[1].y)}
                  stroke="var(--viz-2)"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                />
                {lastMid.viaMidpoint.map((p, i) => (
                  <rect key={i} x={sx(p.x) - 5} y={sy(p.y) - 5} width={10} height={10} fill="var(--viz-2)" rx={2} />
                ))}
              </g>
            )}

            {/* sunk ships revealed, or all ships after win */}
            {ships
              .filter((s) => won || sunk.includes(s))
              .map((s) => (
                <g key={s.name}>
                  {s.cells.map((c) => (
                    <rect
                      key={key(c)}
                      x={sx(c.x) - cell * 0.38}
                      y={sy(c.y) - cell * 0.38}
                      width={cell * 0.76}
                      height={cell * 0.76}
                      rx={4}
                      fill="var(--viz-1)"
                      opacity={0.35}
                    />
                  ))}
                </g>
              ))}

            {/* shots */}
            {shots.map((s, i) =>
              s.hit ? (
                <g key={i} aria-label={`hit ${s.x},${s.y}`}>
                  <circle cx={sx(s.x)} cy={sy(s.y)} r={cell * 0.34} fill="var(--danger)" />
                  <path
                    d={`M${sx(s.x) - 5} ${sy(s.y) - 5} L${sx(s.x) + 5} ${sy(s.y) + 5} M${sx(s.x) + 5} ${sy(s.y) - 5} L${sx(s.x) - 5} ${sy(s.y) + 5}`}
                    stroke="var(--card)"
                    strokeWidth={2}
                  />
                </g>
              ) : (
                <circle key={i} cx={sx(s.x)} cy={sy(s.y)} r={cell * 0.18} fill="var(--viz-axis)" opacity={0.85} />
              ),
            )}

            {/* clickable intersections (classic + sonar modes) */}
            {mode !== "midpoint" &&
              !won &&
              Array.from({ length: span + 1 }, (_, i) => i - N).flatMap((x) =>
                Array.from({ length: span + 1 }, (_, j) => j - N).map((y) => (
                  <circle
                    key={`h${x},${y}`}
                    cx={sx(x)}
                    cy={sy(y)}
                    r={cell * 0.45}
                    fill="transparent"
                    className="cursor-crosshair hover:fill-[color-mix(in_oklab,var(--primary)_25%,transparent)]"
                    onClick={() => fire({ x, y })}
                  >
                    <title>{`(${x}, ${y})`}</title>
                  </circle>
                )),
              )}
          </svg>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <Stat label="Shots" value={shots.length} />
            <Stat label="Hits" value={hits} tone="accent" />
            <Stat label="Ships sunk" value={`${sunk.length}/${ships.length}`} tone={won ? "good" : "default"} />
          </div>

          {mode === "midpoint" ? (
            <form
              className="space-y-2 rounded-xl border border-border bg-card p-3"
              onSubmit={(e) => {
                e.preventDefault()
                fireMidpoint()
              }}
            >
              <p className="text-sm text-muted-foreground">
                Two spotter boats stand at A and B. Your torpedo lands at the <strong className="text-foreground">midpoint</strong> of AB.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs font-semibold text-muted-foreground">
                  Spotter A
                  <input
                    value={endA}
                    onChange={(e) => setEndA(e.target.value)}
                    placeholder="(-4, 2)"
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm text-foreground"
                  />
                </label>
                <label className="text-xs font-semibold text-muted-foreground">
                  Spotter B
                  <input
                    value={endB}
                    onChange={(e) => setEndB(e.target.value)}
                    placeholder="(2, 6)"
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm text-foreground"
                  />
                </label>
              </div>
              <Btn type="submit" disabled={won} className="w-full">
                <Crosshair className="h-4 w-4" aria-hidden="true" /> Fire at midpoint
              </Btn>
            </form>
          ) : (
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                const p = parsePoint(input)
                if (!p) setMsg({ tone: "bad", text: "Type a point like (3, -2)." })
                else fire(p)
                setInput("")
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type (x, y) or tap the grid"
                aria-label="Target coordinate"
                className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm text-foreground"
              />
              <Btn type="submit" disabled={won}>
                <Crosshair className="h-4 w-4" aria-hidden="true" /> Fire
              </Btn>
            </form>
          )}

          {mode === "distance" && (
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" checked={showRings} onChange={(e) => setShowRings(e.target.checked)} />
              <Radar className="h-4 w-4" aria-hidden="true" /> Draw sonar circles (radius = distance)
            </label>
          )}

          {won ? (
            <Feedback tone="good">
              Fleet destroyed in {shots.length} shots ({Math.round((hits / shots.length) * 100)}% accuracy). Can you beat it?
            </Feedback>
          ) : msg ? (
            <Feedback tone={msg.tone}>{msg.text}</Feedback>
          ) : (
            <Feedback tone="info">
              {mode === "coordinates" && "Three ships (lengths 2, 3, 3) hide on lattice points. Call out coordinates to find them."}
              {mode === "distance" && "Every miss returns a sonar reading: the distance formula to the nearest hidden ship part. Use the circles to triangulate, just like GPS."}
              {mode === "midpoint" && "Choose two spotter positions so the midpoint of the segment lands exactly on your target."}
            </Feedback>
          )}

          <div className="rounded-xl border border-border bg-muted/50 p-3 font-mono text-xs leading-relaxed text-muted-foreground">
            {mode === "distance" ? (
              <>d = √[(x₂ − x₁)² + (y₂ − y₁)²]</>
            ) : mode === "midpoint" ? (
              <>M = ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )</>
            ) : (
              <>Point (x, y): move x across, then y up/down from the origin (0, 0).</>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
