"use client"

import { Eye, EyeOff, MessageCircleQuestion } from "lucide-react"
import { useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Hook questions with an optional "Discussion mode" for teachers:
 * hide all answers, ask the class, then reveal one at a time.
 */
export function HookCards({ items }: { items: { q: ReactNode; a: ReactNode }[] }) {
  const [discussion, setDiscussion] = useState(false)
  const [revealed, setRevealed] = useState<boolean[]>(() => items.map(() => false))

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setDiscussion((d) => !d)
            setRevealed(items.map(() => false))
          }}
          aria-pressed={discussion}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-colors",
            discussion ? "border-sec-why/50 bg-sec-why/10 text-sec-why" : "border-border bg-muted text-muted-foreground hover:text-foreground",
          )}
        >
          <MessageCircleQuestion className="h-3.5 w-3.5" aria-hidden="true" />
          Discussion mode {discussion ? "on: answers hidden" : "off"}
        </button>
      </div>
      <ol className="grid gap-3 md:grid-cols-2">
        {items.map((it, i) => {
          const show = !discussion || revealed[i]
          return (
            <li key={i} className="flex flex-col rounded-xl border border-border bg-card p-4 sm:p-5">
              <p className="flex gap-2.5 text-[1.05rem] font-bold leading-snug text-card-foreground">
                <span className="font-mono text-sec-why" aria-hidden="true">
                  Q{i + 1}
                </span>
                <span>{it.q}</span>
              </p>
              {show ? (
                <p className="mt-2.5 pl-8 leading-relaxed text-muted-foreground">{it.a}</p>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealed((r) => r.map((v, j) => (j === i ? true : v)))}
                  className="mt-3 ml-8 inline-flex w-fit items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-1.5 text-sm font-semibold text-muted-foreground hover:border-sec-why hover:text-sec-why"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" /> Reveal answer
                </button>
              )}
            </li>
          )
        })}
      </ol>
      {discussion && revealed.some((r) => !r) && (
        <button
          type="button"
          onClick={() => setRevealed(items.map(() => true))}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <EyeOff className="h-4 w-4" aria-hidden="true" /> Reveal all
        </button>
      )}
    </div>
  )
}
