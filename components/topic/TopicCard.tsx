import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { CourseId, TryItOut, TopicLevel } from "@/types/curriculum"
import { LevelBadge, TryModeBadge } from "@/components/ui/badges"

export interface TopicCardData {
  id: string
  title: string
  teaser: string
  level: TopicLevel
  tryMode: TryItOut["mode"]
  courseId: CourseId
  eyebrow?: string
}

export function TopicCard({ t }: { t: TopicCardData }) {
  return (
    <Link
      href={`/topic/${t.id}`}
      data-course={t.courseId}
      className="card-shadow group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-course/60 focus-visible:-translate-y-0.5"
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-course" aria-hidden="true" />
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {t.eyebrow && <span className="text-[11px] font-bold uppercase tracking-wider text-course">{t.eyebrow}</span>}
        <span className="ml-auto flex gap-1.5">
          {t.level === "enriched" && <LevelBadge />}
          <TryModeBadge mode={t.tryMode} />
        </span>
      </div>
      <h3 className="text-lg font-bold leading-snug text-card-foreground">{t.title}</h3>
      <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">{t.teaser}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-course">
        Why learn this? <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  )
}
