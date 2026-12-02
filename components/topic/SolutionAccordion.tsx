"use client"

import { ChevronDown, ListOrdered, StepForward } from "lucide-react"
import { useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Collapsible step-by-step solution. Steps are pre-rendered on the server (KaTeX)
 * and revealed one at a time, which suits teachers working through it live.
 */
export function SolutionAccordion({ steps, answer }: { steps: ReactNode[]; answer: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(1)
  const all = shown >= steps.length

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left sm:px-5"
      >
        <ListOrdered className="h-5 w-5 text-sec-action" aria-hidden="true" />
        <span className="flex-1 font-bold text-card-foreground">Step-by-Step Solution</span>
        <span className="text-xs font-semibold text-muted-foreground">{steps.length} steps</span>
        <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <div className="border-t border-border px-4 pb-5 pt-4 sm:px-5">
          <ol className="space-y-4">
            {steps.slice(0, shown).map((s, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className="tint grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-sm font-bold text-sec-action"
                  style={{ ["--tint" as string]: "var(--sec-action)" }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1 pt-0.5 leading-relaxed text-card-foreground">{s}</div>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap gap-2">
            {!all && (
              <>
                <button
                  type="button"
                  onClick={() => setShown((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  <StepForward className="h-4 w-4" aria-hidden="true" /> Next step
                </button>
                <button
                  type="button"
                  onClick={() => setShown(steps.length)}
                  className="rounded-lg border border-border px-3.5 py-2 text-sm font-semibold text-foreground hover:bg-muted"
                >
                  Show all steps
                </button>
              </>
            )}
          </div>
          {all && (
            <div className="tint mt-5 rounded-xl border p-4" style={{ ["--tint" as string]: "var(--sec-action)" }}>
              <p className="text-xs font-bold uppercase tracking-wider text-sec-action">Answer</p>
              <div className="mt-1 leading-relaxed text-card-foreground">{answer}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
