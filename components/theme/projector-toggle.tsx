"use client"

import { Presentation } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const KEY = "wtp-projector"

/** Enlarges all type by ~18% for classroom projection. Persists per browser. */
export function ProjectorToggle({ className }: { className?: string }) {
  const [on, setOn] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY) === "on"
      setOn(saved)
      document.documentElement.dataset.projector = saved ? "on" : "off"
    } catch {
      /* storage unavailable — default off */
    }
  }, [])

  const toggle = () => {
    const next = !on
    setOn(next)
    document.documentElement.dataset.projector = next ? "on" : "off"
    try {
      window.localStorage.setItem(KEY, next ? "on" : "off")
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      title="Projector mode: larger text for the back of the classroom"
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full border border-border px-3 text-sm font-medium transition-colors",
        on ? "border-primary bg-primary-soft text-primary" : "bg-muted text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <Presentation className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Projector</span>
    </button>
  )
}
