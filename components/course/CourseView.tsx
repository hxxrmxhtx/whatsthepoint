"use client"

import { Check, ChevronDown, ChevronsDownUp, ChevronsUpDown, Circle, ListChecks, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"
import type { CourseId, TopicLevel } from "@/types/curriculum"
import { cn } from "@/lib/utils"
import { TopicCard, type TopicCardData } from "@/components/topic/TopicCard"

export interface CourseViewData {
  id: CourseId
  code: string
  name: string
  grade: string
  pathway: string
  description: string
  stats: { units: number; topics: number; enriched: number; unitsWithTopics: number }
  units: {
    id: string
    number: number | null
    title: string
    kind: TopicLevel
    motivation: string
    expectations: { text: string; covered: boolean }[]
    topics: TopicCardData[]
  }[]
}

const ENRICHED_KEY = "wtp-show-enriched"

export function CourseView({ course }: { course: CourseViewData }) {
  const [showEnriched, setShowEnriched] = useState(true)
  const [open, setOpen] = useState<Record<string, boolean>>(() => Object.fromEntries(course.units.map((u) => [u.id, true])))

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(ENRICHED_KEY)
      if (v !== null) setShowEnriched(v === "1")
    } catch {
      /* ignore */
    }
  }, [])

  const toggleEnriched = () => {
    const next = !showEnriched
    setShowEnriched(next)
    try {
      window.localStorage.setItem(ENRICHED_KEY, next ? "1" : "0")
    } catch {
      /* ignore */
    }
  }

  const units = course.units.filter((u) => showEnriched || u.kind === "core")
  const allOpen = units.every((u) => open[u.id])
  const setAll = (v: boolean) => setOpen(Object.fromEntries(course.units.map((u) => [u.id, v])))

  return (
    <div data-course={course.id}>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span className="font-mono text-2xl font-black text-course">{course.code}</span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-muted-foreground">{course.grade}</span>
            <span className="text-muted-foreground">{course.pathway}</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{course.name}</h1>
          <p className="mt-2 max-w-3xl text-lg text-muted-foreground">{course.description}</p>
          <p className="mt-3 text-sm font-semibold text-muted-foreground">
            {course.stats.units} core units · {course.stats.topics} topic box{course.stats.topics === 1 ? "" : "es"} live
            {course.stats.enriched ? ` (${course.stats.enriched} enriched)` : ""}
          </p>
        </div>
      </section>

      {/* Unit jump bar + controls */}
      <div className="sticky top-[6.6rem] z-30 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2 sm:px-6">
          <nav aria-label="Jump to unit" className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
            {units.map((u) => (
              <a
                key={u.id}
                href={`#${u.id}`}
                onClick={() => setOpen((o) => ({ ...o, [u.id]: true }))}
                className="shrink-0 rounded-lg px-2.5 py-1 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {u.number === null ? "Enriched" : `Unit ${u.number}`}
                <span className="ml-1 font-mono text-xs opacity-70">{u.topics.filter((t) => showEnriched || t.level === "core").length}</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggleEnriched}
            aria-pressed={showEnriched}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-colors",
              showEnriched ? "border-warning/50 bg-warning/10 text-warning" : "border-border bg-muted text-muted-foreground",
            )}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Enriched / AP {showEnriched ? "on" : "off"}
          </button>
          <button
            type="button"
            onClick={() => setAll(!allOpen)}
            className="hidden shrink-0 items-center gap-1 rounded-full border border-border bg-muted px-3 py-1 text-xs font-bold text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            {allOpen ? <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" /> : <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />}
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        {units.map((u) => {
          const topics = u.topics.filter((t) => showEnriched || t.level === "core")
          const isOpen = open[u.id]
          const coveredCount = u.expectations.filter((e) => e.covered).length
          return (
            <section
              key={u.id}
              id={u.id}
              aria-labelledby={`${u.id}-h`}
              className={cn("scroll-mt-44 rounded-2xl border bg-card", u.kind === "enriched" ? "border-dashed border-warning/50" : "border-border")}
            >
              <button
                type="button"
                onClick={() => setOpen((o) => ({ ...o, [u.id]: !o[u.id] }))}
                aria-expanded={isOpen}
                aria-controls={`${u.id}-body`}
                className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
              >
                <span
                  className={cn(
                    "grid h-12 w-12 shrink-0 place-items-center rounded-xl font-mono text-lg font-black",
                    u.kind === "enriched" ? "bg-warning/10 text-warning" : "tint text-course",
                  )}
                  style={u.kind === "core" ? { ["--tint" as string]: "var(--course)" } : undefined}
                  aria-hidden="true"
                >
                  {u.number ?? <Sparkles className="h-5 w-5" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {u.number === null ? "Enriched / AP Extension" : `Unit ${u.number}`}
                  </span>
                  <h2 id={`${u.id}-h`} className="mt-0.5 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                    {u.title}
                  </h2>
                  <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted-foreground">{u.motivation}</span>
                  <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-muted-foreground">
                    <span>
                      {topics.length} topic box{topics.length === 1 ? "" : "es"}
                    </span>
                    <span>
                      {coveredCount}/{u.expectations.length} curriculum expectations covered
                    </span>
                  </span>
                </span>
                <ChevronDown className={cn("mt-2 h-5 w-5 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
              </button>

              {isOpen && (
                <div id={`${u.id}-body`} className="space-y-5 border-t border-border p-5 sm:p-6">
                  {topics.length > 0 ? (
                    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {topics.map((t) => (
                        <li key={t.id}>
                          <TopicCard t={t} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
                      Topic boxes for this unit are being written. The curriculum outline below shows exactly what they will cover.
                    </p>
                  )}
                  <details className="group rounded-xl border border-border bg-background/60" open={topics.length === 0}>
                    <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-bold text-foreground">
                      <ListChecks className="h-4 w-4 text-course" aria-hidden="true" /> Curriculum coverage
                      <ChevronDown className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <ul className="space-y-1.5 px-4 pb-4">
                      {u.expectations.map((e, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
                          {e.covered ? (
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="Covered" />
                          ) : (
                            <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/60" aria-label="Not yet covered" />
                          )}
                          <span className={e.covered ? "text-foreground" : "text-muted-foreground"}>{e.text}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                </div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
