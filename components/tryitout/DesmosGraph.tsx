"use client"

import { ExternalLink, Maximize, RefreshCw } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"
import type { DesmosBounds, DesmosExpression } from "@/types/curriculum"

// Desmos' public demo key (from the API docs). Replace with a school-issued key for production scale.
// Set NEXT_PUBLIC_DESMOS_API_KEY in Vercel (free key: https://www.desmos.com/my-api) to remove the "Trial Key" notice.
// Falls back to Desmos's public demo key so graphs always load.
const DESMOS_KEY = process.env.NEXT_PUBLIC_DESMOS_API_KEY || "dcb31709b452b1cf9dc26972add0fda6"
const DESMOS_SRC = `https://www.desmos.com/api/v1.10/calculator.js?apiKey=${DESMOS_KEY}`

/* Minimal typing of the slice of the Desmos API we use. */
interface DesmosCalc {
  graphpaperBounds: { pixelCoordinates: { width: number; height: number } }
  setExpressions(e: Record<string, unknown>[]): void
  setMathBounds(b: DesmosBounds): void
  updateSettings(s: Record<string, unknown>): void
  resize(): void
  destroy(): void
}
interface DesmosGlobal {
  GraphingCalculator(el: HTMLElement, opts: Record<string, unknown>): DesmosCalc
  Colors: Record<string, string>
  Styles: Record<string, string>
}
declare global {
  interface Window {
    Desmos?: DesmosGlobal
  }
}

let loader: Promise<DesmosGlobal> | null = null
function loadDesmos(): Promise<DesmosGlobal> {
  if (window.Desmos) return Promise.resolve(window.Desmos)
  if (loader) return loader
  loader = new Promise((resolve, reject) => {
    const s = document.createElement("script")
    s.src = DESMOS_SRC
    s.async = true
    s.onload = () => (window.Desmos ? resolve(window.Desmos) : reject(new Error("Desmos missing")))
    s.onerror = () => {
      loader = null
      reject(new Error("Failed to load Desmos"))
    }
    document.head.appendChild(s)
  })
  return loader
}

/** Throws during development if bounds would produce an empty/inverted viewport. */
export function assertBounds(b: DesmosBounds) {
  if (!(b.right > b.left && b.top > b.bottom)) {
    throw new Error(`Invalid Desmos bounds ${JSON.stringify(b)}`)
  }
}

/** Expand a bounds box to match a pixel aspect ratio while keeping the whole box visible. */
function fitSquare(b: DesmosBounds, pxW: number, pxH: number): DesmosBounds {
  if (pxW <= 0 || pxH <= 0) return b
  const w = b.right - b.left
  const h = b.top - b.bottom
  const cx = (b.left + b.right) / 2
  const cy = (b.bottom + b.top) / 2
  const target = pxW / pxH
  if (w / h < target) {
    const nw = h * target
    return { left: cx - nw / 2, right: cx + nw / 2, bottom: b.bottom, top: b.top }
  }
  const nh = w / target
  return { left: b.left, right: b.right, bottom: cy - nh / 2, top: cy + nh / 2 }
}

export function DesmosGraph({
  expressions,
  bounds,
  label,
  squareAxes = false,
}: {
  expressions: DesmosExpression[]
  bounds: DesmosBounds
  label: string
  squareAxes?: boolean
}) {
  assertBounds(bounds)
  const el = useRef<HTMLDivElement>(null)
  const calc = useRef<DesmosCalc | null>(null)
  const { resolvedTheme } = useTheme()
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  const frame = (c: DesmosCalc) => {
    if (!squareAxes) {
      c.setMathBounds(bounds)
      return
    }
    const { width, height } = c.graphpaperBounds.pixelCoordinates
    c.setMathBounds(fitSquare(bounds, width, height))
  }

  useEffect(() => {
    let cancelled = false
    loadDesmos()
      .then((D) => {
        if (cancelled || !el.current) return
        const c = D.GraphingCalculator(el.current, {
          keypad: false,
          expressions: true,
          expressionsCollapsed: false,
          settingsMenu: false,
          zoomButtons: true,
          border: false,
          invertedColors: document.documentElement.classList.contains("dark"),
          fontSize: 15,
        })
        const colorMap: Record<string, string> = {
          blue: D.Colors.BLUE,
          red: D.Colors.RED,
          green: D.Colors.GREEN,
          purple: D.Colors.PURPLE,
          orange: D.Colors.ORANGE,
          black: D.Colors.BLACK,
        }
        c.setExpressions(
          // Desmos treats a present-but-undefined key as a value ("undefined" label),
          // so only include optional keys that are actually set.
          expressions.map((e) =>
            Object.fromEntries(
              Object.entries({
                id: e.id,
                latex: e.latex,
                color: e.color ? colorMap[e.color] : undefined,
                hidden: e.hidden,
                label: e.label,
                showLabel: e.showLabel,
                pointStyle: e.pointStyle ? D.Styles[e.pointStyle] : undefined,
                lineStyle: e.lineStyle ? D.Styles[e.lineStyle] : undefined,
                sliderBounds: e.slider ? { min: String(e.slider.min), max: String(e.slider.max), step: String(e.slider.step) } : undefined,
              }).filter(([, v]) => v !== undefined),
            ),
          ),
        )
        calc.current = c
        frame(c)
        setStatus("ready")
      })
      .catch(() => !cancelled && setStatus("error"))
    return () => {
      cancelled = true
      calc.current?.destroy()
      calc.current = null
    }
    // expressions/bounds are static per topic page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Re-theme live whenever the site theme changes.
  useEffect(() => {
    calc.current?.updateSettings({ invertedColors: resolvedTheme === "dark" })
  }, [resolvedTheme, status])

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-xl border border-border bg-card">
        <div ref={el} className="h-[420px] w-full md:h-[480px]" role="application" aria-label={label} />
        {status !== "ready" && (
          <div className="absolute inset-0 grid place-items-center bg-card p-6 text-center text-sm text-muted-foreground">
            {status === "loading" ? (
              "Loading Desmos graph…"
            ) : (
              <div className="space-y-3">
                <p>Desmos couldn't load (school network filters sometimes block it).</p>
                <p className="font-mono text-xs">{expressions.filter((e) => !e.hidden).map((e) => e.latex).join("   ·   ")}</p>
                <a
                  href="https://www.desmos.com/calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Open desmos.com/calculator <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
      {status === "ready" && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => calc.current && frame(calc.current)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> Reset view
          </button>
          <button
            type="button"
            onClick={() =>
              el.current?.requestFullscreen?.().then(() => {
                calc.current?.resize()
                if (calc.current) frame(calc.current)
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
          >
            <Maximize className="h-3.5 w-3.5" aria-hidden="true" /> Full screen
          </button>
        </div>
      )}
    </div>
  )
}
