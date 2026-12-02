"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"
import type { SearchEntry } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { ProjectorToggle } from "@/components/theme/projector-toggle"
import { SearchDialog } from "./SearchDialog"

export function SiteHeader({ courses, searchIndex }: { courses: { id: string; label: string; code: string }[]; searchIndex: SearchEntry[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Keyboard shortcut: "/" or Ctrl/⌘+K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const activeCourse = (() => {
    const m = pathname.match(/^\/course\/([^/]+)/)
    if (m) return m[1]
    const t = pathname.match(/^\/topic\/([^/]+)/)
    if (t) return searchIndex.find((e) => e.id === t[1])?.courseId ?? null
    return null
  })()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-base font-extrabold tracking-tight text-foreground sm:text-lg">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
          </span>
          What&apos;s the Point?
        </Link>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="ml-auto flex h-9 min-w-0 items-center gap-2 rounded-full border border-border bg-muted px-3 text-sm text-muted-foreground transition-colors hover:text-foreground md:w-72"
          aria-label="Search topics"
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden truncate md:inline">Search any topic, unit or tag…</span>
          <kbd className="ml-auto hidden rounded border border-border bg-card px-1.5 font-mono text-[11px] md:inline">/</kbd>
        </button>
        <ProjectorToggle />
        <ThemeToggle className="hidden sm:inline-flex" />
      </div>

      <nav aria-label="Courses" className="mx-auto max-w-7xl px-2 sm:px-4">
        <ul className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none]">
          {courses.map((c) => {
            const active = activeCourse === c.id
            return (
              <li key={c.id} className="shrink-0" data-course={c.id}>
                <Link
                  href={`/course/${c.id}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors",
                    active ? "bg-card text-foreground shadow-sm ring-1 ring-border" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <span className={cn("mr-1.5 inline-block h-2 w-2 rounded-full bg-course align-middle", !active && "opacity-70")} aria-hidden="true" />
                  {c.label}
                </Link>
              </li>
            )
          })}
          <li className="shrink-0 sm:hidden">
            <ThemeToggle />
          </li>
        </ul>
      </nav>

      <SearchDialog open={open} onClose={() => setOpen(false)} index={searchIndex} />
    </header>
  )
}
