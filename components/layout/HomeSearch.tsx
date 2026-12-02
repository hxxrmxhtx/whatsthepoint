"use client"

import { Search } from "lucide-react"
import { useMemo, useState } from "react"
import type { SearchEntry } from "@/types/curriculum"
import { searchTopics } from "@/lib/search"
import { TopicCard } from "@/components/topic/TopicCard"

export function HomeSearch({ index }: { index: SearchEntry[] }) {
  const [q, setQ] = useState("")
  const results = useMemo(() => (q.trim() ? searchTopics(index, q).slice(0, 6) : []), [index, q])
  return (
    <div>
      <label className="card-shadow flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 focus-within:border-primary">
        <Search className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only">Search topics</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a topic: slope, circles, interest, vectors, Monty Hall…"
          className="h-full flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
      </label>
      {q.trim() && (
        <div className="mt-4">
          {results.length === 0 ? (
            <p className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">No topics match “{q}” yet. Try a broader word, or browse by course below.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {results.map((r) => (
                <li key={r.id}>
                  <TopicCard t={{ id: r.id, title: r.title, teaser: r.teaser, level: r.level, tryMode: r.tryMode, courseId: r.courseId, eyebrow: `${r.courseCode} · ${r.unitLabel}` }} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
