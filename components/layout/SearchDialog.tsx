"use client"

import { useRouter } from "next/navigation"
import { CornerDownLeft, Search, X } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import type { SearchEntry } from "@/types/curriculum"
import { searchTopics } from "@/lib/search"
import { cn } from "@/lib/utils"
import { LevelBadge, TryModeBadge } from "@/components/ui/badges"

export function SearchDialog({ open, onClose, index }: { open: boolean; onClose: () => void; index: SearchEntry[] }) {
  const router = useRouter()
  const [q, setQ] = useState("")
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const results = useMemo(() => searchTopics(index, q).slice(0, 12), [index, q])

  useEffect(() => {
    if (!open) return
    setQ("")
    setActive(0)
    const id = window.setTimeout(() => inputRef.current?.focus(), 10)
    document.body.style.overflow = "hidden"
    return () => {
      window.clearTimeout(id)
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => setActive(0), [q])

  if (!open) return null

  const go = (e: SearchEntry) => {
    onClose()
    router.push(`/topic/${e.id}`)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-3 pt-[10vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search topics"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose()
              if (e.key === "ArrowDown") {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, results.length - 1))
              }
              if (e.key === "ArrowUp") {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              }
              if (e.key === "Enter" && results[active]) go(results[active])
            }}
            placeholder="Try “slope”, “MPM2D circles”, “passwords”, “interest”…"
            className="h-14 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            aria-label="Search query"
            aria-controls="search-results"
          />
          <button type="button" onClick={onClose} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Close search">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted-foreground">No topics match “{q}” yet.</li>}
          {results.map((r, i) => (
            <li key={r.id} role="option" aria-selected={i === active} data-course={r.courseId}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r)}
                className={cn("flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left", i === active ? "bg-muted" : "hover:bg-muted/60")}
              >
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-course" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-foreground">{r.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {r.courseCode} · {r.unitLabel}
                  </span>
                </span>
                <span className="hidden shrink-0 items-center gap-1.5 sm:flex">
                  {r.level === "enriched" && <LevelBadge />}
                  <TryModeBadge mode={r.tryMode} compact />
                </span>
                {i === active && <CornerDownLeft className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
          <kbd className="font-mono">↑↓</kbd> to move · <kbd className="font-mono">Enter</kbd> to open · <kbd className="font-mono">Esc</kbd> to close
        </div>
      </div>
    </div>
  )
}
