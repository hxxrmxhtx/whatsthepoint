"use client"

import { useEffect, useRef, useState } from "react"
import type { DesmosBounds, DesmosExpression } from "@/types/curriculum"

type Item = { id: string; expressions: DesmosExpression[]; bounds: DesmosBounds; squareAxes: boolean }
type Res = { id: string; img: string; errors: string[] }

/* eslint-disable @typescript-eslint/no-explicit-any */
export function DesmosAudit({ items }: { items: Item[] }) {
  const host = useRef<HTMLDivElement>(null)
  const [res, setRes] = useState<Res[]>([])
  const [done, setDone] = useState(false)
  useEffect(() => {
    const s = document.createElement("script")
    s.src = "https://www.desmos.com/api/v1.10/calculator.js?apiKey=dcb31709b452b1cf9dc26972add0fda6"
    s.onload = async () => {
      const D = (window as any).Desmos
      for (const it of items) {
        const div = document.createElement("div")
        div.style.width = "480px"
        div.style.height = "320px"
        host.current!.appendChild(div)
        const c = D.GraphingCalculator(div, { expressions: false, keypad: false, settingsMenu: false })
        const colors: Record<string, string> = { blue: D.Colors.BLUE, red: D.Colors.RED, green: D.Colors.GREEN, purple: D.Colors.PURPLE, orange: D.Colors.ORANGE, black: D.Colors.BLACK }
        c.setExpressions(
          it.expressions.map((e) =>
            Object.fromEntries(
              Object.entries({
                id: e.id,
                latex: e.latex,
                color: e.color ? colors[e.color] : undefined,
                hidden: e.hidden,
                label: e.label,
                showLabel: e.showLabel,
                lineStyle: e.lineStyle ? D.Styles[e.lineStyle] : undefined,
                sliderBounds: e.slider ? { min: String(e.slider.min), max: String(e.slider.max), step: String(e.slider.step) } : undefined,
              }).filter(([, v]) => v !== undefined),
            ),
          ),
        )
        c.setMathBounds(it.bounds)
        await new Promise((r) => setTimeout(r, 1200))
        const ea = c.expressionAnalysis || {}
        const errors: string[] = []
        for (const e of it.expressions) {
          const a = ea[e.id]
          if (a?.isError) errors.push(`${e.id}: ${a.errorMessage}`)
        }
        const img: string = await new Promise((r) =>
          c.asyncScreenshot({ width: 480, height: 320, targetPixelRatio: 1, mathBounds: it.bounds, preserveAxisNumbers: true }, (d: string) => r(d)),
        )
        c.destroy()
        div.remove()
        setRes((p) => [...p, { id: it.id, img, errors }])
      }
      setDone(true)
    }
    document.head.appendChild(s)
  }, [items])
  const bad = res.filter((r) => r.errors.length)
  return (
    <main className="p-4">
      <h1 className="text-xl font-bold">
        Desmos QA: {res.length}/{items.length} {done ? "DONE" : "running"}
      </h1>
      <section aria-label="errors">
        <p>ERRORS: {bad.length}</p>
        {bad.map((b) => (
          <p key={b.id}>
            ERR {b.id} :: {b.errors.join(" | ")}
          </p>
        ))}
      </section>
      <div className="grid grid-cols-4 gap-2">
        {res.map((r) => (
          <figure key={r.id} className="border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.img} alt={r.id} width={480} height={320} />
            <figcaption className="text-[10px]">{r.id}</figcaption>
          </figure>
        ))}
      </div>
      <div ref={host} style={{ position: "absolute", left: -9999, top: 0 }} />
    </main>
  )
}
