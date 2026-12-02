"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { SECTIONS } from "./sections"

/** Sticky jump bar with scroll-spy across the six sections. */
export function SectionNav() {
  const [active, setActive] = useState("why")

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <nav aria-label="Topic sections" className="sticky top-[6.6rem] z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <ol className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:px-6">
        {SECTIONS.map((s) => {
          const on = active === s.id
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-colors",
                  on ? "bg-card text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <s.Icon className="h-4 w-4" style={{ color: s.color }} aria-hidden="true" />
                <span className="font-mono text-xs opacity-60">{s.n}</span>
                {s.short}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
